// The Sandane Homes hotels: one source for each hotel page's title,
// description, schema, location text, FAQs and links. Plain JS: generate-seo.js imports it.
//
// Facts here come from the hotel pages themselves (rooms, services, reviews) and from the
// owner: five hotels are inside the Ansal Golf Links-1 township in Greater Noida; Pine Tales
// is in the hills (town still to be confirmed).
// Do not add prices, star ratings, distances in minutes or check-in times until confirmed.

export const SITE = 'https://www.sandanehomes.com';
export const HOTELS_HUB_PATH = '/hotels-greater-noida';
export const HOTEL_PHONE = '+91 97117 22273';
export const HOTEL_PHONE_E164 = '+919711722273';
export const HOTEL_WHATSAPP = 'https://wa.me/919711722273';

export const HOTEL_AREA = 'Ansal Golf Links-1';
export const HOTEL_LOCATION_LINE =
  'inside Ansal Golf Links-1, a gated township in Greater Noida, a short drive from Pari Chowk, Knowledge Park and India Expo Mart';

const photos = (slug, captions) =>
  captions.map((caption, i) => ({ src: `/images/hotels/${slug}-${i + 1}.jpg`, caption }));

// Shared by every hotel (from the services grid on each page).
const SHARED_SERVICES = [
  'Complimentary daily breakfast',
  'Free on-site parking',
  'High-speed Wi-Fi',
  'Daily housekeeping',
  '24/7 room service',
  'Electricity included',
  'Work desk in the room',
];

// How to reach a hotel: The Glam has its own phone line; WhatsApp is shared.
export const hotelPhone = (hotel) => hotel.phone || HOTEL_PHONE;
export const hotelContactLine = (hotel) =>
  hotel.phone ? `call ${hotel.phone} or WhatsApp ${HOTEL_PHONE}` : `call or WhatsApp ${HOTEL_PHONE}`;

const sharedFaqs = (name, contact) => [
  {
    question: `Where is ${name}?`,
    answer: `${name} is ${HOTEL_LOCATION_LINE}. Message us on WhatsApp at ${HOTEL_PHONE} and we will send you the map pin.`,
  },
  {
    question: `Is breakfast included at ${name}?`,
    answer: 'Yes. Breakfast is complimentary and served every day of your stay.',
  },
  {
    question: `Is ${name} a good base for India Expo Mart exhibitions?`,
    answer: `Yes. ${name} is a short drive from India Expo Mart and Knowledge Park, so it suits exhibitors, visitors and booth teams. Rooms go fast during the big trade fairs, so book as soon as your dates are fixed.`,
  },
  {
    question: `Is there parking at ${name}?`,
    answer: 'Yes. Parking on site is free for guests.',
  },
  {
    question: `How do I book ${name}?`,
    answer: `Tap Book Now on this page to see live availability and book online, or ${contact}. For group or long-stay bookings, WhatsApp us the dates and the number of rooms.`,
  },
];

