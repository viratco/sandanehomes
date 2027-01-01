// Gurugram properties operated by Residences by Sandane Homes.
// Single source for the /residences/gurgaon hub, the /residences showcase,
// the footer links and the JSON-LD built in generate-seo.js.
// Each slug must match a detail page in landingPages.js.

export const GURUGRAM_HUB_PATH = '/residences/gurgaon';

export const gurugramResidences = [
  {
    slug: 'elevate-hines-sector-58-gurgaon',
    name: 'Conscient Hines Elevate',
    sector: 'Sector 58',
    neighbourhood: 'Golf Course Extension Road',
    streetAddress: 'Conscient Hines Elevate, Sector 58, Golf Course Extension Road',
    propertyType: 'High-rise luxury condominium',
    configuration: '3BHK apartments',
    size: '2,095 – 2,595 sq.ft.',
    sqft: [2095, 2595],
    bedrooms: 3,
    metro: 'Sector 55-56 Rapid Metro · 8 min drive',
    cyberCity: '18 min drive',
    bestFor: 'Expat families and senior executives who want a resort-style clubhouse',
    highlights: [
      'International-grade tower developed with Hines',
      'Clubhouse with pool and squash courts included',
      'Vehicle-free landscaped podium',
    ],
  },
  {
    slug: 'green-meadows-sector-27-gurgaon',
    name: 'Green Meadows',
    sector: 'Sector 27',
    neighbourhood: 'near HUDA City Centre',
    streetAddress: 'Green Meadows, Sector 27',
    propertyType: 'Independent builder floor',
    configuration: '4BHK private floor',
    size: '2,230 sq.ft.',
    sqft: [2230, 2230],
    bedrooms: 4,
    metro: 'Millennium City Centre (HUDA) Metro · 8 min walk',
    cyberCity: '10 min drive',
    bestFor: 'Families and project teams who need four bedrooms and full privacy',
    highlights: [
      'Entire floor with private lift landing',
      '4 bedrooms, 4 bathrooms',
      'Walk to the Yellow Line metro',
    ],
  },
  {
    slug: 'sushant-lok-block-a-sector-27-gurgaon',
    name: 'Sushant Lok Block A',
    sector: 'Sector 27',
    neighbourhood: 'Sushant Lok 1',
    streetAddress: 'Block A, Sushant Lok 1, Sector 27',
    propertyType: 'Independent builder floor',
    configuration: '4BHK private floor',
    size: '300 sq.yd. (~2,700 sq.ft.)',
    sqft: [2700, 2700],
    bedrooms: 4,
    metro: 'Millennium City Centre (HUDA) Metro · 4 min drive',
    cyberCity: '12 min drive',
    bestFor: 'Executives who want a quiet, leafy street close to Galleria Market',
    highlights: [
      'Tree-lined, established expat neighbourhood',
      'Minutes from Galleria Market and Max Hospital',
      'Turnkey furnished by Sandane',
    ],
  },
  {
    slug: 'catarina-villa-sushant-lok-3-gurgaon',
    name: 'Catarina by Sandane Homes',
    sector: 'Sector 57',
    neighbourhood: 'Sushant Lok 3',
    streetAddress: 'Sushant Lok 3, Sector 57',
    propertyType: 'Private villa',
    configuration: '5BHK villa',
    // From the owner's brochure (4 Dec 2026): about 6,000 sq ft built-up on a 418 sq yd plot.
    // Commute times not confirmed yet: pages leave them out until they are.
    size: '6,000 sq.ft. built-up (418 sq.yd. plot)',
    sqft: [6000, 6000],
    bedrooms: 5,
    nightly: true, // bookable by the night as well as by the month
    metro: null,
    cyberCity: null,
    bestFor: 'Families, staycations and celebrations, and executives on long stays who want a whole house',
    highlights: [
      '6,000 sq ft, 5 ensuite bedrooms',
      'Private lift, rooftop terrace and landscaped courtyard',
      'Stilt parking for 6 cars and servant quarters',
    ],
  },
];

