import { createHmac, timingSafeEqual } from 'node:crypto';

const clean = (value, max) => typeof value === 'string' ? value.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max) : '';

// This handler sends a notification only. It must never invoke submitLead or CRM ingestion.
export async function notifyIntelfix(request, { env, telegram, now = Date.now }) {
  const reply = (status, data) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
  if (!env.INTELFIX_NOTIFICATION_SECRET || !env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return reply(503, { ok: false });
  const timestamp = request.headers.get('x-intelfix-timestamp') || '';
  const signature = request.headers.get('x-intelfix-signature') || '';
  if (!/^\d{13}$/.test(timestamp) || Math.abs(now() - Number(timestamp)) > 60000 || !/^[a-f0-9]{64}$/.test(signature)) return reply(401, { ok: false });
  const reader = request.body?.getReader();
  if (!reader) return reply(400, { ok: false });
  const chunks = []; let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 8192) { await reader.cancel(); return reply(413, { ok: false }); }
    chunks.push(Buffer.from(value));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  const expected = createHmac('sha256', env.INTELFIX_NOTIFICATION_SECRET).update(timestamp + '.' + raw).digest();
  if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) return reply(401, { ok: false });
  let lead;
  try { lead = JSON.parse(raw); } catch { return reply(400, { ok: false }); }
  if (!lead || !/^[a-f0-9-]{36}$/i.test(lead.request_id || '') || !['website_form', 'ai_agent'].includes(lead.source) || !clean(lead.name, 100) || !/^\+1\d{10}$/.test(lead.phone || '')) return reply(400, { ok: false });
  const text = [
    'New lead - Intelfix (intelfixar.com)',
    `Source: ${lead.source === 'website_form' ? 'Website form' : 'AI assistant'}`,
    `Name: ${clean(lead.name, 100)}`, `Phone: ${lead.phone}`,
    lead.address && `Address: ${clean(lead.address, 500)}`,
    `ZIP: ${clean(lead.zip, 10)}`,
    lead.appliance && `Appliance: ${clean(lead.appliance, 100)}`,
    lead.brand && `Brand: ${clean(lead.brand, 100)}`,
    lead.model && `Model: ${clean(lead.model, 100)}`,
    `Problem: ${clean(lead.problem, 1000)}`,
    lead.preferred && `Preferred visit: ${clean(lead.preferred, 150)}`,
    'Saved in WRA. No appointment booked.', `Ref: ${lead.request_id}`,
  ].filter(Boolean).join('\n');
  const ok = await telegram(env.TELEGRAM_BOT_TOKEN, env.TELEGRAM_CHAT_ID, text);
  console.info('intelfix_notification', { requestId: lead.request_id, delivered: ok });
  return reply(ok ? 200 : 502, { ok });
}
