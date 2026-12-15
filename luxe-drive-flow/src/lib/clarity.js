// Microsoft Clarity — the site side of it (owner's request, 14 Dec 2026).
//
// Clarity is loaded directly by Layout.astro (project wfcz7svg76), not through
// GTM, so ad blockers that only block googletagmanager.com no longer take it
// with them. Layout installs the standard `window.clarity` queueing stub in
// <head>, so every call here is safe before clarity.js arrives: it is queued,
// then replayed.
//
// What the site tells Clarity:
//   events  — every event track.js sends to the dataLayer, under the same name,
//             plus the click listener's whatsapp_click / call_click.
//   upgrade — sessions with a lead, call, WhatsApp tap, form start
//             or picked dates are marked so Clarity always keeps their recording.
//   tags    — traffic source, campaign, landing page, page type, car.
//   identify— the lead id from the Rental Dashboard, once a lead is sent, so a
//             lead can be looked up in Clarity by its dashboard id.
//
// Never sent: names, phone numbers, email addresses or anything typed into a
// form. Clarity's own masking keeps form fields hidden in recordings too.
//
// Every function swallows its own errors. Analytics must never break a page.

function clarityFn() {
  const w = globalThis.window;
  return w && typeof w.clarity === 'function' ? w.clarity : null;
}

// Events that mark a session as worth keeping. Clarity samples on busy days;
// an upgraded session is always recorded in full.
export const UPGRADE_EVENTS = Object.freeze([
  'lead_submit',
  'whatsapp_click',
  'call_click',
  'form_start',
  'dates_selected',
]);

// Clarity events carry no properties, so the few safe details an event has
// ride along as tags named after it, e.g. form_error_field = hq-phone or
// dates_selected_days = 3. An allowlist: nothing a visitor typed is ever here.
const DETAIL_KEYS = Object.freeze(['field', 'form', 'car', 'vehicle', 'days', 'cta_location', 'lead_source']);

export function clarityEvent(name, data) {
  try {
    const c = clarityFn();
    if (!c || !name) return;
    c('event', String(name));
    if (data && typeof data === 'object') {
      for (const key of DETAIL_KEYS) if (data[key] !== undefined) claritySet(`${name}_${key}`, data[key]);
    }
    if (UPGRADE_EVENTS.includes(name)) c('upgrade', String(name));
  } catch {
    // ignore
  }
}

export function claritySet(key, value) {
  try {
    const c = clarityFn();
    if (!c || !key || value === undefined || value === null || value === '') return;
    c('set', String(key), String(value).slice(0, 255));
  } catch {
    // ignore
  }
}

// The dashboard lead id only. Clarity hashes the custom id before storing it.
export function clarityIdentify(leadId) {
  try {
    const c = clarityFn();
    if (!c || typeof leadId !== 'string' || !leadId.trim()) return;
    const id = leadId.trim();
    c('identify', id, undefined, undefined, `Lead ${id.slice(0, 8)}`);
    claritySet('lead_status', 'lead');
  } catch {
    // ignore
  }
}

const SEARCH = /(^|\.)(google|bing|duckduckgo|yahoo|ecosia|brave|baidu|yandex)\./;
const SOCIAL = /(^|\.)(facebook|instagram|t|x|twitter|tiktok|linkedin|pinterest|youtube|reddit|threads)\.(com|co|net)$/;

// Where a touch came from, in one word Clarity can filter on.
export function trafficSource(touch) {
  const t = touch && typeof touch === 'object' ? touch : {};
  if (t.gclid || t.gbraid || t.wbraid) return 'google_ads';
  if (t.msclkid) return 'microsoft_ads';
  if (t.fbclid || /^(facebook|fb|instagram|ig|meta)$/i.test(t.utm_source || '')) {
    return /^(cpc|paid|paid_social|ppc|ads?)$/i.test(t.utm_medium || '') || t.fbclid ? 'meta_ads' : 'social';
  }
  if (t.utm_source) {
    const medium = (t.utm_medium || '').toLowerCase();
    if (/^(cpc|ppc|paid|paid_social|display|ads?)$/.test(medium)) return `${t.utm_source.toLowerCase()}_paid`;
    return t.utm_source.toLowerCase();
  }
  let host = '';
  try {
    host = t.referrer ? new URL(t.referrer).hostname.replace(/^www\./, '') : '';
  } catch {
    host = '';
  }
  if (!host) return 'direct';
  if (/lussarocollection\.com$/.test(host)) return 'direct';
  if (SEARCH.test(host)) return 'organic_search';
  if (SOCIAL.test(host) || /^(l|lm|m)\.facebook\.com$/.test(host)) return 'social';
  if (/chatgpt|openai|perplexity|claude|gemini|copilot/.test(host)) return 'ai_assistant';
  return 'referral';
}

const LANDING = /^\/(exotic-car-rental-|best-exotic-car-rental|[a-z0-9-]+-rental-miami|luxury-suv-rental-miami|chauffeur-service-miami)/;

export function pageType(pathname) {
  const p = String(pathname || '/').replace(/\/+$/, '') || '/';
  if (p === '/') return 'home';
  if (p.startsWith('/cars/')) return 'car';
  if (p.startsWith('/blog')) return 'blog';
  if (p === '/fleet') return 'fleet';
  if (p === '/pricing') return 'pricing';
  if (p === '/contact') return 'contact';
  if (LANDING.test(p)) return 'landing';
  return 'other';
}

function pathOf(url) {
  try {
    return new URL(url, 'https://www.lussarocollection.com').pathname;
  } catch {
    return '';
  }
}

// Called on every page view (first load and after each view transition) with
// the stored attribution from lib/attribution.js.
export function tagPageView(attribution, pathname) {
  try {
    const first = attribution?.first_touch || null;
    const last = attribution?.last_touch || null;
    const current = last || first;
    claritySet('page_type', pageType(pathname));
    const car = /^\/cars\/([a-z0-9-]+)/.exec(String(pathname || ''));
    if (car) claritySet('car', car[1]);
    if (current) {
      claritySet('traffic_source', trafficSource(current));
      claritySet('utm_source', current.utm_source);
      claritySet('utm_medium', current.utm_medium);
      claritySet('utm_campaign', current.utm_campaign);
      claritySet('utm_term', current.utm_term);
      claritySet('utm_content', current.utm_content);
    }
    if (first) {
      claritySet('first_source', trafficSource(first));
      claritySet('landing_page', pathOf(first.landing_page));
    }
  } catch {
    // ignore
  }
}
