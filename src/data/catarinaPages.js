// Catarina keyword pages: one page per search intent (parties, staycations, events & shoots),
// rendered by src/components/pages/CatarinaTopicPage.jsx and given SEO, structured data and
// sitemap entries by generate-seo.js. Plain data only (generate-seo imports it with plain Node).
//
// Confirmed by the owner (4 Dec 2026): Catarina can be booked by the night as well as by the
// month; parties are allowed; photo and pre-wedding shoots, roka / mehendi / small weddings and
// corporate offsites are allowed; there is a home theatre; pets are allowed. Not confirmed, so
// never stated: guest limits, party timings, prices, a pool or jacuzzi, catering, decorators.
// Catarina is in a gated community: pages say house rules on music, timings and parking are
// shared at booking.

export const catarinaPages = [
  {
    slug: 'party-villa-gurgaon',
    path: '/catarina/party-villa-gurgaon',
    metaTitle: 'Party Villa in Gurgaon | Catarina by Sandane Homes',
    metaDescription: 'Book Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon, for birthdays, anniversaries, kitty parties, Christmas and New Year\'s Eve. Rooftop lawn, bar lounge, home theatre.',
    breadcrumb: 'Party villa',
    guides: [
      ['birthday-bachelor-party-villa-gurgaon-friends', 'Planning a birthday, bachelor or bachelorette party'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Party Villa', sub: 'in Gurgaon' },
    stat: { number: '6,000', label: 'sq ft private villa' },
    heroPhoto: 'rooftop-lawn',
    whatsapp: 'Hi, I would like to book Catarina (Sushant Lok 3, Gurgaon) for a party. Date: ... Number of guests: ... Occasion: ...',
    intro: {
      eyebrow: 'Parties & celebrations',
      title: 'A Private Party Place <br /> in Gurgaon',
      paragraphs: [
        'Looking for a private party place in Gurgaon? Catarina by Sandane Homes is a newly built 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, and the whole house is yours: a rooftop terrace with a lawn and pergola, a bar lounge, a formal living and dining room, a home theatre and a landscaped courtyard. No other guests, no shared spaces.',
        'Birthdays, anniversaries, kitty parties, house parties, bachelor and bachelorette nights, surprise parties, Christmas and New Year\'s Eve: tell us the date, the number of guests and the occasion, and we will confirm availability, timings and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
        'Book it just for the day if everyone is going home, or make a night of it: with five ensuite bedrooms, you and your guests can stay over.',
      ],
    },
    occasions: [
      ['FaBirthdayCake', 'Birthday parties', 'A villa for birthday parties, from milestone birthdays to a child\'s party on the lawn.'],
      ['FaHeart', 'Anniversaries', 'An anniversary dinner at the eight-seat dining table, or drinks on the rooftop.'],
      ['FaGlassCheers', 'Kitty & house parties', 'A kitty party or house party venue with a bar lounge and a formal living room.'],
      ['FaCocktail', 'Bachelor & bachelorette', 'A private villa for a bachelor or bachelorette night, with rooms to stay over.'],
      ['FaGift', 'Surprise parties', 'A surprise party place in Gurgaon where the whole house is set up before they arrive.'],
      ['FaTree', 'Christmas & New Year\'s Eve', 'A Christmas party venue and New Year party villa for December 2026.'],
      ['FaFilm', 'Movie nights', 'A home theatre for a movie night with friends or family.'],
      ['FaBed', 'Stay the night', 'Five ensuite bedrooms, so the celebration can carry on into a staycation.'],
    ],
    photos: ['rooftop-lawn', 'bar-lounge', 'living-room', 'dining', 'courtyard', 'staircase'],
    highlights: [
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola, and a landscaped courtyard'],
      ['FaCocktail', 'A private bar lounge with stools and display shelves'],
      ['FaFilm', 'A home theatre for movie nights'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaPaw', 'Pets welcome'],
      ['FaBolt', '100% power backup and 300 Mbps Wi-Fi'],
    ],
    faqs: [
      { question: 'Can we have a party at Catarina?', answer: 'Yes. Birthdays, anniversaries, kitty parties, house parties and other celebrations are allowed at Catarina. Tell us the date, the number of guests and the occasion, and we will confirm.' },
      { question: 'How many guests can come?', answer: 'Tell us your guest count when you enquire and we will confirm what works for the villa and the gated community\'s house rules on music, timings and parking.' },
      { question: 'Can we book Catarina just for the day?', answer: 'Yes. Day bookings with no overnight stay are available for birthdays, kitty parties, get-togethers and small functions. Tell us the date and the hours you need.' },
      { question: 'Can we stay overnight after the party?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'Is Catarina available for Christmas and New Year\'s Eve 2026?', answer: 'Message us on WhatsApp at +91 88262 69690 with your date to check availability for Christmas and New Year\'s Eve.' },
      { question: 'Is there parking for guests?', answer: 'Yes. The villa has covered stilt parking for six cars.' },
      { question: 'How much does it cost to book Catarina for a party?', answer: 'We do not publish prices. The rate depends on the date, the number of guests and the occasion. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'staycation-gurgaon',
    path: '/catarina/staycation-gurgaon',
    metaTitle: 'Luxury Staycation Villa in Gurgaon | Catarina by Sandane Homes',
    metaDescription: 'A staycation or weekend getaway near Delhi: book Catarina, a private 5 BHK luxury villa in Sushant Lok 3, Gurgaon, by the night. Home theatre, rooftop lawn, pets welcome.',
    breadcrumb: 'Staycation',
    guides: [
      ['family-staycation-villa-gurgaon-weekend', 'A family staycation in Gurgaon'],
      ['couple-staycation-gurgaon-private-villa', 'A couple staycation: a whole villa for two'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Staycation Villa', sub: 'in Gurgaon' },
    stat: { number: '5', label: 'ensuite bedrooms' },
    heroPhoto: 'living-room',
    whatsapp: 'Hi, I would like to book Catarina (Sushant Lok 3, Gurgaon) for a staycation. Dates: ... Number of guests: ...',
    intro: {
      eyebrow: 'Staycations & getaways',
      title: 'A Luxury Staycation <br /> in Gurgaon',
      paragraphs: [
        'A weekend getaway without the long drive: Catarina by Sandane Homes is a private 5 BHK luxury villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, that you can book by the night. The whole house is yours, with five ensuite bedrooms, a home theatre, a bar lounge, a rooftop terrace with a lawn and a landscaped courtyard.',
        'It works for a family staycation, a couple who want a whole villa to themselves, or a group of friends staying together. Pets are welcome, so the dog can come too. The house is furnished and kept by our team, with housekeeping, 300 Mbps Wi-Fi and full power backup.',
        'Tell us your dates and how many of you are coming, and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaHome', 'Family staycations', 'A villa for a family stay in Gurgaon, with a room for everyone.'],
      ['FaSun', 'Weekend getaways', 'A weekend getaway near Delhi, from one night to a few.'],
      ['FaHeart', 'Couple staycations', 'A whole villa to yourselves, with a rooftop for sunset.'],
      ['FaUsers', 'Friends & group stays', 'A villa for friends: five ensuite bedrooms and space to be together.'],
      ['FaPaw', 'Pet-friendly stays', 'A pet-friendly villa in Gurgaon: bring the dog.'],
      ['FaFilm', 'Movie nights', 'A home theatre for a night in.'],
      ['FaLaptop', 'Workcations', 'Fast Wi-Fi and full power backup if you need to log in.'],
      ['FaMoon', 'One-night stays', 'Book Catarina for a single night, or stay longer.'],
    ],
    photos: ['living-room', 'bedroom-suite', 'rooftop-lawn', 'dining', 'bar-lounge', 'courtyard'],
    highlights: [
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaFilm', 'A home theatre'],
      ['FaLeaf', 'Rooftop terrace with a lawn, and a landscaped courtyard'],
      ['FaPaw', 'Pets welcome'],
      ['FaUtensils', 'A modular island kitchen and an eight-seat dining room'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaWifi', 'Housekeeping and 300 Mbps Wi-Fi'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'Can I book Catarina for just one night?', answer: 'Yes. Catarina can be booked by the night for staycations and weekend getaways, or by the month for longer stays.' },
      { question: 'Is the whole villa ours?', answer: 'Yes. The whole villa goes to one family or group; it is never shared with other guests.' },
      { question: 'Are pets allowed?', answer: 'Yes. Catarina is pet-friendly.' },
      { question: 'Is Catarina good for a group of friends?', answer: 'Yes. It has five ensuite bedrooms, a home theatre, a bar lounge and a rooftop terrace with a lawn.' },
      { question: 'How much is a night at Catarina?', answer: 'We do not publish prices. The rate depends on the dates and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'events-gurgaon',
    path: '/catarina/events-gurgaon',
    metaTitle: 'Villa for Shoots, Roka & Offsites in Gurgaon | Catarina',
    metaDescription: 'Catarina, a 6,000 sq ft villa in Sushant Lok 3, Gurgaon, for pre-wedding and photo shoots, roka, mehendi and small weddings, and corporate offsites. Tell us your date.',
    breadcrumb: 'Events & shoots',
    guides: [
      ['pre-wedding-shoot-roka-content-shoot-villa-gurgaon', 'Pre-wedding shoots, roka and content shoots'],
      ['corporate-offsite-leadership-day-villa-gurgaon', 'Running a corporate offsite or leadership day'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Events & Shoots', sub: 'in Gurgaon' },
    stat: { number: '6,000', label: 'sq ft to work with' },
    heroPhoto: 'staircase',
    whatsapp: 'Hi, I would like to book Catarina (Sushant Lok 3, Gurgaon) for an event or shoot. Type: ... Date: ... Number of people: ...',
    intro: {
      eyebrow: 'Events, ceremonies & shoots',
      title: 'A Villa for Shoots, <br /> Ceremonies & Offsites',
      paragraphs: [
        'Catarina by Sandane Homes is a newly built 6,000 sq ft villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. Its marble lobby, double-height curved staircase with a cascading chandelier, backlit feature walls, bar lounge, rooftop terrace and courtyard make it a photoshoot location with a different backdrop in every room.',
        'We host pre-wedding and photo shoots, small family ceremonies such as a roka, mehendi or small wedding, and corporate offsites and team days. There is a private temple for ceremonies, a formal living and dining room for gatherings, 300 Mbps Wi-Fi and full power backup for work, and five ensuite bedrooms if the team or family is staying over.',
        'Tell us what you are planning, the date and the number of people, and we will confirm availability, timings and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaCamera', 'Pre-wedding shoots', 'A pre-wedding shoot location in Gurgaon with indoor and rooftop backdrops.'],
      ['FaCamera', 'Photo & video shoots', 'A villa for fashion, product and lifestyle shoots.'],
      ['FaRing', 'Roka & small weddings', 'A private venue for a roka or a small family wedding.'],
      ['FaPrayingHands', 'Mehendi & ceremonies', 'A mehendi venue with a lawn, a courtyard and a private temple.'],
      ['FaBriefcase', 'Corporate offsites', 'A corporate offsite venue in Gurgaon with Wi-Fi and power backup.'],
      ['FaUsers', 'Team outings', 'A team outing villa for a day together, or a night.'],
    ],
    photos: ['staircase', 'living-foyer', 'rooftop-lawn', 'courtyard', 'prayer-room', 'bar-lounge'],
    highlights: [
      ['FaCamera', 'Marble lobby, curved staircase and chandelier, backlit feature walls'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola, and a landscaped courtyard'],
      ['FaPrayingHands', 'A private temple'],
      ['FaUtensils', 'Formal living and dining rooms, and an island kitchen'],
      ['FaWifi', '300 Mbps Wi-Fi and 100% power backup'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaFilm', 'A home theatre'],
    ],
    faqs: [
      { question: 'Can we do a pre-wedding or photo shoot at Catarina?', answer: 'Yes. Photo, video and pre-wedding shoots are allowed. Tell us the date, the crew size and the rooms you would like to use.' },
      { question: 'Can we hold a roka, mehendi or small wedding at Catarina?', answer: 'Yes. Small family ceremonies are welcome. Tell us the date and the number of guests and we will confirm.' },
      { question: 'Can we book Catarina just for the day?', answer: 'Yes. Shoots, small functions and offsites can be booked for the day, with no overnight stay, or with a night added.' },
      { question: 'Is Catarina available for corporate offsites?', answer: 'Yes. Teams can book it for an offsite or team day, with 300 Mbps Wi-Fi, full power backup and five ensuite bedrooms if people are staying over. Companies receive a GST invoice.' },
      { question: 'How many people can attend?', answer: 'Tell us your numbers when you enquire and we will confirm what works for the villa and the gated community\'s house rules.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the length of the booking and the number of people. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
];

export const getCatarinaPage = (slug) => catarinaPages.find((p) => p.slug === slug) || null;
