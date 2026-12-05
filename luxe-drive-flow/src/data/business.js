// Single source of truth for business identity — name, address, contact, hours.
//
// Everything that states who or where the business is reads from here: the
// footer NAP block, the Organization/LocalBusiness JSON-LD in SchemaOrg.astro,
// and every tel:/WhatsApp link on the site. The point is that the visible NAP
// and the structured data cannot drift apart, because there is only one copy.
//
// If any of this changes, change it here and nowhere else — and keep it matching
// the Google Business Profile exactly, since NAP consistency is what ties the
// site to the GBP listing.

export const business = {
  legalName: 'Lussaro Collection LLC',
  brandName: 'Lussaro Collection',

  // Address. Owner, 4 Dec 2026.
  street: '825 SW 8th Ct',
  city: 'Miami',
  region: 'FL',
  postalCode: '33130',
  country: 'US',

  // US Census Bureau geocoder, Public Address Ranges — Current Benchmark,
  // retrieved 5 Dec 2026. Match: "825 SW 8TH CT, MIAMI, FL, 33130"
  // (range 801–899). Census x is longitude, y is latitude.
  // https://geocoding.geo.census.gov/geocoder/locations/address?street=825%20SW%208th%20Ct&city=Miami&state=FL&zip=33130&benchmark=Public_AR_Current&format=json
  latitude: 25.76570288954,
  longitude: -80.20804833151,

  // Phone. `phone` is the E.164 form for tel:/wa.me links; the display forms are
  // for visible copy. `phoneDisplayShort` exists because the CTA buttons render
  // "Call (645) 248-7305" and prefixing +1 there would change button widths.
  phone: '+16452487305',
  phoneDisplay: '+1 (645) 248-7305',
  phoneDisplayShort: '(645) 248-7305',

  // info@lussarocollection.com is set up on Google Workspace (owner, 27 Nov 2026).
  // It is exported as contactEmail. This field stays null so the footer NAP,
  // the privacy page and the site-wide JSON-LD do not publish an address.
  email: null,

  // Mon–Sun 09:00–20:00, by appointment only. Stated per day so the schema
  // can group them and the footer can summarise. Matches the Google Business Profile.
  hours: [
    { day: 'Monday', opens: '09:00', closes: '20:00' },
    { day: 'Tuesday', opens: '09:00', closes: '20:00' },
    { day: 'Wednesday', opens: '09:00', closes: '20:00' },
    { day: 'Thursday', opens: '09:00', closes: '20:00' },
    { day: 'Friday', opens: '09:00', closes: '20:00' },
    { day: 'Saturday', opens: '09:00', closes: '20:00' },
    { day: 'Sunday', opens: '09:00', closes: '20:00' },
  ],

  whatsapp: 'https://wa.me/16452487305',
  // Canonical www form — instagram.com/... 301s here, and sameAs should carry
  // the URL the profile actually lives at rather than one that redirects.
  instagram: 'https://www.instagram.com/lussarocollection',
  // Google Business Profile place link. On 5 Dec 2026 this short link still
  // opened the listing pin at 25.783413, -80.190084. It stays on the fleet
  // reviews link and in JSON-LD sameAs: it is the listing, not a street query,
  // and the profile was not edited. Address maps use mapsSearchUrl.
  googleMaps: 'https://maps.app.goo.gl/9nEuwbuyZzhGTQscA',

  // Two different destinations, easy to mix up:
  // googleProfileLink  → the profile, for READING all reviews.
  // googleReviewLink   → the write-a-review form, for LEAVING one.
  googleProfileLink: 'https://share.google/v2UH8foV5oPBRQmxg',
  googleReviewLink: 'https://g.page/r/CZ5wPpz0J7B1EBM/review',
};

/** Public contact mailbox. Not business.email, so the footer and JSON-LD stay unchanged. */
export const contactEmail = 'info@lussarocollection.com';

// --- derived helpers, so consumers don't re-implement formatting -------------

export const telHref = `tel:${business.phone}`;
export const mailHref = business.email ? `mailto:${business.email}` : null;

/** "825 SW 8th Ct, Miami, FL 33130" */
export const addressLine = `${business.street}, ${business.city}, ${business.region} ${business.postalCode}`;

/** Google Maps search for the published address. Query text only — no place ID. */
export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine)}`;

/**
 * The address as a schema.org PostalAddress. Both JSON-LD nodes that carry an
 * address (#org and #business) import this rather than restating the fields, so
 * the two can never disagree.
 */
export const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: business.street,
  addressLocality: business.city,
  addressRegion: business.region,
  postalCode: business.postalCode,
  addressCountry: business.country,
};

/** "9 AM" from "09:00", "8 PM" from "20:00". Minutes stay when they are not :00. */
const formatClock = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
};

/** "9 AM–8 PM daily, by appointment only" when every day is identical, else a per-day list. */
export const hoursSummary = (() => {
  const { opens, closes } = business.hours[0];
  const uniform = business.hours.every((h) => h.opens === opens && h.closes === closes);
  return uniform
    ? `${formatClock(opens)}–${formatClock(closes)} daily, by appointment only`
    : business.hours.map((h) => `${h.day.slice(0, 3)} ${h.opens}–${h.closes}`).join(', ');
})();

/**
 * WhatsApp deep link with a prefilled, self-identifying message.
 *
 * Every message carries a signature line so an inbound WhatsApp says where it
 * came from without anyone having to ask. Before this, a message reading "is
 * this available this weekend" arrived with no context at all and the vehicle
 * had to be established from scratch.
 *
 * @param message  the human sentence. Pass it RAW — this function encodes it.
 *                 Do not encodeURIComponent beforehand or it double-encodes and
 *                 the customer sees %20 and %27 in their own message.
 * @param context  { car, page } — `car` names the vehicle when the link sits on
 *                 a car card, modal or page; omit it for the generic nav,
 *                 sticky and CTA-band buttons, which then say so explicitly.
 */
export const whatsappWith = (message, context = {}) => {
  const { car, page } = context;
  const source = `Sent from lussarocollection.com${page ?? ''}`;
  const subject = car ? `Vehicle: ${car}` : 'General enquiry';
  const body = [message, `— ${source} · ${subject}`].filter(Boolean).join('\n\n');
  return `${business.whatsapp}?text=${encodeURIComponent(body)}`;
};

export default business;
