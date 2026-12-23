// The blog index. One entry per published post, newest first.
//
// Posts are hand-built .astro pages rather than a content collection, so there
// is nothing for the hub to glob — this registry is what makes a post findable.
// A post missing from here is invisible: it stays out of /blog, nothing links
// to it, and it lives on sitemap crumbs alone. That is exactly how
// /blog/how-much-is-a-lamborghini-rental sat orphaned from August to October
// 2026, with zero internal links pointing at it.
//
// REGISTERING A NEW POST IS A STEP IN THE BLOG SKILL. Publishing without it
// gets you a page nobody can reach.
//
// `excerpt` is for the card on /blog. It is not the meta description — that
// lives on the post itself, computed from live fleet data so the figures can
// never go stale.

export const posts = [
  {
    slug: 'wedding-getaway-car-rental-miami',
    title: 'Wedding Getaway Car Rental in Miami: Cars, Real Totals and Timing',
    excerpt:
      'Which car fits a Miami wedding send-off, what a one-day and a three-day weekend actually cost, and when a chauffeur is the better call.',
    published: '2026-12-23',
    updated: '2026-12-23',
    hero: '/cars/rolls-royce-cullinan-rental-miami-coach-door-open.jpg',
    cluster: 'Wedding',
    readingMinutes: 6,
    relatedCars: [
      'rolls-royce-cullinan',
      'mercedes-maybach-gls-600',
      'mercedes-maybach-s580',
      'porsche-911-turbo-s',
      'ferrari-488-spider',
      'huracan-evo-spyder',
      'mercedes-amg-g63',
      'mercedes-s580',
    ],
  },
  {
    slug: 'road-trips-from-miami',
    title: 'Road Trips From Miami: Five Drives, Priced Out by the Mile',
    excerpt:
      'Five drives out of Miami, priced by the mile. Which car fits the Everglades, the Keys, Palm Beach and Naples, and what the pooled miles add once tax and Miami delivery are on the bill.',
    published: '2026-12-02',
    updated: '2026-12-02',
    hero: '/gallery/lamborghini-urus-rental-miami-brickell-side-profile.jpg',
    cluster: 'Road trips',
    readingMinutes: 10,
    relatedCars: [
      'porsche-911-turbo-s',
      'lamborghini-urus',
      'mercedes-amg-g63',
      'rolls-royce-cullinan',
      'mercedes-maybach-gls-600',
    ],
  },
  {
    slug: 'mercedes-s-class-rental-miami',
    title: 'Mercedes S-Class Rental in Miami: What It Costs and How It Works',
    excerpt:
      'What a Mercedes S-Class rental costs in Miami. The Mercedes-Benz S580 rate ladder, three bookings with tax and delivery, and when the Maybach is the one to take instead.',
    published: '2026-12-01',
    updated: '2026-12-01',
    hero: '/cars/mercedes-s580-rental-miami-side-palms.jpg',
    cluster: 'S-Class',
    readingMinutes: 8,
    relatedCars: ['mercedes-s580', 'mercedes-maybach-s580', 'mercedes-maybach-gls-600'],
  },
  {
    slug: 'how-much-to-rent-a-rolls-royce-miami',
    title: 'How Much to Rent a Rolls-Royce in Miami',
    excerpt:
      'What the Rolls-Royce Cullinan costs per day in Miami, how the rate drops on a longer booking, and when the Mercedes-Maybach GLS 600 is the better buy.',
    published: '2026-11-30',
    updated: '2026-11-30',
    hero: '/cars/rolls-royce-cullinan-rental-miami-front-quarter.jpg',
    cluster: 'Rolls-Royce',
    readingMinutes: 8,
    relatedCars: ['rolls-royce-cullinan', 'mercedes-maybach-gls-600'],
  },
  {
    slug: 'what-is-an-exotic-car-miami-rental',
    title: 'What Is an Exotic Car?',
    excerpt:
      'What the word exotic actually means, which Miami rentals pass the four tests, and the borderline cases people argue about.',
    published: '2026-11-29',
    updated: '2026-11-29',
    hero: '/cars/ferrari-sf90-rental-miami-arrival.jpg',
    cluster: 'Exotic cars',
    readingMinutes: 8,
    relatedCars: [
      'huracan-sto',
      'huracan-evo',
      'huracan-evo-spyder',
      'sf90',
      'porsche-911-turbo-s',
      'lamborghini-urus',
      'rolls-royce-cullinan',
    ],
  },
  {
    slug: 'things-to-do-on-new-years-eve-miami',
    title: "Things to Do on New Year's Eve in Miami",
    excerpt:
      "Official New Year's Eve fireworks at Bayfront Park and on Miami Beach, and which car to take if the night ends after midnight.",
    published: '2026-11-28',
    updated: '2026-11-28',
    hero: '/cars/mercedes-maybach-gls-600-rental-miami-side-skyline.jpg',
    cluster: "New Year's Eve",
    readingMinutes: 7,
    relatedCars: [
      'mercedes-maybach-gls-600',
      'mercedes-maybach-s580',
      'mercedes-s580',
      'lamborghini-urus',
      'mercedes-amg-g63',
      'rolls-royce-cullinan',
      'porsche-911-turbo-s',
    ],
  },
  {
    slug: 'rent-a-lamborghini-for-a-day-miami',
    title: 'Rent a Lamborghini for a Day in Miami: How to Spend It',
    excerpt:
      'Where to drive a Lamborghini for one day in Miami. Four routes that fit the miles, which car to take, and what the Huracán STO actually costs once delivery and tax are on the bill.',
    published: '2026-11-27',
    updated: '2026-11-27',
    hero: '/cars/lamborghini-huracan-sto-rental-miami-front-quarter.jpg',
    cluster: 'Lamborghini',
    readingMinutes: 7,
    relatedCars: ['huracan-sto', 'lamborghini-urus', 'huracan-evo', 'huracan-evo-spyder'],
  },
  {
    slug: 'how-much-to-rent-a-maybach-miami',
    title: 'How Much to Rent a Maybach in Miami',
    excerpt:
      'What a Mercedes-Maybach costs per day in Miami for the GLS 600 and the Maybach S580, what that rate includes, and when a chauffeur is the better call.',
    published: '2026-11-26',
    updated: '2026-11-26',
    hero: '/cars/mercedes-maybach-gls-600-rental-miami-front-quarter.jpg',
    cluster: 'Maybach',
    readingMinutes: 7,
    relatedCars: ['mercedes-maybach-gls-600', 'mercedes-maybach-s580', 'mercedes-s580'],
  },
  {
    slug: 'luxury-car-rental-miami-beach-art-basel',
    title: 'Luxury Car Rental Miami Beach for Art Basel',
    excerpt:
      'For Art Basel week we deliver a Lamborghini Urus, a Mercedes-Maybach GLS 600, or a Mercedes-Benz S580 to Miami Beach. Which one fits depends on who is driving.',
    published: '2026-11-25',
    updated: '2026-11-25',
    hero: '/cars/lamborghini-urus-rental-miami-front-quarter.jpg',
    cluster: 'Art Basel',
    readingMinutes: 11,
    relatedCars: ['lamborghini-urus', 'mercedes-maybach-gls-600', 'mercedes-s580'],
  },
  {
    slug: 'how-old-do-you-have-to-be-to-rent-an-exotic-car-in-miami',
    title: 'Miami Exotic Car Rental 18+: Rent at 18 With Us',
    excerpt:
      'Florida sets no minimum rental age, and much of the industry still says 25. We rent from 18. What the law requires, what to bring, and which car to start with.',
    published: '2026-11-15',
    updated: '2026-11-15',
    hero: '/cars/porsche-911-turbo-s-cabriolet-rental-miami-front-quarter.jpg',
    cluster: 'Before you book',
    readingMinutes: 7,
    // The cars the post recommends for a first rental; their pages link back.
    relatedCars: ['lamborghini-urus', 'huracan-evo', 'mercedes-s580'],
  },
  {
    slug: 'lamborghini-huracan-sto-vs-evo-rental-miami',
    title: 'Huracán STO vs EVO Rental Miami: Which to Rent',
    excerpt:
      'Three Huracáns, one V10. What the STO adds over the EVO, when the EVO Spyder is the better call, and why the STO is the one we would hand you the keys to.',
    published: '2026-11-15',
    updated: '2026-11-15',
    hero: '/cars/lamborghini-huracan-sto-rental-miami-front-quarter.jpg',
    cluster: 'Comparison',
    readingMinutes: 8,
    // The STO is listed first: the owner wants this post to feed the STO page,
    // and these car pages link back to it under "Related guide".
    relatedCars: ['huracan-sto', 'huracan-evo', 'huracan-evo-spyder'],
  },
  {
    slug: 'no-insurance-rentals-miami',
    title: 'No Insurance Rentals Miami: What It Costs',
    excerpt:
      'You do not need a policy of your own to rent here. What a daily policy actually costs on a Maybach, why your own cover probably will not stretch to one, and the four things we check before anyone drives.',
    published: '2026-10-22',
    updated: '2026-10-22',
    hero: '/cars/mercedes-maybach-gls-600-rental-miami-side-palms.jpg',
    cluster: 'Before you book',
    readingMinutes: 7,
    relatedCars: ['mercedes-maybach-gls-600', 'mercedes-maybach-s580', 'mercedes-s580'],
  },
  {
    slug: 'well-kept-exotic-car-rental-miami',
    // Matches the post's own <title> verbatim, by the owner's call on 10 Oct.
    // The other two entries keep a shorter card-specific headline; this one
    // leads with the brand on purpose, so the name shows on /blog and in every
    // RelatedPosts card as well as in the SERP.
    title: 'Lussaro Collection Keeps its Miami Exotics Smoke-Free',
    excerpt:
      'Every company in this city says the cars are immaculate. Here is what we actually do between rentals, and the three things you can check yourself before handing anyone a deposit.',
    published: '2026-10-07',
    updated: '2026-10-07',
    hero: '/cars/ferrari-sf90-rental-miami-red-interior.jpg',
    cluster: 'The standard',
    readingMinutes: 7,
    relatedCars: ['sf90', 'mercedes-s580'],
  },
  {
    slug: 'mercedes-s580-vs-maybach-s580-rental-miami',
    title: 'Mercedes S580 vs Maybach S580: Which to Rent',
    excerpt:
      'Two cars, one badge, several hundred dollars a day between them. The engine is the same in both — the difference is entirely in the back seat, and it only matters if someone is sitting there.',
    published: '2026-10-06',
    updated: '2026-10-06',
    hero: '/cars/mercedes-maybach-s580-rental-miami-side-profile.jpg',
    cluster: 'Comparison',
    readingMinutes: 6,
    // Car pages that should link to this post. This is the other half of the
    // cluster: posts link out to the money pages, and the money pages have to
    // link back or every post stays an island.
    relatedCars: ['mercedes-s580', 'mercedes-maybach-s580'],
  },
  {
    slug: 'how-much-is-a-lamborghini-rental',
    title: 'How Much Is a Lamborghini Rental? Miami Rates',
    excerpt:
      'What a Lamborghini actually costs to rent in Miami — day rates for the Urus and the Huracán EVO, what the deposit covers, and the mileage included before anything is added.',
    published: '2026-08-14',
    updated: '2026-08-14',
    // Keyed in image-alt.js, so the card and the post share one alt string.
    hero: '/cars/lamborghini-urus-rental-miami-front-quarter.jpg',
    cluster: 'Lamborghini',
    readingMinutes: 9,
    relatedCars: ['lamborghini-urus', 'huracan-evo', 'huracan-evo-spyder'],
  },
];

/** Newest first. Sorted here so every consumer gets the same order. */
export const postsByDate = [...posts].sort((a, b) => b.published.localeCompare(a.published));

export const postPath = (post) => `/blog/${post.slug}`;

export const postBySlug = (slug) => posts.find((p) => p.slug === slug) ?? null;

/** Posts that should surface on a given car page, newest first. */
export const postsForCar = (carSlug) =>
  postsByDate.filter((p) => (p.relatedCars ?? []).includes(carSlug));

/** "August 14, 2026" — matches the dateline the posts themselves print. */
export const formatPostDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

export default posts;
