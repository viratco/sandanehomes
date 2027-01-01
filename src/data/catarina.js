// Catarina by Sandane Homes: one source for the villa's page (src/components/pages/Catarina.jsx),
// its structured data and image sitemap entries (generate-seo.js).
// Plain data only (no asset imports): generate-seo.js imports this file with plain Node.
//
// NOT a new build (owner, 14 Dec 2026): an established home newly taken on by Sandane Homes, already
// lived in by guests. Never call it "newly built" or "brand new".
//
// Confirmed by the owner (3 Dec 2026) and the owner's brochure (4 Dec 2026): 5 BHK
// villa, about 6,000 sq ft built-up on a 418 sq yd plot, in a gated community in Sushant Lok 3
// (Sector 57), Gurugram, near Golf Course Road; 5 ensuite bedrooms with walk-in closets, private
// lift, rooftop terrace and lawn, landscaped courtyard, stilt parking for 6 cars, servant
// quarters, private temple, modular island kitchen; for expats, companies and individuals. Bookable by the night or by the month (owner, 4 Dec 2026); parties, shoots, small
// ceremonies and offsites allowed; home theatre; pets allowed. Residences services apply (GST invoice, housekeeping,
// 300 Mbps Wi-Fi, 100% power backup, utilities and maintenance). Not confirmed, so not stated:
// commute times, prices, ratings.

export const CATARINA_SLUG = 'catarina-villa-sushant-lok-3-gurgaon';
export const CATARINA_PATH = `/${CATARINA_SLUG}`;

// Stable public URLs (not hashed build assets) so Google Images and structured data can use them.
const IMG = '/images/catarina/catarina-villa-gurgaon-';
export const CATARINA_PHOTOS = [
  { key: 'living-foyer', src: `${IMG}living-foyer.webp`, title: 'Marble Lobby', desc: 'A marble lobby with a backlit feature wall and designer lighting.' },
  { key: 'living-room', src: `${IMG}living-room.webp`, title: 'Living Room', desc: 'A light-filled formal living room with marble floors and a statement stone wall.' },
  { key: 'dining', src: `${IMG}dining.webp`, title: 'Dining Room', desc: 'An eight-seat dining table under a lit, coved ceiling, open to the living room and kitchen.' },
  { key: 'kitchen', src: `${IMG}kitchen.webp`, title: 'Island Kitchen', desc: 'A modular kitchen with a central island, open to the dining area.' },
  { key: 'bar-lounge', src: `${IMG}bar-lounge.webp`, title: 'Bar Lounge', desc: 'A bar counter with four stools and arched, lit display shelves.' },
  { key: 'bedroom-suite', src: `${IMG}bedroom-suite.webp`, title: 'Ensuite Bedroom', desc: 'One of five ensuite bedroom suites, with a sculpted feature wall.' },
  { key: 'walk-in-closet', src: `${IMG}walk-in-closet.webp`, title: 'Walk-in Closet', desc: 'Floor-to-ceiling wardrobes with built-in drawers and shelving.' },
  { key: 'staircase', src: `${IMG}staircase.webp`, title: 'Staircase', desc: 'A double-height stairwell with a curved glass balustrade and a cascading chandelier.' },
  { key: 'prayer-room', src: `${IMG}prayer-room.webp`, title: 'Private Temple', desc: 'A dedicated prayer room with a backlit carved panel.' },
  { key: 'courtyard', src: `${IMG}courtyard.webp`, title: 'Courtyard', desc: 'A landscaped private courtyard with a lawn.' },
  { key: 'rooftop-lawn', src: `${IMG}rooftop-lawn.webp`, title: 'Rooftop Lawn', desc: 'A rooftop lawn with garden seating, potted plants and a pergola-covered sitting area.' },
  { key: 'stilt-parking', src: `${IMG}stilt-parking.webp`, title: 'Stilt Parking', desc: 'Covered stilt parking for six cars.' },
];
export const CATARINA_HERO = CATARINA_PHOTOS[0].src;

