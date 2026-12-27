import {readConsent} from './privacy-consent.mjs';
// First-party, tab-scoped attribution. Never transmit demographic or contact data here.
export const CLICK_IDS = ['gclid','gbraid','wbraid'];
const UTM_KEYS = ['source','medium','campaign','term','content'];
const KEY = 'hhf.request-attribution.v1';
const MAX_AGE = 30 * 60 * 1000;
const HOST = 'fixhomehouston.com';

export function cleanClickId(value) {
  return typeof value === 'string' && /^[A-Za-z0-9._~-]{1,512}$/.test(value) ? value : '';
}
function cleanText(value,max) {
  return typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max) : '';
}
export function sanitizeAttribution(raw) {
  const a = raw && typeof raw === 'object' ? raw : {};
  const u = a.utm && typeof a.utm === 'object' ? a.utm : {};
  /** @type {Record<string,string>} */
  const utm = {};
  for(const key of UTM_KEYS) { const value=cleanText(u[key],240); if(value)utm[key]=value; }
  for(const key of CLICK_IDS) { const value=cleanClickId(u[key]); if(value)utm[key]=value; }
  const path=cleanText(a.landing,200).split(/[?#]/)[0];
  let referrer='';
  try { const url=new URL(a.referrer); if(['https:','http:'].includes(url.protocol) && url.hostname!==HOST && url.hostname!=='www.'+HOST)referrer=url.origin; } catch {}
  return {landing:path.startsWith('/')&&!path.startsWith('//')&&!path.includes('\\')?path:'/schedule-now/',referrer,utm};
}

export function captureRequestAttribution(target=typeof window==='undefined'?null:window, now=Date.now()) {
  const loc=target?.location;
  const fallback={landing:loc?.pathname||'/schedule-now/',referrer:'',utm:{}};
  if(!loc||loc.hostname!==HOST)return sanitizeAttribution(fallback);
  // Respect browser opt-out; do not store or forward ad identifiers.
  if(readConsent(target,now)?.adUserData!=='granted'){
    try{target.sessionStorage.removeItem(KEY);}catch{}
    return sanitizeAttribution(fallback);
  }
  const params=new URLSearchParams(loc.search);
  const utm={};
  for(const key of UTM_KEYS){const val=params.get('utm_'+key);if(val)utm[key]=val;}
  const clicks=CLICK_IDS.map(key=>[key,cleanClickId(params.get(key))]).filter(([,val])=>val);
  if(clicks.length===1)utm[clicks[0][0]]=clicks[0][1];
  const fresh=sanitizeAttribution({landing:loc.pathname,referrer:target.document?.referrer,utm});
  let prior, sameDocument=false;
  const documentId=target.performance?.timeOrigin;
  try{const stored=JSON.parse(target.sessionStorage.getItem(KEY)||'null');if(stored&&Number.isFinite(stored.touched)&&stored.touched<=now&&now-stored.touched<=MAX_AGE){prior=sanitizeAttribution(stored.value);sameDocument=typeof documentId==='number'&&stored.documentId===documentId;}}catch{}
  // Explicit new campaign or external entry replaces the old touch. Internal navigation preserves it.
  const value=CLICK_IDS.some(key=>params.has(key))||Object.keys(fresh.utm).length||(fresh.referrer&&!sameDocument)||!prior?fresh:prior;
  try{target.sessionStorage.setItem(KEY,JSON.stringify({touched:now,documentId,value}));}catch{}
  return value;
}
