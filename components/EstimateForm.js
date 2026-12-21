'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { checkZip } from '@/lib/service-area';
import { APPLIANCE_TYPES } from '@/lib/estimate';

function fmtPhone(v) {
  let d = String(v).replace(/\D/g, '');
  if (d.length > 10 && d.startsWith('1')) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}
const validPhone = (v) => /^[2-9]\d{2}[2-9]\d{6}$/.test(v.replace(/\D/g, ''));

// Shrinks a phone photo to a JPEG of about 1600px so uploads stay small. Falls back to the original file.
async function shrink(file) {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.82));
    return blob ? new File([blob], 'photo.jpg', { type: 'image/jpeg' }) : file;
  } catch { return file; }
}

export default function EstimateForm() {
  const [v, setV] = useState({ name: '', phone: '', zip: '', type: '', brand: '', model: '', symptoms: '', error_code: '', age: '', email: '' });
  const [label, setLabel] = useState(null);
  const [probs, setProbs] = useState([]);
  const [hp, setHp] = useState('');
  const [state, setState] = useState({ status: 'idle', msg: '' });
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setV((o) => ({ ...o, [k]: e.target.value }));
  const z = v.zip.length === 5 ? checkZip(v.zip) : null;

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const a = {};
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'].forEach((k) => { if (q.get(k)) a[k.replace('utm_', '')] = q.get(k).slice(0, 240); });
      if (Object.keys(a).length) sessionStorage.setItem('hhf_attr', JSON.stringify(a));
    } catch {}
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    if (!v.name.trim()) return setState({ status: 'err', msg: 'Please enter your name.' });
    if (!validPhone(v.phone)) return setState({ status: 'err', msg: 'Please enter a valid US phone number, 10 digits.' });
    if (!/^\d{5}$/.test(v.zip)) return setState({ status: 'err', msg: 'Please enter your 5-digit US ZIP code.' });
    if (z && z.status === 'outside') return setState({ status: 'err', msg: `ZIP ${v.zip} is outside our service area.` });
    if (!v.type) return setState({ status: 'err', msg: 'Please choose the appliance type.' });
    if (!v.brand.trim()) return setState({ status: 'err', msg: 'Please enter the brand.' });
    if (!v.model.trim() && !label) return setState({ status: 'err', msg: 'Please type the model number or add a photo of the label.' });
    if (!v.symptoms.trim()) return setState({ status: 'err', msg: 'Please describe what is wrong.' });
    setState({ status: 'sending', msg: '' });
    try {
      const fd = new FormData();
      Object.entries(v).forEach(([k, val]) => fd.append(k, val));
      fd.append('website', hp);
      if (label) fd.append('label_photo', await shrink(label));
      for (const f of probs.slice(0, 2)) fd.append('problem_photos', await shrink(f));
      try { fd.append('attr', sessionStorage.getItem('hhf_attr') || '{}'); fd.append('first', sessionStorage.getItem('hhf_first') || '{}'); } catch {}
      const res = await fetch('/api/estimate/', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        try { window.gtag && window.gtag('event', 'generate_lead', { form: 'free_estimate' }); } catch {}
        setDone(true); setState({ status: 'idle', msg: '' });
      } else setState({ status: 'err', msg: data.message || 'We could not send your request. Please try again.' });
    } catch { setState({ status: 'err', msg: 'We could not send your request. Please check your connection and try again.' }); }
  }

  if (done) {
    return (
      <div className="card-book" id="estimate-form">
        <h2>Request received</h2>
        <p>Thank you. We will review your photos and details and send your estimate by text message within 24 hours (business days). This estimate is online only, so no visit is scheduled.</p>
        <p>Ready to book a repair instead? <Link href="/contacts/#request">Schedule a repair</Link>. {SITE.diagnostic}</p>
      </div>
    );
  }
  return (
    <form className="form card-book" id="estimate-form" onSubmit={onSubmit} noValidate>
      <h2>Get your free online estimate</h2>
      <label>Your name<input type="text" autoComplete="name" value={v.name} onChange={set('name')} required /></label>
      <label>Phone (US), we text your estimate here<input type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(555) 123-4567" maxLength={14} value={v.phone} onChange={(e) => setV((o) => ({ ...o, phone: fmtPhone(e.target.value) }))} required /></label>
      <label>ZIP code<input type="text" inputMode="numeric" autoComplete="postal-code" placeholder="77043" maxLength={5} value={v.zip} onChange={(e) => setV((o) => ({ ...o, zip: e.target.value.replace(/\D/g, '').slice(0, 5) }))} required /></label>
      {z && z.status === 'outside' ? <p className="msg err" role="status">ZIP {v.zip} is outside our service area, so we cannot send an estimate for it.</p> : null}
      <label>Appliance
        <select value={v.type} onChange={set('type')} required>
          <option value="">Choose…</option>
          {APPLIANCE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </label>
      <label>Brand<input type="text" placeholder="Example: Samsung, Sub-Zero, Whirlpool" value={v.brand} onChange={set('brand')} required /></label>
      <label>Photo of the label with model and serial number (best option)
        <input type="file" accept="image/*" capture="environment" onChange={(e) => setLabel(e.target.files && e.target.files[0] ? e.target.files[0] : null)} />
      </label>
      <label>Model number (type it if you have no photo of the label)<input type="text" value={v.model} onChange={set('model')} /></label>
      <label>What is wrong? Describe the symptoms<textarea maxLength={300} placeholder="Example: fridge is warm, freezer works, fan is noisy since Tuesday" value={v.symptoms} onChange={set('symptoms')} required /></label>
      <label>Error code on the display, if any<input type="text" maxLength={40} value={v.error_code} onChange={set('error_code')} /></label>
      <label>Approximate age of the appliance
        <select value={v.age} onChange={set('age')}>
          <option value="">Not sure</option><option>Under 5 years</option><option>5 to 10 years</option><option>10 to 20 years</option><option>Over 20 years</option>
        </select>
      </label>
      <label>Photos of the problem, up to 2 (optional)
        <input type="file" accept="image/*" multiple onChange={(e) => setProbs(Array.from(e.target.files || []).slice(0, 2))} />
      </label>
      <label>Email, for a copy of the estimate (optional)<input type="email" autoComplete="email" value={v.email} onChange={set('email')} /></label>
      <input className="hp" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} />
      <button className="btn red" type="submit" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : 'Get my free estimate'}</button>
      <p className="consent">The estimate is free. In exchange we need your name and phone number so we can send the estimate and contact you about it. By submitting this form you agree to receive calls and text messages from {SITE.legalName} about this estimate request only, never marketing. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out or HELP for help. See our <Link href="/privacy-policy/">Privacy Policy</Link> and <Link href="/terms/">Terms of Service</Link>.</p>
      {state.msg ? <p className="msg err" role="status">{state.msg}</p> : null}
    </form>
  );
}
