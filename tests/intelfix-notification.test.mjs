import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHmac } from 'node:crypto';
import { notifyIntelfix } from '../lib/intelfix-notification.js';

const env = { INTELFIX_NOTIFICATION_SECRET: 'test-only', TELEGRAM_BOT_TOKEN: 'existing-bot', TELEGRAM_CHAT_ID: 'existing-chat' };
const lead = { request_id: '71ec4b42-6f85-4c20-9b34-87b07ab8e5d1', source: 'website_form', name: 'TEST', phone: '+13465550100', zip: '77043', problem: 'TEST' };
function request(value = lead, timestamp = String(Date.now()), secret = env.INTELFIX_NOTIFICATION_SECRET) {
  const body = JSON.stringify(value);
  return new Request('https://homefix.example/api/notifications/intelfix/', { method: 'POST', body, headers: { 'x-intelfix-timestamp': timestamp, 'x-intelfix-signature': createHmac('sha256', secret).update(timestamp + '.' + body).digest('hex') } });
}
test('authenticated notification uses existing bot/chat and fixed Intelfix attribution only', async () => {
  let calls = 0;
  const response = await notifyIntelfix(request({ ...lead, chat_id: 'attacker', source_name: 'other' }), { env, telegram: async (token, chat, text) => {
    calls++; assert.equal(token, 'existing-bot'); assert.equal(chat, 'existing-chat');
    assert.match(text, /Intelfix \(intelfixar.com\)/); assert.match(text, /Website form/); assert.match(text, /Saved in WRA/); return true;
  } });
  assert.equal(response.status, 200); assert.equal(calls, 1);
});
test('invalid, expired and malformed requests never send', async () => {
  for (const req of [request(lead, String(Date.now() - 61000)), request(lead, String(Date.now()), 'wrong'), request({ ...lead, source: 'other' }), request({ ...lead, phone: 'bad' }), request({ ...lead, problem: 'x'.repeat(9000) })]) {
    const response = await notifyIntelfix(req, { env, telegram: async () => { assert.fail('must not send'); } });
    assert.ok([400, 401, 413].includes(response.status));
  }
});
test('Telegram failure is not claimed as delivery', async () => {
  assert.equal((await notifyIntelfix(request(), { env, telegram: async () => false })).status, 502);
});
