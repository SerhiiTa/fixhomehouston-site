// Aggregate privacy-choice telemetry only. No cookies, visitor IDs, ad IDs or URLs.
const endpoint = 'https://app.homefixos.com/api/public/consent-metrics';
export function createConsentMeter(host, send = (event) => {
  if (typeof window === 'undefined' || location.protocol !== 'https:' ||
      ![host, 'www.' + host].includes(location.hostname) ||
      navigator.globalPrivacyControl === true) return;
  try {
    void fetch(endpoint, {
      method: 'POST', mode: 'cors', credentials: 'omit', cache: 'no-store',
      referrerPolicy: 'no-referrer', keepalive: true,
      headers: {'Content-Type': 'text/plain'}, body: event,
    }).catch(() => {});
  } catch {}
}) {
  let initialShown = false;
  let active = null;
  function emit(event) { try { send(event); } catch {} }
  return {
    show(source = 'initial') {
      if (active) return;
      if (source === 'initial') {
        if (initialShown) return;
        initialShown = true;
        active = 'initial';
        emit('shown');
      } else {
        active = 'settings';
        emit('settings_shown');
      }
    },
    hide() { active = null; },
    choose(choice) {
      if (!active || !['granted', 'denied'].includes(choice)) return;
      const prefix = active === 'settings' ? 'settings_' : '';
      active = null;
      emit(prefix + (choice === 'granted' ? 'accepted' : 'essential'));
    },
  };
}