// FAQs for the /residences/gurgaon hub (rendered on the page and as FAQPage JSON-LD)
export const gurugramHubFaqs = [
  {
    q: 'Which serviced apartments in Gurgaon suit expats?',
    a: 'Expats on assignments of a few months or more usually do best in an entire furnished home rather than a hotel-style unit: more space, a full kitchen and a quieter street. Ours are a 3BHK at Conscient Hines Elevate on Golf Course Extension Road (Sector 58) and two 4BHK private floors in Sector 27 near Millennium City Centre metro, with daily housekeeping, Wi-Fi, utilities and power backup included, a 30-day minimum stay and help in Japanese.',
  },
  {
    q: 'How does corporate housing in Gurgaon work with Residences by Sandane Homes?',
    a: 'The company leases the home and we invoice the company each month with a GST invoice, so the employee never deals with rent, deposits or landlords. We prepare the home before arrival, give your HR team one point of contact, and stays run from 30 days to multi-year postings.',
  },
  {
    q: 'Where are Residences by Sandane Homes located in Gurgaon?',
    a: "Close to where you'll work. Our Gurugram residences are in Sector 58 on Golf Course Extension Road (Conscient Hines Elevate, about 18 minutes to Cyber City) and in Sector 27 near MG Road (Green Meadows and Sushant Lok Block A, 10–12 minutes to Cyber City, with Millennium City Centre metro a short walk or drive away). Catarina by Sandane Homes is a 5 BHK villa with a private garden and lift in Sushant Lok 3 (Sector 57). We also have residences in Greater Noida.",
  },
  {
    q: 'What is included in the monthly rent?',
    a: 'Everything needed to live normally from the first night: a fully furnished home with 3 to 5 bedrooms, daily housekeeping with linen changes twice a week, Wi-Fi, electricity, water, 100% power backup, and society maintenance charges, and repairs handled by our team. One monthly amount, no broker fees.',
  },
  {
    q: 'Can our company pay directly and receive a GST invoice?',
    a: 'Yes. We invoice your company directly each month with a GST invoice, so your employee never has to deal with rent, deposits or landlords.',
  },
  {
    q: 'Do you support Japanese and Korean expats moving to Gurgaon?',
    a: 'Yes. Much of our work is housing Japanese and Korean professionals in Gurugram. We prepare the apartment before arrival and can provide a bilingual English–Japanese city guide covering the commute, groceries, hospitals and registration.',
  },
  {
    q: 'Do you have a villa for rent in Gurgaon?',
    a: 'Yes. Catarina by Sandane Homes is a furnished 5 BHK villa of 6,000 sq ft in Sushant Lok 3 (Sector 57), with a courtyard, rooftop lawn, private lift and car parking. Book the whole villa by the night or by the month, or a single ensuite room by the night, week or month.',
  },
  {
    q: 'Can I book a villa in Gurgaon for a party or for one night?',
    a: 'Yes. Catarina by Sandane Homes, our private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, can be booked by the day for parties, functions and shoots, by the night for staycations, or by the month. It takes up to 20 guests. Our apartments and floors are for stays of a month or more.',
  },
  {
    q: 'What is the minimum stay?',
    a: '30 days (1 month) for the apartments and floors. Stays run from there to multi-year corporate postings, and can be extended as assignments change. Catarina, our 5 BHK villa in Sushant Lok 3, can also be booked for a single day or night, for staycations, parties, shoots and small functions.',
  },
];

export const isGurugramResidence = (slug) => gurugramResidences.some((r) => r.slug === slug);

// Home sizes in plain numbers, so pages and schema.org data always agree.
const sqftText = (n) => n.toLocaleString('en-US');
// null when a home's size isn't confirmed yet.
export const residenceSqftLabel = (r) => {
  if (!r.sqft) return null;
  return r.sqft[0] === r.sqft[1] ? `${sqftText(r.sqft[0])} sq ft` : `${sqftText(r.sqft[0])}–${sqftText(r.sqft[1])} sq ft`;
};
const SIZED = gurugramResidences.filter((r) => r.sqft);
const GURUGRAM_SQFT_MIN = Math.min(...SIZED.map((r) => r.sqft[0]));
const GURUGRAM_SQFT_MAX = Math.max(...SIZED.map((r) => r.sqft[1]));
const GURUGRAM_BED_MIN = Math.min(...gurugramResidences.map((r) => r.bedrooms));
const GURUGRAM_BED_MAX = Math.max(...gurugramResidences.map((r) => r.bedrooms));
export const GURUGRAM_SIZE_LABEL = `${sqftText(GURUGRAM_SQFT_MIN)}–${sqftText(GURUGRAM_SQFT_MAX)} sq ft`;

// One Gurugram home, as a range across the residences we run. unitCode FTK = square foot.
export const gurugramHomeSpecSchema = {
  '@type': 'Apartment',
  name: `Entire furnished ${GURUGRAM_BED_MIN}–${GURUGRAM_BED_MAX} BHK serviced home in Gurugram`,
  accommodationCategory: 'Serviced apartment for long corporate stays',
  floorSize: { '@type': 'QuantitativeValue', minValue: GURUGRAM_SQFT_MIN, maxValue: GURUGRAM_SQFT_MAX, unitCode: 'FTK' },
  numberOfBedrooms: { '@type': 'QuantitativeValue', minValue: GURUGRAM_BED_MIN, maxValue: GURUGRAM_BED_MAX },
};

// schema.org entries shared by the client (react-helmet) and generate-seo.js
export const gurugramResidenceSchema = (r, baseUrl = 'https://www.sandanehomes.com') => ({
  '@type': 'Accommodation',
  // A home we have delivered: the building and locality only, no street address.
  name: `${r.name}, ${r.sector}, Gurugram`,
  url: `${baseUrl}/${r.slug}`,
  accommodationCategory: r.propertyType === 'Private villa'
    ? 'Private villa, booked by the day or night for parties, staycations and shoots, or by the month'
    : 'Serviced apartment for long corporate stays',
  numberOfBedrooms: r.bedrooms,
  ...(r.sqft && {
    floorSize: r.sqft[0] === r.sqft[1]
      ? { '@type': 'QuantitativeValue', value: r.sqft[0], unitCode: 'FTK' }
      : { '@type': 'QuantitativeValue', minValue: r.sqft[0], maxValue: r.sqft[1], unitCode: 'FTK' },
  }),
  // Minimum stay is one month (see gurugramHubFaqs). unitCode MON = month.
  ...(!r.nightly && { leaseLength: { '@type': 'QuantitativeValue', minValue: 1, unitCode: 'MON' } }),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Gurugram',
    addressRegion: 'Haryana',
    addressCountry: 'IN',
  },
});

export const gurugramItemListSchema = (baseUrl = 'https://www.sandanehomes.com') => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Homes delivered by Residences by Sandane Homes in Gurugram (Gurgaon)',
  url: `${baseUrl}${GURUGRAM_HUB_PATH}`,
  numberOfItems: gurugramResidences.length,
  itemListElement: gurugramResidences.map((r, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: gurugramResidenceSchema(r, baseUrl),
  })),
});