// The professional shoot of the furnished villa (Dec 2026), used on the main villa page.
// Same file naming and -800/-1200 copies as above.
export const CATARINA_SHOOT = [
  { key: 'living-lounge', src: `${IMG}living-lounge.webp`, title: 'Living Room', desc: 'The living room, with a marble inlay floor, opening through to the games lounge.' },
  { key: 'sitting-area', src: `${IMG}sitting-area.webp`, title: 'Sitting Area', desc: 'Armchairs beside the glass partition, with the games lounge beyond.' },
  { key: 'tv-lounge-dining', src: `${IMG}tv-lounge-dining.webp`, title: 'TV Lounge', desc: 'A TV lounge under a lit, coved ceiling, open to the dining area.' },
  { key: 'games-lounge', src: `${IMG}games-lounge.webp`, title: 'Games Lounge', desc: 'A billiards table, Chesterfield sofas and a backlit marble wall.' },
  { key: 'billiards-table', src: `${IMG}billiards-table.webp`, title: 'Billiards', desc: 'The billiards table, racked and ready for a game.' },
  { key: 'island-kitchen', src: `${IMG}island-kitchen.webp`, title: 'Island Kitchen', desc: 'A modular kitchen with a marble-finish island and open shelving.' },
  { key: 'kitchen-appliances', src: `${IMG}kitchen-appliances.webp`, title: 'Kitchen', desc: 'A built-in oven and microwave, a double-door fridge and a curved counter.' },
  { key: 'lift-staircase', src: `${IMG}lift-staircase.webp`, title: 'Lift & Staircase', desc: 'The private lift beside the staircase, serving every floor.' },
  { key: 'chandelier-stairwell', src: `${IMG}chandelier-stairwell.webp`, title: 'Stairwell', desc: 'A cascading chandelier through the curved glass stairwell.' },
  { key: 'chandelier-detail', src: `${IMG}chandelier-detail.webp`, title: 'Chandelier', desc: 'The chandelier against the backlit stone wall.', portrait: true },
  { key: 'upstairs-lounge', src: `${IMG}upstairs-lounge.webp`, title: 'Upstairs Lounge', desc: 'An upstairs sitting room with a lit display wall.' },
  { key: 'upstairs-landing', src: `${IMG}upstairs-landing.webp`, title: 'Upstairs Landing', desc: 'The upstairs landing, looking across the stairwell to the lounge.' },
  { key: 'bedroom-king', src: `${IMG}bedroom-king.webp`, title: 'Ensuite Bedroom', desc: 'One of five ensuite bedrooms, with a tufted headboard and bedside lamps.' },
  { key: 'bedroom-balcony', src: `${IMG}bedroom-balcony.webp`, title: 'Bedroom with Balcony', desc: 'A bedroom with glass doors out to a balcony.' },
  { key: 'bedroom-lamp', src: `${IMG}bedroom-lamp.webp`, title: 'Bedroom', desc: 'A calm, warm-lit room with space to unpack.' },
  { key: 'ensuite-bathroom', src: `${IMG}ensuite-bathroom.webp`, title: 'Ensuite Bathroom', desc: 'A vessel basin, a round mirror and a shaving mirror.' },
  { key: 'tea-tray', src: `${IMG}tea-tray.webp`, title: 'Tea & Coffee Tray', desc: 'A kettle, mugs and a tea and coffee tray in the room.' },
];

// Booking platforms for a single room, shown by the "Book a Room" button on the villa page.
// Placeholders until the owner sends the listing links: an entry with no url shows as "Link coming soon".
export const CATARINA_ROOM_OTAS = [
  { name: 'Booking.com', url: '' },
  { name: 'Airbnb', url: '' },
  { name: 'MakeMyTrip', url: '' },
  { name: 'Agoda', url: '' },
];

export const catarinaPhoto = (key) => CATARINA_PHOTOS.find((p) => p.key === key) || CATARINA_SHOOT.find((p) => p.key === key);
// Smaller copies (made with sharp: -800 and -1200 widths) so phones don't download the 2000px
// originals. The originals stay for structured data and the image sitemap.
export const catarinaSized = (photo, w) => photo.src.replace('.webp', `-${w}.webp`);
export const catarinaSrcSet = (photo) => `${catarinaSized(photo, 800)} 800w, ${catarinaSized(photo, 1200)} 1200w`;
export const catarinaPhotoAlt = (photo) =>
  `${photo.title} at Catarina by Sandane Homes, a 5 BHK villa for rent in Sushant Lok 3, Gurgaon`;