export const HOTELS = [
  {
    slug: 'sandane-homes',
    path: '/sandane-homes',
    name: 'Sandane Homes Hotel',
    shortName: 'Sandane Homes Hotel',
    metaTitle: 'Sandane Homes Hotel | Kitchenette Rooms & Suites in Greater Noida',
    metaDescription:
      'Sandane Homes Hotel in Ansal Golf Links-1, Greater Noida: kitchenette rooms, executive suites with workspaces, in-house restaurant, free breakfast and parking. Near Pari Chowk and India Expo Mart.',
    cardLine: 'Our flagship: kitchenette rooms, executive suites and an in-house restaurant.',
    roomsHeading: 'Rooms and Suites at Sandane Homes Hotel',
    intro: [
      `Sandane Homes Hotel is our flagship hotel, ${HOTEL_LOCATION_LINE}. It is built for guests who stay more than a night or two: rooms with their own kitchenette, executive suites with a proper workspace, and an in-house restaurant for the days you don't want to go out.`,
      'Corporate travellers, exhibition visitors and families on a weekend away stay here for the quiet gated setting, the daily breakfast and a team that looks after you around the clock.',
    ],
    rooms: ['Kitchenette rooms with a separate kitchen', 'Classy rooms with a memory-foam mattress', 'Executive suites with a dedicated workspace'],
    extras: ['In-house restaurant', 'Billiards'],
    goodFor: ['Corporate travellers', 'Longer stays', 'Exhibition visitors', 'Weekend breaks'],
    photos: photos('sandane-homes', [
      'Sandane Homes Hotel lit up at night, Ansal Golf Links-1, Greater Noida',
      'Kitchenette room at Sandane Homes Hotel',
      'Work desk in an executive room at Sandane Homes Hotel',
      'Bedroom at Sandane Homes Hotel, Greater Noida',
      'Outdoor seating at Sandane Homes Hotel',
    ]),
    faqs: [
      {
        question: 'Do rooms at Sandane Homes Hotel have a kitchen?',
        answer: 'Yes. Our kitchenette rooms have their own separate kitchen, which makes them a good fit for longer stays.',
      },
      {
        question: 'Is there a restaurant at Sandane Homes Hotel?',
        answer: 'Yes. The hotel has an in-house restaurant, and room service runs 24/7.',
      },
    ],
    guides: [
      ['sandane-homes-hotel-flagship-luxury-boutique-hotel-suites', 'Sandane Homes Hotel: Flagship Luxury Boutique Hotel & Executive Kitchenette Suites in Greater Noida'],
      ['luxury-boutique-hotel-ansal-golf-links-1-greater-noida-sandane-homes', 'Luxury Boutique Hotels Inside Ansal Golf Links-1 Greater Noida'],
      ['safe-hotels-for-solo-female-travelers-greater-noida-sandane-homes', 'Safest Hotels in Greater Noida for Solo Female Travelers 2026'],
      ['hotels-in-greater-noida-with-swiggy-blinkit-delivery-sandane-homes', 'Hotels in Greater Noida Where Swiggy, Zomato & Blinkit Deliver'],
    ],
  },
  {
    slug: 'amara-inn',
    path: '/amara',
    name: 'Amara Inn by Sandane Homes',
    shortName: 'Amara Inn',
    metaTitle: 'Amara Inn Greater Noida | Hotel near India Expo Mart | Sandane Homes',
    metaDescription:
      'Amara Inn by Sandane Homes, Ansal Golf Links-1, Greater Noida: deluxe and executive rooms with balconies, free breakfast and parking, 24/7 room service. Near India Expo Mart and Pari Chowk.',
    cardLine: 'Deluxe and executive rooms with balconies, close to India Expo Mart.',
    roomsHeading: 'Rooms at Amara Inn, Greater Noida',
    intro: [
      `Amara Inn by Sandane Homes is a boutique hotel ${HOTEL_LOCATION_LINE}. Rooms are clean and bright, several open onto a private balcony, and smart TVs come with streaming apps.`,
      'Guests mention three things in their reviews: it feels safe, which matters to solo travellers; the rooms and bathrooms are spotless; and the owner and staff look after you personally. Breakfast is included every day.',
    ],
    rooms: ['Deluxe rooms', 'Deluxe smart rooms with a smart TV', 'Executive rooms with a seating area', 'Rooms with a private balcony'],
    extras: ['Billiards', 'Corridors with hand-painted blue murals'],
    goodFor: ['Exhibition visitors', 'Corporate travellers', 'Solo travellers'],
    photos: photos('amara-inn', [
      'Amara Inn by Sandane Homes at night, Greater Noida',
      'Corridor with blue murals at Amara Inn',
      'Deluxe smart room with TV at Amara Inn',
      'Bedroom at Amara Inn, Greater Noida',
      'Executive room at Amara Inn',
    ]),
    faqs: [
      {
        question: 'Do rooms at Amara Inn have a balcony?',
        answer: 'Several rooms open onto a private balcony. Ask for one when you book and we will confirm what is free on your dates.',
      },
      {
        question: 'Is Amara Inn safe for solo travellers?',
        answer: 'Guests who travel alone tell us it feels safe. The hotel is inside the Ansal Golf Links-1 gated township, and the team is on hand 24/7.',
      },
    ],
    guides: [
      ['amara-inn-hotel-near-india-expo-mart-greater-noida', 'Amara Inn Hotel Near India Expo Mart Greater Noida'],
      ['amara-inn-by-sandane-homes-corporate-extended-stay-hotel-greater-noida', 'Amara Inn by Sandane Homes: Corporate Extended Stay Hotel in Greater Noida'],
      ['amara-inn-by-sandane-homes-corporate-hotel-visiting-engineers-noida', 'Amara Inn by Sandane Homes: Top Corporate Hotel for Visiting Engineers & Technical Assignees'],
      ['amara-inn-hotel-near-yamuna-expressway-industrial-hub', 'Amara Inn Hotel Near Yamuna Expressway Industrial Hub Greater Noida'],
    ],
  },
  {
    slug: 'amaaltash',
    path: '/amaaltash',
    name: 'Amaaltash by Sandane Homes',
    shortName: 'Amaaltash',
    metaTitle: 'Amaaltash Greater Noida | Hotel Rooms with Kitchenette | Sandane Homes',
    metaDescription:
      'Amaaltash by Sandane Homes, Ansal Golf Links-1, Greater Noida: quiet rooms, modern bathrooms and a shared guest kitchenette. Free breakfast, parking and Wi-Fi, near India Expo Mart.',
    cardLine: 'Quiet rooms and a shared guest kitchenette, made for longer stays.',
    roomsHeading: 'Rooms at Amaaltash, Greater Noida',
    intro: [
      `Amaaltash by Sandane Homes is a calm boutique hotel ${HOTEL_LOCATION_LINE}. Bedrooms are spacious with soft bedding, bathrooms are modern, and guests share a kitchenette for a quick meal or the morning coffee.`,
      'It suits executives on longer assignments and families who want a quiet, home-like stay, with breakfast, housekeeping and Wi-Fi taken care of.',
    ],
    rooms: ['Spacious bedrooms', 'Modern bathrooms', 'Shared guest kitchenette'],
    extras: ['Billiards'],
    goodFor: ['Longer stays', 'Corporate travellers', 'Families'],
    photos: photos('amaaltash', [
      'Amaaltash by Sandane Homes, Ansal Golf Links-1, Greater Noida',
      'Shared guest kitchenette at Amaaltash',
      'Bedroom with tufted headboard at Amaaltash',
      'Modern bathroom at Amaaltash',
      'Room corner with armchair at Amaaltash',
    ]),
    faqs: [
      {
        question: 'Is there a kitchen at Amaaltash?',
        answer: 'Yes. Guests share a kitchenette, handy for a quick meal, tea or coffee. Breakfast is also included every day.',
      },
      {
        question: 'Is Amaaltash good for a long stay?',
        answer: 'Yes. The kitchenette, daily housekeeping and quiet gated setting make it a good fit for stays of a week or more. WhatsApp us your dates for a long-stay quote.',
      },
    ],
    guides: [
      ['amaaltash-sandane-homes-boutique-hotel-ansal-golf-links-greater-noida', 'Amaaltash by Sandane Homes Boutique Hotel Ansal Golf Links-1 Greater Noida'],
      ['amaaltash-by-sandane-homes-executive-kitchenette-suites-ansal-golf-links', 'Amaaltash by Sandane Homes: Executive Kitchenette Suites for Extended Stays in Ansal Golf Links-1'],
      ['amaaltash-hotel-near-india-expo-mart-greater-noida', 'Amaaltash Hotel Near India Expo Mart Greater Noida'],
      ['amaaltash-hotel-near-surajpur-industrial-area-greater-noida', 'Amaaltash Hotel Near Surajpur Industrial Area Greater Noida'],
    ],
  },
  {
    slug: 'the-glam',
    path: '/glam',
    name: 'The Glam by Sandane Homes',
    shortName: 'The Glam',
    phone: '+91 96547 07779',
    metaTitle: 'The Glam Greater Noida | Boutique Hotel in Ansal Golf Links | Sandane Homes',
    metaDescription:
      'The Glam by Sandane Homes, Ansal Golf Links-1, Greater Noida: stylish deluxe rooms and suites with sitting areas and smart TVs. Free breakfast and parking, near Pari Chowk and India Expo Mart.',
    cardLine: 'Stylish deluxe rooms and suites with sitting areas and smart TVs.',
    roomsHeading: 'Rooms and Suites at The Glam, Greater Noida',
    intro: [
      `The Glam by Sandane Homes is our most stylish hotel, ${HOTEL_LOCATION_LINE}. Deluxe rooms and suites have a sitting area, a work desk and smart TVs loaded with streaming apps.`,
      'Couples come for a weekend away, and business travellers stay for the comfortable rooms, daily breakfast and round-the-clock service.',
    ],
    rooms: ['Classy rooms', 'Deluxe rooms with smart TVs', 'Deluxe suites with a sitting area'],
    extras: ['Billiards'],
    goodFor: ['Couples', 'Business travellers', 'Weekend breaks'],
    photos: photos('the-glam', [
      'The Glam by Sandane Homes at dusk, Greater Noida',
      'Sitting area with armchairs at The Glam',
      'Bedroom with welcome tray at The Glam',
      'Bathroom vanity at The Glam',
      'Deluxe room with TV at The Glam, Greater Noida',
    ]),
    faqs: [
      {
        question: 'Does The Glam have suites?',
        answer: 'Yes. Along with classy and deluxe rooms, The Glam has deluxe suites with a separate sitting area.',
      },
      {
        question: 'Is The Glam good for a couple’s weekend?',
        answer: 'Yes. It is a quiet, stylish stay inside a gated township, with breakfast included and room service around the clock.',
      },
    ],
    guides: [
      ['the-glam-sandane-homes-boutique-hotel-ansal-golf-links-greater-noida', 'The Glam by Sandane Homes Boutique Hotel Ansal Golf Links-1 Greater Noida'],
      ['the-glam-boutique-hotel-near-pari-chowk-greater-noida', 'The Glam Boutique Hotel Near Pari Chowk Greater Noida'],
      ['the-glam-luxury-hotel-near-india-expo-mart-greater-noida', 'The Glam Luxury Hotel Near India Expo Mart Greater Noida'],
      ['the-glam-luxury-stay-near-noida-international-airport-corridor', 'The Glam Luxury Stay Near Noida International Airport (Jewar Airport Corridor)'],
    ],
  },
  {
    slug: 'coco-house',
    path: '/coco-house',
    name: 'CoCo House',
    shortName: 'CoCo House',
    metaTitle: 'CoCo House Greater Noida | Boutique Hotel near Knowledge Park',
    metaDescription:
      'CoCo House, a Sandane Homes boutique hotel in Ansal Golf Links-1, Greater Noida: smart studios with work desks, an executive lounge, free breakfast and parking. Near Knowledge Park and India Expo Mart.',
    cardLine: 'Smart studios with work desks and a bright executive lounge.',
    roomsHeading: 'Rooms and Spaces at CoCo House, Greater Noida',
    intro: [
      `CoCo House is a bright, modern boutique hotel ${HOTEL_LOCATION_LINE}. Smart studios come with a writing desk, an armchair and a streaming TV, and the colourful reception and executive lounge give you somewhere to meet or unwind outside your room.`,
      'Exhibition teams, visitors to the Knowledge Park universities and families all stay here. Breakfast, parking and Wi-Fi are included.',
    ],
    rooms: ['Premium rooms', 'Smart studios with a work desk and streaming TV'],
    extras: ['Executive lounge', 'Reception with custom murals'],
    goodFor: ['Exhibition teams', 'University visitors', 'Families'],
    photos: photos('coco-house', [
      'CoCo House by Sandane Homes, Ansal Golf Links-1, Greater Noida',
      'Reception with murals at CoCo House',
      'Smart studio with work desk at CoCo House',
      'Executive lounge at CoCo House',
      'Guest corridor at CoCo House, Greater Noida',
    ]),
    faqs: [
      {
        question: 'Is CoCo House good for visiting Knowledge Park universities?',
        answer: 'Yes. CoCo House is a short drive from Knowledge Park, so it suits parents, students and faculty visiting the universities there.',
      },
      {
        question: 'Can CoCo House host an exhibition team?',
        answer: 'Yes. WhatsApp us your dates and the number of rooms and we will hold rooms for the whole team, across our Ansal Golf Links-1 hotels if needed.',
      },
    ],
    guides: [
      ['coco-house-boutique-hotel-near-india-expo-mart-greater-noida', 'CoCo House Boutique Hotel Near India Expo Mart Greater Noida'],
      ['coco-house-corporate-hotel-stay-knowledge-park-greater-noida', 'CoCo House: Corporate Hotel Accommodation Near Knowledge Park Greater Noida'],
      ['coco-house-exhibitor-accommodation-india-expo-mart-greater-noida', 'CoCo House: Stylish, Stress-Free Stays for India Expo Mart Exhibitors & Trade Fair Attendees'],
      ['coco-house-hotel-near-pari-chowk-greater-noida', 'CoCo House Hotel Near Pari Chowk Greater Noida'],
    ],
  },
  {
    // Pine Tales is in the hills, NOT in Greater Noida (owner, Dec 2026). Its exact town is
    // still to be confirmed, so nothing here names a place. Add `locality` when known.
    slug: 'pine-tales',
    path: '/pine-tales',
    name: 'Pine Tales by Sandane Homes',
    shortName: 'Pine Tales',
    elsewhere: true,
    metaTitle: 'Pine Tales by Sandane Homes | Cozy Hill Stay with Mountain Views',
    metaDescription:
      'Pine Tales by Sandane Homes: a cozy boutique stay in the hills with views of snow-capped peaks, warm bedrooms, a terrace and a freshly made breakfast every morning.',
    cardLine: 'A cozy stay in the hills, with mountain views and a hearty breakfast.',
    roomsHeading: 'Rooms at Pine Tales',
    intro: [
      'Pine Tales by Sandane Homes is a cozy boutique stay in the hills. On a clear morning the view runs across the valley to snow-capped peaks, and the terrace is the place to watch the light change in the evening.',
      'Bedrooms are warm and comfortable, beds have memory-foam mattresses, and every day starts with a freshly made breakfast. It suits guests who want a quiet, homely break away from the city.',
    ],
    rooms: ['Cozy bedrooms', 'Classy rooms with a memory-foam mattress'],
    extras: ['Terrace', 'Mountain views'],
    goodFor: ['Mountain getaways', 'Families', 'Couples'],
    photos: photos('pine-tales', [
      'Pine Tales by Sandane Homes lit up at dusk on the hillside',
      'Freshly made breakfast at Pine Tales',
      'Bedroom at Pine Tales',
      'Snow-capped mountain view from Pine Tales',
    ]),
    faqs: [
      {
        question: 'Where is Pine Tales?',
        answer: `Pine Tales is in the hills, with views across the valley to snow-capped peaks. WhatsApp us at ${HOTEL_PHONE} and we will send you the exact location and directions.`,
      },
      {
        question: 'Is breakfast included at Pine Tales?',
        answer: 'Yes. A freshly made breakfast is served every morning.',
      },
      {
        question: 'Does Pine Tales have a terrace?',
        answer: 'Yes. Guests can relax on the terrace and take in the mountain views, especially in the evening.',
      },
      {
        question: 'How do I book Pine Tales?',
        answer: `Tap Book Now on this page to book online, or call or WhatsApp us at ${HOTEL_PHONE} with your dates and the number of guests.`,
      },
    ],
    guides: [],
  },
];

