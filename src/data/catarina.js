// Catarina by Sandane Homes: one source for the villa's page (src/components/pages/Catarina.jsx),
// its structured data and image sitemap entries (generate-seo.js).
// Plain data only (no asset imports): generate-seo.js imports this file with plain Node.
//
// Confirmed by the owner (3 Dec 2026): 5 BHK villa of 418 sq yd in Sushant Lok 3 (Sector 57),
// Gurugram; private garden/lawn, private lift, terrace, car parking; for expats, companies and
// individuals. Standard Residences terms apply (30-day minimum, GST invoice, housekeeping,
// 300 Mbps Wi-Fi, 100% power backup, utilities and maintenance). Not confirmed, so not stated:
// commute times, built-up area, prices, ratings.

export const CATARINA_SLUG = 'catarina-villa-sushant-lok-3-gurgaon';
export const CATARINA_PATH = `/${CATARINA_SLUG}`;

// Stable public URLs (not hashed build assets) so Google Images and structured data can use them.
const IMG = '/images/catarina/catarina-villa-gurgaon-';
export const CATARINA_PHOTOS = [
  { src: `${IMG}living-foyer.webp`, title: 'Living Room', desc: 'A marble-floored living area with a backlit feature wall and lounge seating.' },
  { src: `${IMG}dining.webp`, title: 'Dining Room', desc: 'An eight-seat dining table under a lit, coved ceiling, open to the living room and kitchen.' },
  { src: `${IMG}bar-lounge.webp`, title: 'Bar Lounge', desc: 'A bar counter with four stools and arched, lit display shelves.' },
  { src: `${IMG}staircase.webp`, title: 'Staircase', desc: 'A double-height stairwell with a curved glass balustrade and a cascading chandelier.' },
  { src: `${IMG}prayer-room.webp`, title: 'Prayer Room', desc: 'A dedicated prayer room with a backlit carved panel.' },
  { src: `${IMG}terrace-garden.webp`, title: 'Terrace Garden', desc: 'An open terrace with a lawn and an outdoor seating area under a pergola.' },
];
export const CATARINA_HERO = CATARINA_PHOTOS[0].src;
// Smaller copies (made with sharp: -800 and -1200 widths) so phones don't download the 2000px
// originals. The originals stay for structured data and the image sitemap.
export const catarinaSized = (photo, w) => photo.src.replace('.webp', `-${w}.webp`);
export const catarinaSrcSet = (photo) => `${catarinaSized(photo, 800)} 800w, ${catarinaSized(photo, 1200)} 1200w`;
export const catarinaPhotoAlt = (photo) =>
  `${photo.title} at Catarina by Sandane Homes, a 5 BHK villa for rent in Sushant Lok 3, Gurgaon`;

// Guides about Catarina on the blog, linked from the villa's page.
export const CATARINA_GUIDES = [
  ['catarina-by-sandane-homes-5-bhk-villa-sushant-lok-3-gurgaon', 'Introducing Catarina: a 5 BHK villa in Sushant Lok 3'],
  ['5-bhk-furnished-villa-for-rent-gurgaon', '5 BHK furnished villa for rent in Gurgaon'],
  ['furnished-villa-monthly-rental-gurgaon', 'Renting a furnished villa by the month in Gurgaon'],
  ['villa-vs-apartment-gurgaon-long-posting', 'Villa or apartment for a 1–3 year posting?'],
  ['villa-for-senior-executive-housing-gurgaon', 'Housing a country head or senior executive'],
  ['villa-for-japanese-korean-families-gurgaon', 'A villa for Japanese and Korean families'],
  ['moving-to-gurgaon-with-children-family-villa', 'Moving to Gurgaon with children'],
  ['villa-with-private-lift-gurgaon-visiting-parents', 'A private lift for visiting parents'],
  ['work-from-home-villa-gurgaon', 'Working from home in a villa'],
  ['villa-for-india-office-setup-team-gurgaon', 'Housing an India office launch team'],
  ['catarina-5bhk-villa-gurgaon-ja', 'カタリナ：グルガオンの5BHKヴィラ（日本語）'],
  ['catarina-5bhk-villa-gurgaon-ko', '카타리나: 구르가온 5BHK 빌라 (한국어)'],
];

const AMENITIES = [
  'Private lift',
  'Private garden',
  'Open terrace',
  'Car parking',
  'Fully furnished with kitchenware',
  'Housekeeping, linen changed twice a week',
  '300 Mbps Wi-Fi',
  '100% power backup',
  'Utilities and maintenance included',
];

// The villa itself, as structured data. No geo coordinates, street address, price or rating:
// none of them is confirmed.
export const catarinaHouseSchema = (baseUrl = 'https://www.sandanehomes.com') => ({
  '@context': 'https://schema.org',
  '@type': 'House',
  '@id': `${baseUrl}${CATARINA_PATH}#villa`,
  name: 'Catarina by Sandane Homes',
  alternateName: 'Catarina Villa, Sushant Lok 3, Gurgaon',
  description: 'An entire furnished 5 BHK villa of 418 sq yd for rent by the month in Sushant Lok 3 (Sector 57), Gurugram, with a private garden, private lift, open terrace and car parking. Run by Residences by Sandane Homes for expat families, companies and individuals, from 30 days to multi-year stays.',
  url: `${baseUrl}${CATARINA_PATH}`,
  image: CATARINA_PHOTOS.map((p) => `${baseUrl}${p.src}`),
  accommodationCategory: 'Villa',
  numberOfBedrooms: 5,
  floorSize: { '@type': 'QuantitativeValue', value: 418, unitCode: 'YDK', unitText: 'sq yd' },
  leaseLength: { '@type': 'QuantitativeValue', minValue: 1, unitCode: 'MON' },
  amenityFeature: AMENITIES.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
  containedInPlace: { '@type': 'Place', name: 'Sushant Lok 3, Sector 57, Gurugram' },
  address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressRegion: 'Haryana', addressCountry: 'IN' },
});