// Guides about Catarina on the blog, linked from the villa's page.
export const CATARINA_GUIDES = [
  ['villa-for-rent-in-gurgaon-sectors-complete-guide', 'Private villa across Gurgaon sectors (Sectors 24–67 & Sushant Lok)'],
  ['party-villa-near-golf-course-road-dlf-phase-1-4-5-gurgaon', 'Party villa near Golf Course Road & DLF Phase 1, 4, 5'],
  ['party-villa-golf-course-extension-road-sector-58-to-67-gurgaon', 'Villa near Golf Course Extension Road & SPR (Sectors 58–67)'],
  ['corporate-offsite-team-party-villa-near-cyber-city-udyog-vihar-sector-29-gurgaon', 'Corporate offsite & team villa near Cyber City, Udyog Vihar & Sector 29'],
  ['villa-stay-near-sohna-road-sector-47-48-49-50-nirvana-country-gurgaon', 'Family villa & lift suites near Sohna Road & Nirvana Country (Sector 50)'],
  ['house-party-villa-sushant-lok-sector-55-56-57-south-city-gurgaon', 'House party villa in Sushant Lok, Sector 55, 56, 57 & South City'],
  ['wedding-guest-villa-mehendi-roka-venue-gurgaon-sectors', 'Wedding guest stay, roka & mehendi villa in Gurgaon'],
  ['shoot-location-villa-in-gurgaon-pre-wedding-fashion-brand-content', 'Luxury villa for pre-wedding, fashion & brand shoots in Gurgaon'],
  ['private-villa-vs-5-star-hotel-gurgaon-families-groups-expats', '5-star hotel vs serviced apartment vs 5 BHK villa in Gurgaon'],
  ['private-theatre-movie-night-ipl-screening-villa-gurgaon', 'Private home theatre & match screening villa in Gurgaon'],
  ['birthday-bachelor-party-villa-gurgaon-friends', 'Birthday, bachelor & bachelorette parties'],
  ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
  ['how-to-book-villa-gurugram-guide', 'How to book a villa in Gurugram'],
  ['house-party-villa-gurgaon-checklist', 'Throwing a house party at a rented villa: the checklist'],
  ['mehendi-sangeet-villa-gurgaon-planning-guide', 'Planning a mehendi or sangeet at a villa'],
  ['group-stay-gurgaon-hotel-vs-villa', 'Staying together in Gurgaon: hotel rooms or a villa?'],
  ['party-venue-gurugram-villa-vs-banquet-farmhouse', 'Party venues in Gurugram: villa, banquet hall, farmhouse or restaurant?'],
  ['christmas-party-villa-gurgaon-2026', 'A Christmas party at a villa in Gurgaon (2026)'],
  ['wedding-guests-accommodation-villa-gurgaon', 'Where to put up out-of-town family for a wedding'],
  ['nri-family-visit-gurgaon-villa-stay', 'Home for the holidays: why NRI families rent a villa'],
  ['family-staycation-villa-gurgaon-weekend', 'A family staycation in Gurgaon'],
  ['couple-staycation-gurgaon-private-villa', 'A couple staycation for two'],
  ['corporate-offsite-leadership-day-villa-gurgaon', 'Corporate offsites and leadership days'],
  ['pre-wedding-shoot-roka-content-shoot-villa-gurgaon', 'Pre-wedding shoots, roka and content shoots'],
  ['catarina-by-sandane-homes-5-bhk-villa-sushant-lok-3-gurgaon', 'Catarina by Sandane Homes: the guide and FAQs'],
  ['catarina-whole-villa-or-single-room-which-to-book', 'Whole villa or a single room: which to book?'],
  ['what-is-a-5-bhk-villa-gurugram-guide', 'What a 5 BHK villa in Gurugram is, and who it suits'],
  ['sushant-lok-3-sector-57-gurugram-area-guide', 'Sushant Lok 3 (Sector 57), Gurugram: the area guide'],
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
  'Five ensuite bedrooms',
  'Walk-in closets',
  'Private lift',
  'Rooftop terrace with lawn',
  'Landscaped courtyard',
  'Stilt parking for 6 cars',
  'Servant quarters',
  'Private temple',
  'Modular island kitchen',
  'Home theatre',
  'Pets allowed',
  'Fully furnished with kitchenware',
  'Daily housekeeping and fresh linen',
  '300 Mbps Wi-Fi',
  '100% power backup',
  'Utilities and maintenance included',
];

export const CATARINA_MAX_GUESTS = 20; // confirmed by the owner
export const CATARINA_WHATSAPP = '+91 88262 69690';
export const CATARINA_FORM_ANCHOR = 'catarina-booking'; // id of the booking form section

// Key facts, shown as a table on the villa page (easy for search engines and AI answers to quote)
// and written into the Markdown copy of each Catarina page (generate-seo.js).
export const CATARINA_FACTS = [
  ['Location', 'Sushant Lok 3 (Sector 57), Gurugram, near Golf Course Road'],
  ['Setting', 'Independent villa in a gated community'],
  ['Built-up area', 'About 6,000 sq ft, on a 418 sq yd plot'],
  ['Bedrooms', 'Five ensuite bedrooms with walk-in closets'],
  ['Guests', `Up to ${CATARINA_MAX_GUESTS} guests`],
  ['Lift', 'Private lift to every floor'],
  ['Outdoors', 'Rooftop terrace with lawn and pergola; landscaped courtyard'],
  ['Parking', 'Covered stilt parking for six cars'],
  ['Staff', 'Servant quarters'],
  ['Furnishing', 'Fully furnished, with kitchenware and linen'],
  ['Included', 'Housekeeping, 300 Mbps Wi-Fi, 100% power backup, utilities and maintenance'],
  ['Bookings', 'By the day (parties, functions, shoots), by the night (staycations) or by the month (long stays)'],
  ['Entertainment', 'Home theatre and bar lounge'],
  ['Pets', 'Welcome'],
  ['Billing', 'GST invoice for companies'],
  ['Price', 'Quoted on enquiry for your dates; no published rates'],
  ['Book', `WhatsApp ${CATARINA_WHATSAPP}, or the booking form on this page`],
];

