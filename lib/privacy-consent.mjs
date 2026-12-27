export const CONSENT_VERSION='homefix-ads-measurement-v1';
export const CONSENT_KEY='homefix.privacy-choice.v1';
export const CONSENT_MAX_AGE=180*24*60*60*1000;
export function validateConsent(raw,now=Date.now()){
 if(!raw||typeof raw!=='object'||raw.policyVersion!==CONSENT_VERSION||!['granted','denied'].includes(raw.adUserData)||typeof raw.recordedAt!=='string')return null;
 const time=Date.parse(raw.recordedAt);
 if(!Number.isFinite(time)||time>now||now-time>CONSENT_MAX_AGE)return null;
 return {adUserData:raw.adUserData,policyVersion:CONSENT_VERSION,recordedAt:new Date(time).toISOString()};
}
export function readConsent(target=typeof window==='undefined'?null:window,now=Date.now()){
 if(!target||target.navigator?.globalPrivacyControl===true)return null;
 try{return validateConsent(JSON.parse(target.localStorage.getItem(CONSENT_KEY)||'null'),now);}catch{return null;}
}
export function saveConsent(choice,target=typeof window==='undefined'?null:window,now=Date.now()){
 if(!target||!['granted','denied'].includes(choice))return null;
 const consent={adUserData:target.navigator?.globalPrivacyControl===true?'denied':choice,policyVersion:CONSENT_VERSION,recordedAt:new Date(now).toISOString()};
 try{target.localStorage.setItem(CONSENT_KEY,JSON.stringify(consent));}catch{return null;}
 if(consent.adUserData==='denied' && typeof window!=='undefined' && target===window)void withdraw(true);
 return consent;
}

async function submissionFor(proof) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ads-withdraw-v1:'+proof)))
  bytes[6]=(bytes[6]&15)|64
  bytes[8]=(bytes[8]&63)|128
  const hex=Array.from(bytes.slice(0,16), b=>b.toString(16).padStart(2,'0')).join('')
  return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-')
}
const prefix='homefix.withdraw.v1.'
export async function formId(seed) {
  const id=await submissionFor(seed)
  if(readConsent()?.adUserData!=='granted') return id
  try {
    if(!localStorage.getItem(prefix+seed)) localStorage.setItem(prefix+seed, JSON.stringify({created:Date.now()}))
    if(readConsent()?.adUserData!=='granted') void withdraw(true)
    return id
  } catch { try { localStorage.removeItem(CONSENT_KEY) } catch {} return id }
}
let timer
async function withdraw(deny=false) {
  try {
    const keys=Object.keys(localStorage).filter(k=>k.startsWith(prefix))
    for(const key of keys){
      let record
      try { record=JSON.parse(localStorage.getItem(key)) } catch {continue}
      if(!record)continue
      if(deny&&!record.revokedAt){
        record.revokedAt=new Date().toISOString()
        localStorage.setItem(key,JSON.stringify(record))
      }
      if(!record.revokedAt && Date.now()-record.created>CONSENT_MAX_AGE)localStorage.removeItem(key)
    }
    for(const key of keys){
      try{
        const record=JSON.parse(localStorage.getItem(key))
        if(!record?.revokedAt)continue
        const res=await fetch('/api/ads-withdraw/',{method:'POST',redirect:'error',keepalive:true,credentials:'omit',
          headers:{'Content-Type':'application/json'},body:JSON.stringify({proof:key.slice(prefix.length),revokedAt:record.revokedAt}),signal:AbortSignal.timeout(12000)})
        if(res.ok&&(await res.json()).revoked===true){localStorage.removeItem(key);continue}
      }catch{}
      clearTimeout(timer)
      timer=setTimeout(()=>withdraw(),60000)
    }
  }catch{}
}
if(typeof window!=='undefined' && window.addEventListener){
  const resume=()=>withdraw(window.navigator?.globalPrivacyControl===true||readConsent()?.adUserData==='denied')
  window.addEventListener('online',resume)
  window.addEventListener('pageshow',resume)
  window.addEventListener('storage',event=>{if(event.key===CONSENT_KEY)resume()})
  void resume()
}
