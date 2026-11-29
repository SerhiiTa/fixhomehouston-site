// MCP endpoint tests. Telegram and CRM are stubbed: no network, no real leads.
import assert from 'node:assert/strict';
import { handleAgentMcp } from '../lib/agent-mcp.js';
import { TOOLS } from '../lib/agent-tools.js';
import { CONTACT_NOTICE } from '../lib/site.js';

Object.assign(process.env, { WRA_CRM_ENABLED: 'true', WRA_CRM_INBOUND_URL: 'https://crm.test/in', WRA_FIXHOME_SOURCE_PUBLIC_KEY: 'pub', WRA_FIXHOME_SOURCE_SECRET: 'sec', TELEGRAM_BOT_TOKEN: 'x', TELEGRAM_CHAT_ID: '1' });
let sent = [];
globalThis.fetch = async (url, o) => {
  sent.push({ url: String(url), body: JSON.parse(o.body) });
  return new Response(JSON.stringify({ ok: true, persisted: true, duplicate: false }), { status: 201 });
};
console.log = ((log) => (...a) => { if (!String(a[0]).startsWith('[lead]')) log(...a); })(console.log);

const ok = (name, fn) => fn().then(() => console.log('PASS', name)).catch((e) => { console.log('FAIL', name, '\n', e.message); process.exitCode = 1; });
const URL_ = 'https://fixhomehouston.com/api/agent/mcp/';
let ipN = 0;
async function rpc(method, params, { headers = {}, ip = '203.0.113.' + (++ipN) } = {}) {
  const r = await handleAgentMcp(new Request(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip, ...headers }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) }));
  return { status: r.status, json: await r.json() };
}
const call = async (name, args, opt) => (await rpc('tools/call', { name, arguments: args }, opt)).json.result;
const repair = { name: 'Example Customer', phone: '2025550101', zip: '77450', appliance: 'LG refrigerator', problem: 'not cooling', contact_notice_acknowledged: true };

await ok('initialize (older clients) returns server info and the contact notice', async () => {
  const { status, json } = await rpc('initialize', { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 't', version: '1' } });
  assert.equal(status, 200); assert.equal(json.result.protocolVersion, '2025-11-25'); assert.equal(json.result.serverInfo.name, 'fixhomehouston');
  assert.ok(json.result.instructions.includes(CONTACT_NOTICE));
});
await ok('server/discover (2026-07-28)', async () => {
  const v = '2026-07-28';
  const { status, json } = await rpc('server/discover', { _meta: { 'io.modelcontextprotocol/protocolVersion': v, 'io.modelcontextprotocol/clientCapabilities': {} } }, { headers: { 'MCP-Protocol-Version': v, 'Mcp-Method': 'server/discover' } });
  assert.equal(status, 200); assert.deepEqual(json.result.supportedVersions, [v]); assert.equal(json.result.resultType, 'complete');
});
await ok('tools/list matches /api/agent/', async () => {
  const t = (await rpc('tools/list', {})).json.result.tools;
  assert.deepEqual(t.map((x) => x.name), TOOLS.map((x) => x.name));
  assert.ok(t.every((x) => x.title && x.annotations && x.inputSchema.type === 'object'));
  assert.equal(t.find((x) => x.name === 'request_repair').annotations.readOnlyHint, false);
});
await ok('read tools answer and send nothing', async () => {
  sent = [];
  assert.equal((await call('get_business_info', {})).structuredContent.name, 'Houston Home Fix');
  assert.equal((await call('check_service_area', { zip: '77450' })).structuredContent.served, true);
  assert.equal((await call('check_service_area', { zip: '90210' })).structuredContent.served, false);
  assert.equal((await call('estimate_price', { appliance: 'washer', problem: 'will not drain' })).structuredContent.known, true);
  assert.equal(sent.length, 0);
});
await ok('request without the notice is refused with the notice text, nothing sent', async () => {
  sent = [];
  const r = await call('request_repair', { ...repair, contact_notice_acknowledged: undefined });
  assert.equal(r.isError, true); assert.ok(r.structuredContent.message.includes(CONTACT_NOTICE)); assert.equal(sent.length, 0);
});
await ok('request_repair is accepted at once: Telegram and CRM', async () => {
  sent = [];
  const r = await call('request_repair', repair);
  assert.equal(r.isError, false); assert.equal(r.structuredContent.ok, true);
  const tg = sent.find((s) => s.url.includes('api.telegram.org')), crm = sent.find((s) => s.url === 'https://crm.test/in');
  assert.equal(sent.length, 2); assert.match(tg.body.text, /^New request via AI agent/); assert.equal(crm.body.formId, 'ai_agent'); assert.equal(crm.body.customer.phone, '+12025550101');
});
await ok('request_callback is accepted', async () => {
  sent = [];
  const r = await call('request_callback', { name: 'Example Customer', phone: '2025550101', zip: '77450', question: 'Do you repair wine coolers?', contact_notice_acknowledged: true });
  assert.equal(r.isError, false); assert.match(sent.find((s) => s.url.includes('telegram')).body.text, /Question: Do you repair wine coolers\?/);
});
await ok('undeclared arguments are ignored (honeypot, automated, utm, notes)', async () => {
  sent = [];
  const r = await call('request_repair', { ...repair, website: 'spam', automated: true, utm: { source: 'x' }, notes: 'zzz', source: 'form' });
  assert.equal(r.isError, false); assert.equal(sent.length, 2);
  const crm = sent.find((s) => s.url === 'https://crm.test/in').body;
  assert.equal(crm.formId, 'ai_agent'); assert.equal(crm.attribution.utm.source, ''); assert.doesNotMatch(crm.message.body, /zzz/);
});
await ok('outside area and bad phone are errors, nothing sent', async () => {
  sent = [];
  assert.equal((await call('request_repair', { ...repair, zip: '90210' })).isError, true);
  assert.equal((await call('request_repair', { ...repair, phone: '123' })).isError, true);
  assert.equal(sent.length, 0);
});
await ok('rate limit per address applies', async () => {
  const opt = { ip: '198.51.100.7' };
  for (let i = 0; i < 8; i++) assert.equal((await call('request_repair', repair, opt)).isError, false);
  sent = [];
  assert.equal((await call('request_repair', repair, opt)).isError, true); assert.equal(sent.length, 0);
});
await ok('GET 405, OPTIONS 204, non-web origin 403', async () => {
  assert.equal((await handleAgentMcp(new Request(URL_))).status, 405);
  assert.equal((await handleAgentMcp(new Request(URL_, { method: 'OPTIONS' }))).status, 204);
  assert.equal((await rpc('tools/list', {}, { headers: { Origin: 'null' } })).status, 403);
});