// The short version, for the "At a glance" box near the top of every Catarina topic page.
const GLANCE_KEYS = ['Location', 'Built-up area', 'Bedrooms', 'Guests', 'Bookings', 'Outdoors', 'Parking', 'Pets', 'Price', 'Book'];
export const CATARINA_GLANCE = GLANCE_KEYS.map((k) => CATARINA_FACTS.find(([label]) => label === k));

// The villa itself, as structured data. No geo coordinates, street address, price or rating:
// none of them is confirmed. Typed as a House (for stays) and an EventVenue (for parties, shoots
// and small functions), with the confirmed guest limit and a booking action pointing at the form.
export const catarinaHouseSchema = (baseUrl = 'https://www.sandanehomes.com') => ({
  '@context': 'https://schema.org',
  '@type': ['House', 'EventVenue'],
  '@id': `${baseUrl}${CATARINA_PATH}#villa`,
  name: 'Catarina by Sandane Homes',
  alternateName: ['Catarina', 'Catarina Villa', 'Catarina 5 BHK Villa, Gurugram', 'Catarina Villa, Sushant Lok 3, Gurgaon', 'Catarina by Sandane Homes, Sector 57, Gurugram'],
  description: 'An entire furnished 5 BHK villa of about 6,000 sq ft (on a 418 sq yd plot) to book by the day, the night or the month in a gated community in Sushant Lok 3 (Sector 57), Gurugram, near Golf Course Road. Five ensuite bedrooms with walk-in closets, a private lift, rooftop terrace and lawn, landscaped courtyard, stilt parking for six cars and servant quarters. Home theatre, pets welcome. Book the whole villa (one group, no other guests) or a single ensuite room by the night, week or month (up to 2 adults and 1 child per room; daily housekeeping and parking included, breakfast not included). For staycations, parties, shoots, small ceremonies, offsites and long stays, run by Residences by Sandane Homes.',
  url: `${baseUrl}${CATARINA_PATH}`,
  image: [...CATARINA_SHOOT, ...CATARINA_PHOTOS].map((p) => ({
    '@type': 'ImageObject',
    contentUrl: `${baseUrl}${p.src}`,
    name: `${p.title}, Catarina by Sandane Homes`,
    caption: p.desc,
    creditText: 'Sandane Homes',
    copyrightNotice: 'Sandane Homes',
  })),
  maximumAttendeeCapacity: CATARINA_MAX_GUESTS,
  telephone: '+91-88262-69690',
  potentialAction: {
    '@type': 'ReserveAction',
    name: 'Check availability and get a quote',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${baseUrl}${CATARINA_PATH}#${CATARINA_FORM_ANCHOR}`,
      actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'],
    },
  },
  accommodationCategory: 'Villa',
  numberOfBedrooms: 5,
  floorSize: { '@type': 'QuantitativeValue', value: 6000, unitCode: 'FTK', unitText: 'sq ft' },
  petsAllowed: true,
  amenityFeature: AMENITIES.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
  numberOfBathroomsTotal: 5,
  numberOfRooms: 5,
  // The five ensuite suites, which can also be booked one at a time (since December 2026).
  containsPlace: [1, 2, 3, 4, 5].map((n) => ({
    '@type': 'Suite',
    name: `Ensuite bedroom ${n}, Catarina`,
    description: 'Ensuite bedroom with a walk-in closet. Book it on its own by the night, week or month, with shared use of the living and dining room, island kitchen, bar lounge, home theatre, courtyard and rooftop lawn.',
    numberOfRooms: 1,
    occupancy: { '@type': 'QuantitativeValue', maxValue: 3, unitText: 'up to 2 adults and 1 child' },
    petsAllowed: true,
  })),
  containedInPlace: { '@type': 'Place', name: 'Sushant Lok 3, Sector 57, Gurugram (gated community near Golf Course Road)' },
  address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressRegion: 'Haryana', addressCountry: 'IN' },
});
