import assert from 'node:assert/strict';
process.env.TELEGRAM_BOT_TOKEN = 'T'; process.env.TELEGRAM_CHAT_ID = '1';
const calls = [];
globalThis.fetch = async (url, init) => { calls.push({ url: String(url), init }); return new Response(JSON.stringify({ ok: true }), { status: 200 }); };
const { POST } = await import('../app/api/estimate/route.js');
const jpg = (n = 1000) => new File([new Uint8Array(n)], 'p.jpg', { type: 'image/jpeg' });
const form = (o = {}, files = {}) => {
  const f = new FormData();
  const base = { name: 'Test Customer', phone: '(346) 381-8094', zip: '77450', type: 'Washer', brand: 'Maytag', model: '', symptoms: 'Out of balance with heavy loads', website: '', ...o };
  Object.entries(base).forEach(([k, v]) => f.append(k, v));
  if (files.label) f.append('label_photo', files.label);
  (files.problems || []).forEach((p) => f.append('problem_photos', p));
  return new Request('http://x/api/estimate/', { method: 'POST', body: f });
};
const t = async (name, fn) => { calls.length = 0; await fn(); console.log('PASS ' + name); };

await t('valid estimate with label photo: lead sent to Telegram, then the photo', async () => {
  const r = await POST(form({}, { label: jpg() })); const j = await r.json();
  assert.equal(r.status, 200); assert.equal(j.ok, true);
  const msgs = calls.filter((c) => c.url.includes('sendMessage')); const ph = calls.filter((c) => c.url.includes('sendPhoto'));
  assert.equal(msgs.length, 1); assert.match(JSON.parse(msgs[0].init.body).text, /FREE ESTIMATE/); assert.match(JSON.parse(msgs[0].init.body).text, /NO home visit/);
  assert.equal(ph.length, 1);
});
await t('two or more photos go as one album', async () => {
  const r = await POST(form({}, { label: jpg(), problems: [jpg(), jpg()] })); assert.equal(r.status, 200);
  assert.equal(calls.filter((c) => c.url.includes('sendMediaGroup')).length, 1);
});
await t('typed model without photo is accepted, no photo call', async () => {
  const r = await POST(form({ model: 'MVW7232HW0' })); assert.equal(r.status, 200);
  assert.equal(calls.filter((c) => /sendPhoto|sendMediaGroup/.test(c.url)).length, 0);
});
await t('no model and no label photo is refused, nothing sent', async () => {
  const r = await POST(form({})); assert.equal(r.status, 400); assert.equal(calls.length, 0);
});
await t('outside ZIP is refused with 422, nothing sent', async () => {
  const r = await POST(form({ zip: '90210' }, { label: jpg() })); assert.equal(r.status, 422); assert.equal(calls.length, 0);
});
await t('private ZIP (Fulshear 77441) is accepted for the estimate, flagged extended, not outside', async () => {
  const r = await POST(form({ zip: '77441' }, { label: jpg() })); assert.equal(r.status, 200);
  const txt = JSON.parse(calls.find((c) => c.url.includes('sendMessage')).init.body).text;
  assert.match(txt, /77441 \(Fulshear\)/); assert.match(txt, /extended area/); assert.doesNotMatch(txt, /OUTSIDE/);
});
await t('bad phone, missing symptoms, bad email, bad photo type are refused', async () => {
  assert.equal((await POST(form({ phone: '123' }, { label: jpg() }))).status, 400);
  assert.equal((await POST(form({ symptoms: '' }, { label: jpg() }))).status, 400);
  assert.equal((await POST(form({ email: 'nope' }, { label: jpg() }))).status, 400);
  assert.equal((await POST(form({}, { label: new File([new Uint8Array(10)], 'a.heic', { type: 'image/heic' }) }))).status, 400);
  assert.equal((await POST(form({}, { label: jpg(2_600_000) }))).status, 400);
  assert.equal(calls.length, 0);
});
await t('honeypot is silently accepted, nothing sent', async () => {
  const r = await POST(form({ website: 'spam' }, { label: jpg() })); assert.equal(r.status, 200); assert.equal(calls.length, 0);
});

const { areaInfo } = await import('../lib/agent-tools.js');
await t('agent area check accepts private ZIPs without naming the area; the web lead form does not', async () => {
  const a = areaInfo('77441', true);
  assert.equal(a.served, true); assert.equal(a.far, true); assert.doesNotMatch(JSON.stringify(a), /Fulshear|Richmond/);
  assert.equal(areaInfo('77441').served, false);
  assert.equal(areaInfo('90210', true).served, false);
});
