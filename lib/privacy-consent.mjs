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
 return consent;
}