// The hotels inside Ansal Golf Links-1, Greater Noida (all except Pine Tales).
export const GREATER_NOIDA_HOTELS = HOTELS.filter((h) => !h.elsewhere);

export const hotelBySlug = (slug) => HOTELS.find((h) => h.slug === slug);

export const hotelServices = (hotel) => [...SHARED_SERVICES, ...hotel.extras];

export const hotelFaqs = (hotel) => {
  if (hotel.elsewhere) return hotel.faqs;
  const [where, ...rest] = sharedFaqs(hotel.shortName, hotelContactLine(hotel));
  return [where, ...hotel.faqs, ...rest];
};

export const hotelOgImage = (hotel) => `${SITE}/images/hotels/${hotel.slug}-og.jpg`;

const hotelAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'Ansal Golf Links-1',
  addressLocality: 'Greater Noida',
  addressRegion: 'Uttar Pradesh',
  addressCountry: 'IN',
};

export const hotelSchemas = (hotel) => {
  const url = `${SITE}${hotel.path}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      '@id': `${url}#hotel`,
      name: hotel.name,
      url,
      description: hotel.metaDescription,
      telephone: hotelPhone(hotel).replace(/\s/g, ''),
      image: hotel.photos.map((p) => `${SITE}${p.src}`),
      ...(hotel.elsewhere ? {} : {
        address: hotelAddress,
        containedInPlace: { '@type': 'Place', name: 'Ansal Golf Links-1, Greater Noida' },
      }),
      amenityFeature: hotelServices(hotel).map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
      parentOrganization: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Sandane Homes' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: hotelFaqs(hotel).map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        ...(hotel.elsewhere ? [] : [{ '@type': 'ListItem', position: 2, name: 'Hotels in Greater Noida', item: `${SITE}${HOTELS_HUB_PATH}` }]),
        { '@type': 'ListItem', position: hotel.elsewhere ? 2 : 3, name: hotel.name, item: url },
      ],
    },
  ];
};

