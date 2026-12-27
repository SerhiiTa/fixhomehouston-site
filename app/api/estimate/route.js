import { submitLead, sendTelegram } from '@/lib/lead';
import { checkEstimateZip } from '@/lib/service-area';
import { APPLIANCE_TYPES, checkPhotos, sendPhotosToTelegram } from '@/lib/estimate';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const clean = (v, n = 200) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const fail = (message, status = 400, extra = {}) => Response.json({ ok: false, message, ...extra }, { status });

export async function POST(request) {
  let fd;
  try { fd = await request.formData(); } catch { return fail('Could not read the form. Please try again.'); }
  if (clean(fd.get('website'))) return Response.json({ ok: true }); // honeypot

  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const type = clean(fd.get('type'), 60), brand = clean(fd.get('brand'), 60), model = clean(fd.get('model'), 60);
  const symptoms = clean(fd.get('symptoms'), 300), errorCode = clean(fd.get('error_code'), 40), age = clean(fd.get('age'), 40);
  const email = clean(fd.get('email'), 120), zip = clean(fd.get('zip'), 10);

  if (!APPLIANCE_TYPES.includes(type)) return fail('Please choose the appliance type.');
  if (!brand) return fail('Please enter the appliance brand.');
  if (!symptoms) return fail('Please describe what is wrong.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please check the email address or leave it empty.');

  const z = checkEstimateZip(zip);
  if (z.status === 'invalid') return fail('Please enter your 5-digit US ZIP code.');
  if (z.status === 'outside') return fail(`ZIP ${z.zip} is outside our service area, so we cannot send an estimate for it.`, 422, { outside: true });

  const files = [];
  const label = fd.get('label_photo');
  if (label && typeof label === 'object' && label.size > 0) files.push({ file: label, label: 'Label / data plate photo' });
  for (const f of fd.getAll('problem_photos')) if (f && typeof f === 'object' && f.size > 0) files.push({ file: f, label: 'Problem photo' });
  if (!model && !files.some((f) => f.label.startsWith('Label'))) return fail('Please type the model number or add a photo of the label (data plate).');
  const photoError = checkPhotos(files);
  if (photoError) return fail(photoError);

  let attr = {}, first = {}, adsMeasurement = null;
  try { adsMeasurement = JSON.parse(clean(fd.get('adsMeasurement'), 500)); } catch {}
  try { attr = JSON.parse(clean(fd.get('attr'), 4000) || '{}'); } catch {}
  try { first = JSON.parse(clean(fd.get('first'), 600) || '{}'); } catch {}

  const body = {
    submissionId: fd.get('submissionId'),
    name: clean(fd.get('name'), 100), phone: clean(fd.get('phone'), 40), zip,
    appliance: [type, brand, model ? `model ${model}` : ''].filter(Boolean).join(', '),
    problem: symptoms,
    notes: [errorCode && `Error code: ${errorCode}`, age && `Age: ${age}`, email && `Email: ${email}`, `Photos: ${files.length}${files.some((f) => f.label.startsWith('Label')) ? ' (label included)' : ''}`].filter(Boolean).join('. '),
    website: '', automated: false, page: '/free-estimate/', landing: clean(first.landing, 200), referrer: clean(first.referrer, 200), utm: attr, adsMeasurement,
  };
  const r = await submitLead(body, { ip, privacyOptOut: request.headers.get('sec-gpc') === '1', kind: 'estimate', areaOverride: { served: true, zip: z.zip, far: z.far, area: z.area || null } });
  if (!r.body.ok) return Response.json(r.body, { status: r.status });

  // Photos go to the owner Telegram chat after the lead is saved. A photo failure never blocks the customer.
  if (files.length) {
    const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim(), chat = (process.env.TELEGRAM_CHAT_ID || '').trim();
    const sent = await sendPhotosToTelegram(token, chat, files, `FREE ESTIMATE photos - Ref: ${r.body.ref}`);
    if (!sent && token && chat) await sendTelegram(token, chat, `Photos for free estimate ref ${r.body.ref} could not be delivered. Ask the customer to text them.`);
  }
  return Response.json({ ok: true, ref: r.body.ref, message: 'Thank you. We will send your estimate by text message within 24 hours.' }, { status: 200 });
}
