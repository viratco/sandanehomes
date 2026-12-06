// Greater Noida & Noida pages for Residences by Sandane Homes, grouped by what people search for.
// Single source for the "Find a home in Greater Noida" links on the hub page
// (/serviced-apartments-greater-noida), the breadcrumb on each page and the hub's ItemList data.
// Keep it honest: our Greater Noida homes are in Jaypee Greens, Ansal Golf Links and
// Godrej Golf Links (see residencesAnswers.js); elsewhere we find a home on request.

export const GREATER_NOIDA_HUB_PATH = '/serviced-apartments-greater-noida';
export const GREATER_NOIDA_HUB_NAME = 'Greater Noida';

export const GREATER_NOIDA_GROUPS = [
  {
    title: 'Where our homes are',
    links: [
      ['/serviced-apartments-jaypee-greens', 'Jaypee Greens', 'Gated golf township near Pari Chowk'],
      ['/serviced-apartments-ansal-golf-links', 'Ansal Golf Links', 'Spacious, quiet society; our Greater Noida hotels are here too'],
      ['/serviced-apartments-godrej-golf-link', 'Godrej Golf Links', 'Gated golf community with apartments and villas'],
    ],
  },
  {
    title: 'By what you need',
    links: [
      ['/furnished-apartments-greater-noida', 'Fully furnished apartments', 'Move-in-ready 3–5 BHK homes and villas'],
      ['/fully-furnished-house-for-rent-greater-noida', 'Fully furnished house for rent', 'An entire home, not a room'],
      ['/long-stay-apartments-greater-noida', 'Long stay apartments', 'From one month to multi-year postings'],
      ['/corporate-housing-greater-noida', 'Corporate housing', 'Company lease, one monthly GST invoice'],
      ['/corporate-guest-house-greater-noida', 'Corporate guest house', 'Homes for visiting company teams'],
      ['/luxury-villa-rental-greater-noida', 'Luxury villa rental', 'Independent villas for senior staff and families'],
      ['/apartment-finding-service-greater-noida', 'Apartment finding service', 'We find and set up a home for you'],
    ],
  },
  {
    title: 'Near where you work',
    links: [
      ['/apartments-near-india-expo-centre', 'Near India Expo Centre & Mart', 'For exhibitors and trade-fair teams'],
      ['/serviced-homes-greater-noida-industrial-area', 'Greater Noida industrial areas', 'For plant and factory staff'],
      ['/serviced-homes-noida-sector-62-81', 'Noida Sectors 62–81', 'For Noida office and IT staff'],
      ['/corporate-accommodation-noida', 'Corporate accommodation in Noida', 'Company stays across Noida'],
      ['/accommodation-visiting-engineers-noida', 'Visiting engineers', 'Homes for engineers on project visits'],
    ],
  },
  {
    title: 'For expat employees',
    links: [
      ['/japanese-expat-housing-delhi-ncr', 'Japanese expat housing', 'Japanese-speaking support'],
      ['/japanese-expat-housing-greater-noida', 'Japanese families in Greater Noida', 'Homes for families on postings'],
      ['/korean-expat-housing-delhi-ncr', 'Korean expat housing', 'Reach us on KakaoTalk or WhatsApp'],
      ['/korean-guest-house-greater-noida', 'Korean guest house', 'Korean breakfast and dinner included'],
      ['/chinese-expat-housing-greater-noida', 'Chinese expat housing', 'Homes for Chinese company staff'],
      ['/expat-housing-delhi-ncr', 'Expat housing in Delhi NCR', 'For any nationality'],
      ['/relocation-housing-noida', 'Relocation housing in Noida', 'Homes for relocating employees'],
      ['/residences/relocation', 'Relocation services', 'Help beyond the home itself'],
      ['/company-lease-apartments-delhi-ncr', 'Company lease apartments', 'How a company lease works'],
    ],
  },
];

export const GREATER_NOIDA_LINKS = GREATER_NOIDA_GROUPS.flatMap((g) => g.links);

// Landing pages (landingPages.js) that sit under the Greater Noida hub in the breadcrumb.
const NOT_UNDER_HUB = new Set(['/expat-housing-delhi-ncr', '/residences/relocation', '/company-lease-apartments-delhi-ncr']);
export const isUnderGreaterNoidaHub = (path) =>
  !NOT_UNDER_HUB.has(path) && GREATER_NOIDA_LINKS.some(([p]) => p === path);

export const greaterNoidaBreadcrumb = (path, name, baseUrl = 'https://www.sandanehomes.com') => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
    { '@type': 'ListItem', position: 2, name: 'Residences by Sandane Homes', item: `${baseUrl}/residences` },
    { '@type': 'ListItem', position: 3, name: GREATER_NOIDA_HUB_NAME, item: `${baseUrl}${GREATER_NOIDA_HUB_PATH}` },
    { '@type': 'ListItem', position: 4, name, item: `${baseUrl}${path}` },
  ],
});

// ItemList of every Greater Noida page, for the hub.
export const greaterNoidaItemList = (baseUrl = 'https://www.sandanehomes.com') => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Residences by Sandane Homes in Greater Noida and Noida',
  numberOfItems: GREATER_NOIDA_LINKS.length,
  itemListElement: GREATER_NOIDA_LINKS.map(([path, name], i) => ({
    '@type': 'ListItem', position: i + 1, name, url: `${baseUrl}${path}`,
  })),
});