export const HOTELS_HUB = {
  metaTitle: 'Hotels in Greater Noida | 5 Boutique Hotels in Ansal Golf Links | Sandane Homes',
  metaDescription:
    'Five Sandane Homes boutique hotels inside Ansal Golf Links-1, Greater Noida, near Pari Chowk, Knowledge Park and India Expo Mart. Free breakfast and parking. Compare and book.',
  faqs: [
    {
      question: 'Where are the Sandane Homes hotels in Greater Noida?',
      answer: `All five are ${HOTEL_LOCATION_LINE}.`,
    },
    {
      question: 'Which Sandane Homes hotel is best for India Expo Mart?',
      answer: 'All five are a short drive from India Expo Mart. Amara Inn and CoCo House are popular with exhibition visitors and teams; for a bigger team we can split rooms across our hotels.',
    },
    {
      question: 'Which Sandane Homes hotel has rooms with a kitchen?',
      answer: 'Sandane Homes Hotel has kitchenette rooms with their own kitchen, and Amaaltash has a shared guest kitchenette.',
    },
    {
      question: 'Is breakfast included at Sandane Homes hotels?',
      answer: 'Yes. Breakfast is complimentary at all of our hotels, and parking and Wi-Fi are free.',
    },
    {
      question: 'Can I book several rooms for a group?',
      answer: `Yes. WhatsApp ${HOTEL_PHONE} with your dates and the number of rooms, and we will hold rooms across our Ansal Golf Links-1 hotels.`,
    },
  ],
};

export const hotelsHubSchemas = () => {
  const url = `${SITE}${HOTELS_HUB_PATH}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Sandane Homes hotels in Greater Noida',
      itemListElement: GREATER_NOIDA_HOTELS.map((h, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${h.path}`, name: h.name })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOTELS_HUB.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Hotels in Greater Noida', item: url },
      ],
    },
  ];
};
