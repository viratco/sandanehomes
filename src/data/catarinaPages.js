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
    metaTitle: 'Party Villa in Gurgaon for 20 | Rooftop, Theatre, BYOB',
    metaDescription: 'Villas in Gurgaon for a party: Catarina is a private 5 BHK in Sushant Lok 3 with a rooftop lawn, bar lounge and home theatre. Up to 20 guests, BYOB, no corkage.',
    breadcrumb: 'Party villa',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Party',
    guides: [
      ['birthday-bachelor-party-villa-gurgaon-friends', 'Planning a birthday, bachelor or bachelorette party'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Party Villa', sub: 'in Gurgaon' },
    stat: { number: '6,000', label: 'sq ft private villa' },
    heroPhoto: 'rooftop-lawn',
    intro: {
      eyebrow: 'Parties & celebrations',
      title: 'A Private Party Place <br /> in Gurgaon',
      paragraphs: [
        'Looking for a private party place or a villa for a party in Gurgaon (Gurugram)? Catarina by Sandane Homes is a 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, and the whole house is yours: a rooftop terrace with a lawn and pergola, a bar lounge, a formal living and dining room, a home theatre and a landscaped courtyard. No other guests, no shared spaces.',
        'Birthdays, anniversaries, kitty parties, house parties, bachelor and bachelorette nights, surprise parties, Christmas and New Year\'s Eve: tell us the date, the number of guests and the occasion, and we will confirm availability, timings and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
        'Book it just for the day if everyone is going home, or make a night of it: with five ensuite bedrooms, you and your guests can stay over.',
      ],
    },
    occasions: [
      ['FaBirthdayCake', 'Birthday parties', 'A villa for birthday parties, from milestone birthdays to a child\'s party on the lawn.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaHeart', 'Anniversaries', 'An anniversary dinner at the eight-seat dining table, or drinks on the rooftop.', '/catarina/anniversary-party-venue-gurgaon'],
      ['FaGlassCheers', 'Kitty & house parties', 'A kitty party or house party venue with a bar lounge and a formal living room.', '/catarina/kitty-party-venue-gurgaon'],
      ['FaCocktail', 'Bachelor & bachelorette', 'A private villa for a bachelor or bachelorette night, with rooms to stay over.', '/catarina/bachelor-bachelorette-party-villa-gurgaon'],
      ['FaGift', 'Surprise parties', 'A surprise party place in Gurgaon where the whole house is set up before they arrive.'],
      ['FaTree', 'Christmas 2026', 'A Christmas party venue for family, friends or the office.', '/catarina/christmas-party-villa-gurgaon'],
      ['FaGlassCheers', 'New Year\'s Eve', 'A New Year party villa for Thursday 31 December 2026.', '/catarina/new-year-party-villa-gurgaon'],
      ['FaUsers', 'Family get-togethers', 'Reunions, homecomings and Sunday lunches.', '/catarina/family-get-together-venue-gurgaon'],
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
      { question: 'Which villas in Gurgaon can we book for a party?', answer: 'Catarina is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, that you can book by the day or night for a party of up to 20, with a rooftop lawn, bar lounge and home theatre. You bring your own drinks with no corkage.' },
      { question: 'Is there a party villa near me in Gurgaon?', answer: 'If you are in central or south Gurgaon, Catarina is in Sushant Lok 3, close to Golf Course Road, so most guests are a short drive away and can stay over in one of five ensuite rooms.' },
      { question: 'Can we have a party at Catarina?', answer: 'Yes. Birthdays, anniversaries, kitty parties, house parties and other celebrations are allowed at Catarina. Tell us the date, the number of guests and the occasion, and we will confirm.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests. Tell us your guest count when you enquire and we will share the gated community\'s house rules on music, timings and parking.' },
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
    metaTitle: 'Staycation in Gurgaon | Private Villa, Rooftop & Theatre',
    metaDescription: 'A staycation near Delhi without the drive: a private 5 BHK villa in Sushant Lok 3, Gurgaon, by the night. Rooftop lawn, home theatre, five ensuite rooms, pets welcome.',
    breadcrumb: 'Staycation',
    formPlan: 'staycation',
    formHeading: 'Check Availability for Your Staycation',
    guides: [
      ['staycation-gurgaon-with-activities-weekend-ideas', 'Things to do on a staycation'],
      ['family-staycation-villa-gurgaon-weekend', 'A family staycation in Gurgaon'],
      ['couple-staycation-gurgaon-private-villa', 'A couple staycation: a whole villa for two'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Staycation Villa', sub: 'in Gurgaon' },
    stat: { number: '5', label: 'ensuite bedrooms' },
    heroPhoto: 'living-room',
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
      ['FaSun', 'Holi long weekend 2027', 'Nine days for three days of leave, 20 to 28 March.', '/catarina/holi-long-weekend-staycation-gurgaon'],
      ['FaHome', 'Family staycations', 'A villa for a family stay in Gurgaon, with a room for everyone.'],
      ['FaSun', 'Weekend getaways', 'A weekend getaway near Delhi, from one night to a few.'],
      ['FaTree', 'Christmas & New Year', 'Two long weekends this December: book the villa or one room.', '/catarina/christmas-new-year-staycation-gurgaon'],
      ['FaHeart', 'Couple staycations', 'A whole villa to yourselves, with a rooftop for sunset.'],
      ['FaUsers', 'Friends & group stays', 'A villa for friends: five ensuite bedrooms and space to be together.'],
      ['FaPaw', 'Pet-friendly stays', 'A pet-friendly villa in Gurgaon: bring the dog.', '/catarina/pet-friendly-villa-gurgaon'],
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
      { question: 'What can you do on a staycation in Gurgaon?', answer: 'At Catarina: watch a film in the home theatre, cook together in the island kitchen, relax on the rooftop lawn or in the courtyard, and have a bonfire on a winter evening. Nearby, Galleria Market, Cyber Hub, Leisure Valley Park and the Aravalli trails make easy outings. See our guide to a staycation in Gurgaon with activities.' },
      { question: 'Where can I go for a staycation in Gurgaon?', answer: 'Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road: book the whole villa for family or friends, up to 20 guests, or a single ensuite room, by the night.' },
      { question: 'Is there a staycation near Gurgaon without a long drive?', answer: 'Yes. Catarina is in the city, in Sushant Lok 3 (Sector 57) near Golf Course Road, so there is no highway drive. Book the whole villa, or a single ensuite room by the night.' },
      {question: "Is Catarina good for a staycation in Gurgaon for family?", answer: "Yes. Book the whole villa for the family: five ensuite bedrooms, a private lift, a home theatre, a kitchen and a rooftop lawn, and pets are welcome."},
      {question: "Does Catarina have a pool?", answer: "No. Catarina has no pool. It has a rooftop lawn, a courtyard, a home theatre and a bar lounge."},
      { question: 'Can I book just one room?', answer: 'Yes. Catarina\'s five ensuite suites can also be booked one at a time, by the night, the week or the month, for up to two adults and a child per room. See the rooms page or WhatsApp +91 88262 69690 with your dates.' },
      { question: 'Can I book Catarina for just one night?', answer: 'Yes. Catarina can be booked by the night for staycations and weekend getaways, or by the month for longer stays.' },
      { question: 'Is the whole villa ours?', answer: 'Yes, if you book the whole villa: then nobody else stays there. Single ensuite rooms are also booked separately on some dates, so ask for a whole-villa booking.' },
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
    formPlan: 'shoot',
    formHeading: 'Check Availability for Your Event',
    guides: [
      ['pre-wedding-shoot-roka-content-shoot-villa-gurgaon', 'Pre-wedding shoots, roka and content shoots'],
      ['corporate-offsite-leadership-day-villa-gurgaon', 'Running a corporate offsite or leadership day'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Events & Shoots', sub: 'in Gurgaon' },
    stat: { number: '6,000', label: 'sq ft to work with' },
    heroPhoto: 'staircase',
    intro: {
      eyebrow: 'Events, ceremonies & shoots',
      title: 'A Villa for Shoots, <br /> Ceremonies & Offsites',
      paragraphs: [
        'Catarina by Sandane Homes is a 6,000 sq ft villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. Its marble lobby, double-height curved staircase with a cascading chandelier, backlit feature walls, bar lounge, rooftop terrace and courtyard make it a photoshoot location with a different backdrop in every room.',
        'We host pre-wedding and photo shoots, small family ceremonies such as a roka, mehendi or small wedding, and corporate offsites and team days. There is a private temple for ceremonies, a formal living and dining room for gatherings, 300 Mbps Wi-Fi and full power backup for work, and five ensuite bedrooms if the team or family is staying over.',
        'Tell us what you are planning, the date and the number of people, and we will confirm availability, timings and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaCamera', 'Pre-wedding shoots', 'A pre-wedding shoot location in Gurgaon with indoor and rooftop backdrops.', '/catarina/shoot-location-gurgaon'],
      ['FaCamera', 'Photo & video shoots', 'A villa for fashion, product and lifestyle shoots.'],
      ['FaRing', 'Roka & small weddings', 'A private venue for a roka or a small family wedding.'],
      ['FaPrayingHands', 'Mehendi & ceremonies', 'A mehendi venue with a lawn, a courtyard and a private temple.', '/catarina/mehendi-roka-venue-gurgaon'],
      ['FaBriefcase', 'Corporate offsites', 'A corporate offsite venue in Gurgaon with Wi-Fi and power backup.', '/catarina/corporate-offsite-venue-gurgaon'],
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
      { question: 'How many people can attend?', answer: 'Up to 20 guests. Tell us your numbers when you enquire and we will share the gated community\'s house rules on music, timings and parking.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the length of the booking and the number of people. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    // Seasonal: update the dates and years in the title, intro and FAQs every December.
    slug: 'new-year-party-villa-gurgaon',
    path: '/catarina/new-year-party-villa-gurgaon',
    metaTitle: 'New Year Party in Gurgaon, 31 Dec 2026 | Private Villa',
    metaDescription: 'New Year\'s Eve 2026 is a Thursday. Host a private New Year party for up to 20 at Catarina, a 5 BHK villa in Sushant Lok 3, Gurgaon, and stay the long weekend.',
    breadcrumb: 'New Year\'s Eve',
    formPlan: 'party',
    formHeading: 'Check Availability for New Year\'s Eve',
    guides: [
      ['new-years-eve-party-gurgaon-2026-guide', 'Planning a New Year\'s Eve party in Gurgaon'],
      ['new-years-eve-with-family-and-kids-gurgaon-2026', 'New Year\'s Eve with family and kids'],
      ['birthday-bachelor-party-villa-gurgaon-friends', 'Planning a party with friends at a villa'],
      ['winter-house-party-gurgaon-bonfire-guide', 'A winter house party with a bonfire'],
      ['byob-house-party-gurgaon-drinks-guide', 'How much to buy for a BYOB party'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'New Year Party Villa', sub: 'in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'rooftop-lawn',
    intro: {
      eyebrow: 'New Year\'s Eve · Thursday 31 December 2026',
      title: 'Ring In 2027 <br /> in a Private Villa',
      paragraphs: [
        'Skip the crowded club and the cover charge. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, and on New Year\'s Eve the whole house is yours: a rooftop terrace with a lawn and pergola for the countdown, a bar lounge, a formal living and dining room and a home theatre. Bring your own drinks with no corkage, and a bonfire is allowed for the cold night.',
        'New Year\'s Eve 2026 falls on a Thursday, and New Year\'s Day 2027 is a Friday. New Year\'s Day is a restricted holiday on the central government list for Delhi, so if your office gives it, the party on Thursday night runs into a long weekend until Sunday 3 January. Book one night for the party, or stay the whole weekend in the five ensuite bedrooms.',
        'It suits a New Year\'s Eve party for up to 20 friends, a few couples seeing in the year together, a family evening with grandparents and children, or a team party to close the year. Nobody has to drive home after midnight.',
        'December dates go first. Tell us the date and how many of you are coming, and we will confirm availability and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaGlassCheers', 'New Year\'s Eve party', 'A private party for up to 20, with the countdown on the rooftop.'],
      ['FaUsers', 'Friends\' New Year', 'Your friends, your music, and rooms to stay over after midnight.', '/catarina/house-party-place-gurgaon'],
      ['FaHome', 'Family New Year', 'Space for grandparents and children, and a film in the home theatre.', '/catarina/family-get-together-venue-gurgaon'],
      ['FaBriefcase', 'Office New Year party', 'A team party to close 2026 or open 2027.', '/catarina/office-party-venue-gurgaon'],
      ['FaSun', 'New Year long weekend', 'Stay from 31 December to 3 January and start 2027 slowly.', '/catarina/christmas-new-year-staycation-gurgaon'],
      ['FaHeart', 'Couples\' New Year', 'Up to five couples, with an ensuite room each.', '/catarina/new-year-party-for-couples-gurgaon'],
      ['FaMoon', 'Left it late?', 'Check if 31 December is still free, or take 1 or 2 January.', '/catarina/last-minute-new-year-party-venue-gurgaon'],
      ['FaGift', 'Make the invite', 'A free New Year\'s Eve invite to send on WhatsApp.', '/catarina/party-invite-maker'],
    ],
    photos: ['rooftop-lawn', 'bar-lounge', 'living-room', 'dining', 'bedroom-suite', 'courtyard'],
    highlights: [
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola for the countdown'],
      ['FaCocktail', 'A private bar lounge, BYOB with no corkage'],
      ['FaFire', 'A bonfire is allowed'],
      ['FaFilm', 'A home theatre'],
      ['FaUtensils', 'An eight-seat dining room and an island kitchen'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaPaw', 'Pets welcome'],
    ],
    faqs: [
      { question: 'What day is New Year\'s Eve 2026?', answer: 'New Year\'s Eve 2026 is Thursday, 31 December 2026. New Year\'s Day 2027 is Friday, 1 January 2027.' },
      { question: 'Is New Year 2027 a long weekend?', answer: 'It can be. New Year\'s Day, Friday 1 January 2027, is a restricted holiday on the central government holiday list for Delhi. If your office gives it, you have Friday to Sunday off after the party on Thursday night.' },
      { question: 'Where can we have a private New Year\'s Eve party in Gurgaon?', answer: 'Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. On New Year\'s Eve the whole house is yours, for up to 20 guests, with a rooftop terrace, a bar lounge, a home theatre and five ensuite bedrooms to stay over.' },
      { question: 'Is Catarina available for New Year\'s Eve 2026?', answer: 'Message us on WhatsApp at +91 88262 69690 with the date. December dates book up first, so check as early as you can.' },
      { question: 'How many guests can come to a New Year\'s Eve party at Catarina?', answer: 'Up to 20 guests.' },
      { question: 'Can we stay overnight on New Year\'s Eve?', answer: 'Yes. Catarina has five ensuite bedrooms and is booked by the night, so your guests can stay over instead of driving home. You can add nights for the long weekend.' },
      { question: 'Can we book Catarina just for the evening of 31 December?', answer: 'Catarina is booked by the day or by the night. For New Year\'s Eve, booking the night means guests can stay after midnight instead of driving home. Tell us your plan and we will confirm what is possible for your date.' },
      { question: 'Can we bring our own drinks on New Year\'s Eve?', answer: 'Yes. Catarina is BYOB, with no corkage, and there is a bar lounge with a counter to set up at.' },
      { question: 'Can we have a bonfire on New Year\'s Eve?', answer: 'Yes. A bonfire is allowed. Mention it when you book and we will share the house rules for it.' },
      { question: 'Is a private villa better than a club for New Year\'s Eve?', answer: 'For a group of 10 to 20 people who know each other, a private villa gives you the whole place, your own music and rooms to stay over. A club suits a bigger crowd and a night out among strangers.' },
      { question: 'Are there rules on music?', answer: 'Catarina is in a gated community, so there are house rules on music, timings and parking. We share them with you when you book.' },
      { question: 'How much does it cost to book Catarina for New Year\'s Eve?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
      { question: 'Do you also host Christmas parties?', answer: 'Yes. Christmas Day 2026 is a Friday, and Catarina takes Christmas parties of up to 20 guests. See the Christmas party page or WhatsApp +91 88262 69690.' },
    ],
  },
  {
    slug: 'pet-friendly-villa-gurgaon',
    path: '/catarina/pet-friendly-villa-gurgaon',
    metaTitle: 'Pet-Friendly Villas in Gurugram (Gurgaon) | Bring Your Dog',
    metaDescription: 'Pet-friendly villa in Gurugram: Catarina, a 5 BHK in Sushant Lok 3 with a rooftop lawn and a courtyard. Bring your dog for a staycation, a weekend or a month.',
    breadcrumb: 'Pet-friendly',
    formPlan: 'staycation',
    formHeading: 'Check Availability for You and Your Pet',
    guides: [
      ['family-staycation-villa-gurgaon-weekend', 'A family staycation in Gurgaon'],
      ['furnished-villa-monthly-rental-gurgaon', 'Renting a furnished villa by the month'],
      ['pet-friendly-room-stay-gurgaon-guide', 'A pet-friendly room in Gurgaon'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Pet-Friendly', sub: 'Villa in Gurgaon' },
    stat: { number: '5', label: 'BHK, pets welcome' },
    heroPhoto: 'courtyard',
    intro: {
      eyebrow: 'Pets welcome',
      title: 'Bring the Dog. <br /> The Whole Villa Is Yours.',
      paragraphs: [
        'Most hotels and serviced apartments in Gurgaon say no to pets, which leaves the dog at home or the trip cancelled. Catarina by Sandane Homes is different: a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, where pets are welcome.',
        'There is a rooftop terrace with a lawn and a landscaped courtyard for fresh air, and when you book the whole villa, there are no other guests in the corridors. Book it for a staycation, a weekend getaway or by the month if you are relocating to Gurgaon with your pet.',
        'Tell us your dates, how many of you are coming and a little about your pet, and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaPaw', 'Staycation with your dog', 'A weekend away in Gurgaon without leaving the dog behind.'],
      ['FaHome', 'Family stays with pets', 'A family stay for everyone, including the four-legged members.'],
      ['FaBriefcase', 'Relocating with a pet', 'A furnished villa by the month while you settle into Gurgaon.'],
      ['FaUsers', 'Visiting family', 'Space for visiting family, and their pet, in five ensuite bedrooms.'],
    ],
    photos: ['courtyard', 'rooftop-lawn', 'living-room', 'bedroom-suite', 'kitchen', 'stilt-parking'],
    highlights: [
      ['FaPaw', 'Pets welcome'],
      ['FaLeaf', 'Rooftop terrace with a lawn, and a landscaped courtyard'],
      ['FaHome', 'The whole villa for one family, no shared spaces'],
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaWifi', 'Housekeeping and 300 Mbps Wi-Fi'],
      ['FaBolt', '100% power backup'],
      ['FaUtensils', 'A modular island kitchen'],
    ],
    faqs: [
      { question: 'Are there pet-friendly villas in Gurugram?', answer: 'Yes. Catarina by Sandane Homes in Sushant Lok 3, Gurugram, welcomes pets, with a courtyard and a rooftop lawn. Tell us about your pet when you enquire.' },
      { question: 'Is Catarina pet-friendly?', answer: 'Yes. Pets are welcome at Catarina. Tell us about your pet when you book.' },
      { question: 'Is there outdoor space for a dog?', answer: 'Yes. Catarina has a rooftop terrace with a lawn and a landscaped courtyard.' },
      { question: 'Is there a dog-friendly villa near me in Gurgaon or Delhi?', answer: 'Catarina is in Sushant Lok 3 (Sector 57), Gurugram, near Golf Course Road, and dogs are welcome. It is in the city, so there is no long drive to the hills with your dog.' },
      { question: 'Can we bring a pet for a monthly stay?', answer: 'Yes. Catarina can be booked by the night or by the month, with your pet.' },
      { question: 'Do other guests share the villa?', answer: 'Not if you book the whole villa: then it is only your group. On other dates the five ensuite rooms can be booked one at a time, so say you want the whole villa when you enquire.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the dates and the length of stay. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'corporate-offsite-venue-gurgaon',
    path: '/catarina/corporate-offsite-venue-gurgaon',
    metaTitle: 'Corporate Offsite Venue in Gurgaon | Private Villa | Catarina',
    metaDescription: 'A private 5 BHK villa in Sushant Lok 3, Gurgaon, near Golf Course Road, for leadership offsites, strategy days and team outings of up to 20. 300 Mbps Wi-Fi, power backup, GST invoice.',
    breadcrumb: 'Corporate offsites',
    formPlan: 'offsite',
    formHeading: 'Check Availability for Your Offsite',
    guides: [
      ['company-party-international-team-gurgaon-expats', "A party for an international team"],
      ['corporate-offsite-leadership-day-villa-gurgaon', 'Running a corporate offsite or leadership day'],
      ['villa-for-india-office-setup-team-gurgaon', 'Housing an India office launch team'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Offsite Venue', sub: 'in Gurgaon' },
    stat: { number: '20', label: 'people max' },
    heroPhoto: 'dining',
    intro: {
      eyebrow: 'Offsites, strategy days & team outings',
      title: 'An Offsite Without <br /> Leaving Gurgaon',
      paragraphs: [
        'A hotel meeting room feels like the office, and a resort means a long drive each way. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, that your team can have to itself for a day or a night: a formal living room for sessions, an eight-seat dining table for working lunches, a rooftop terrace with a lawn for the evening, and a home theatre.',
        'It works for a leadership offsite, a strategy or planning day, a board or founders\' retreat, a team outing or a client dinner, for up to 20 people. 300 Mbps Wi-Fi and 100% power backup keep the laptops running, and five ensuite bedrooms mean the leadership team can stay over for a two-day offsite.',
        'Companies receive a GST invoice. Tell us the date, the number of people and whether anyone is staying over, and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaBriefcase', 'Leadership offsites', 'A quiet, private place for the leadership team to think.'],
      ['FaLaptop', 'Strategy & planning days', 'Sessions in the living room, working lunch at the dining table.'],
      ['FaUsers', 'Team outings', 'A team day or evening together, for up to 20 people.'],
      ['FaUtensils', 'Client dinners', 'A private dinner for clients at the eight-seat dining table.'],
      ['FaBed', 'Two-day offsites', 'Five ensuite bedrooms for the people staying over.'],
      ['FaGlassCheers', 'Team celebrations', 'A launch, a win or a year-end get-together on the rooftop.'],
    ],
    photos: ['dining', 'living-room', 'rooftop-lawn', 'bar-lounge', 'living-foyer', 'bedroom-suite'],
    highlights: [
      ['FaWifi', '300 Mbps Wi-Fi'],
      ['FaBolt', '100% power backup'],
      ['FaUtensils', 'Formal living and dining rooms, and an island kitchen'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaBed', 'Five ensuite bedrooms for overnight offsites'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaFilm', 'A home theatre'],
      ['FaBriefcase', 'GST invoice for companies'],
    ],
    faqs: [
      { question: 'Can we book Catarina for a corporate offsite?', answer: 'Yes. Teams book Catarina for leadership offsites, strategy days, team outings and client dinners, for the day or with a night added.' },
      { question: 'How many people can attend?', answer: 'Up to 20 people.' },
      { question: 'Is there Wi-Fi and power backup?', answer: 'Yes. Catarina has 300 Mbps Wi-Fi and 100% power backup.' },
      { question: 'Can the team stay overnight?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'Do you provide a GST invoice?', answer: 'Yes. Companies receive a GST invoice.' },
      { question: 'How much does a corporate offsite at Catarina cost?', answer: 'We do not publish prices. The rate depends on the date, the length of the booking and the number of people. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'farmhouse-alternative-gurgaon',
    path: '/catarina/farmhouse-alternative-gurgaon',
    metaTitle: 'Farmhouse for a Party in Gurgaon? Try a Private Villa | Catarina',
    metaDescription: 'Looking for a farmhouse for a party in Gurgaon? Catarina is a private 5 BHK villa in Sushant Lok 3, near Golf Course Road, for parties of up to 20, with a rooftop lawn and rooms to stay over.',
    breadcrumb: 'Farmhouse alternative',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Party',
    guides: [
      ['farmhouse-gurgaon-night-stay-checklist', 'What to check before booking a farmhouse'],
      ['birthday-bachelor-party-villa-gurgaon-friends', 'Planning a birthday, bachelor or bachelorette party'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Farmhouse Alternative', sub: 'in Gurgaon' },
    stat: { number: '6,000', label: 'sq ft private villa' },
    heroPhoto: 'rooftop-lawn',
    intro: {
      eyebrow: 'Farmhouse vs villa',
      title: 'The Party Farmhouse, <br /> Without the Drive',
      paragraphs: [
        'When people in Gurgaon want a private party place, they usually search for a farmhouse. Farmhouses are built for big crowds, but most sit on the edge of the city, so guests drive a long way out and a long way back late at night.',
        'Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, in the city. For a party of up to 20, it gives you what you would book a farmhouse for, a lawn, space and privacy, plus things a farmhouse often lacks: a bar lounge, a home theatre, a formal dining room and five ensuite bedrooms to stay over.',
        'It is not a place for a 200-guest DJ night: Catarina is in a gated community, with house rules on music, timings and parking that we share when you book. For birthdays, anniversaries, kitty parties and get-togethers with your people, it is closer and more comfortable.',
      ],
    },
    occasions: [
      ['FaBirthdayCake', 'Birthday parties', 'A milestone birthday on the rooftop lawn.'],
      ['FaGlassCheers', 'Kitty & house parties', 'A kitty party or house party with a bar lounge.'],
      ['FaHeart', 'Anniversaries', 'Dinner at the eight-seat table, drinks on the rooftop.'],
      ['FaUsers', 'Get-togethers', 'A reunion or family get-together, up to 20 guests.'],
      ['FaMoon', 'Stay the night', 'Five ensuite bedrooms, so no one drives home late.'],
      ['FaSun', 'Day bookings', 'Book it just for the day if everyone is going home.'],
    ],
    photos: ['rooftop-lawn', 'courtyard', 'bar-lounge', 'living-room', 'dining', 'bedroom-suite'],
    highlights: [
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola, and a landscaped courtyard'],
      ['FaHome', 'In the city: Sushant Lok 3, near Golf Course Road'],
      ['FaCocktail', 'A private bar lounge'],
      ['FaFilm', 'A home theatre'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaPaw', 'Pets welcome'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      {question: "Can we book it for one day?", answer: "Yes. The whole villa can be booked by the day for parties and get-togethers, or by the night if you want to stay over."},
      {question: "Is it good for a small party?", answer: "Yes. Catarina suits small parties of 10 to 20 guests, with a rooftop lawn, a bar lounge and a home theatre, and you can bring your own drinks with no corkage."},
      {question: "Does Catarina have a pool like a farmhouse?", answer: "No. Catarina has no pool. It is a private villa in the city, with a rooftop lawn, a courtyard, a home theatre and a bar lounge."},
      { question: 'Is Catarina a farmhouse?', answer: 'No. Catarina is a private 5 BHK villa inside the city, in Sushant Lok 3 (Sector 57), near Golf Course Road. It has a rooftop lawn and a courtyard, and it is booked by people who would otherwise look for a farmhouse for a party.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests. For a much bigger crowd, a farmhouse is the better choice.' },
      { question: 'Can we book it just for the day?', answer: 'Yes. Day bookings with no overnight stay are available, or add a night so your guests can stay over.' },
      { question: 'Are there rules on music?', answer: 'Yes. Catarina is in a gated community, with house rules on music, timings and parking that we share when you book.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the number of guests and the occasion. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'birthday-party-venue-gurgaon',
    path: '/catarina/birthday-party-venue-gurgaon',
    metaTitle: 'Birthday Party Venue in Gurgaon | Private Villa | Catarina',
    metaDescription: 'Book Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon, for a birthday party of up to 20 guests. Rooftop lawn, bar lounge, home theatre, and rooms to stay the night.',
    breadcrumb: 'Birthday parties',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Birthday',
    guides: [
      ['birthday-party-places-gurgaon-for-adults', 'Birthday party ideas for adults'],
      ['kids-birthday-party-venue-gurgaon-villa-guide', "Planning a kids' birthday party"],
      ['birthday-bachelor-party-villa-gurgaon-friends', 'Planning a birthday party at a villa'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Birthday Party', sub: 'Venue in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'bar-lounge',
    intro: {
      eyebrow: 'Birthday parties',
      title: 'A Birthday Party <br /> in a Private Villa',
      paragraphs: [
        'A restaurant gives you a long table and a closing time. Catarina by Sandane Homes gives you a whole house: a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with a rooftop terrace and lawn for the cake, a bar lounge, a formal living and dining room and a home theatre.',
        'It works for a milestone 30th, 40th or 50th, a surprise party, a birthday dinner with family or a sleepover with friends, for up to 20 guests. Book it for the day, or add the night: with five ensuite bedrooms, the birthday can turn into a staycation.',
        'Tell us the date, the number of guests and your plans for food and decor, and we will confirm availability, timings and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaBaby', 'Kids\' birthday', 'A film, games on the lawn and the cake, for up to 20 guests.', '/catarina/kids-birthday-party-venue-gurgaon'],
      ['FaBirthdayCake', 'Milestone birthdays', 'A 30th, 40th, 50th or 60th with the people who matter, in a house of your own.'],
      ['FaGift', 'Surprise parties', 'Set up the whole villa before the birthday person walks in.'],
      ['FaUtensils', 'Birthday dinners', 'A family birthday dinner at the eight-seat dining table.'],
      ['FaCocktail', 'Birthday with friends', 'Drinks in the bar lounge, then the rooftop.'],
      ['FaFilm', 'Movie-night birthdays', 'A birthday with a film in the home theatre.'],
      ['FaBed', 'Birthday sleepovers', 'Five ensuite bedrooms, so everyone stays the night.'],
    ],
    photos: ['bar-lounge', 'rooftop-lawn', 'living-room', 'dining', 'courtyard', 'bedroom-suite'],
    highlights: [
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaCocktail', 'A private bar lounge'],
      ['FaFilm', 'A home theatre'],
      ['FaUtensils', 'An eight-seat dining room and an island kitchen'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaPaw', 'Pets welcome'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      {question: "Is it a good birthday party place for adults?", answer: "Yes. Bring your own drinks with no corkage, use the bar lounge and the rooftop lawn, and screen something in the home theatre, for up to 20 guests."},
      { question: 'Can we have a birthday party at Catarina?', answer: 'Yes. Birthday parties are welcome, from a family dinner to a party with friends. Tell us the date and the number of guests.' },
      { question: 'How many guests can come to a birthday party?', answer: 'Up to 20 guests.' },
      { question: 'Can we decorate the villa?', answer: 'Tell us your decoration plans when you book and we will confirm what works in the villa.' },
      { question: 'Can we book Catarina just for the birthday evening?', answer: 'Yes. Day bookings with no overnight stay are available, or add the night so your guests can stay over.' },
      { question: 'Are there rules on music?', answer: 'Catarina is in a gated community, so there are house rules on music, timings and parking. We share them when you book.' },
      { question: 'How much does a birthday party at Catarina cost?', answer: 'We do not publish prices. The rate depends on the date, the number of guests and how long you need the villa. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'kitty-party-venue-gurgaon',
    path: '/catarina/kitty-party-venue-gurgaon',
    metaTitle: 'Kitty Party Venue in Gurgaon | Private Villa | Catarina',
    metaDescription: 'Host your kitty party at Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon, near Golf Course Road. A formal living room, bar lounge and rooftop lawn, booked just for the afternoon.',
    breadcrumb: 'Kitty parties',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Kitty Party',
    guides: [
      ['kitty-party-ideas-themes-games-gurgaon', "Kitty party themes and games"],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Kitty Party', sub: 'Venue in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'living-room',
    intro: {
      eyebrow: 'Kitty parties & ladies\' afternoons',
      title: 'A Kitty Party Place <br /> You Have to Yourselves',
      paragraphs: [
        'It is your turn to host the kitty, and the café is booked, too loud or too public. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, that your group can have to itself for the afternoon.',
        'Sit in the formal living room, play games in the bar lounge, have lunch at the eight-seat dining table and take the group photo on the rooftop lawn or the curved staircase. There are no other guests and no other tables, just your group, for up to 20.',
        'Book it for the hours you need. Tell us the date, the time and the number of guests, and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaGlassCheers', 'Monthly kitty parties', 'Your turn to host, in a house that feels special.'],
      ['FaCrown', 'Theme kitty parties', 'A theme party with a different backdrop in every room.'],
      ['FaUtensils', 'Ladies\' lunches', 'Lunch at the dining table, tea on the rooftop.'],
      ['FaCamera', 'Group photos', 'The marble lobby, the staircase and the rooftop for photos.'],
      ['FaSun', 'Afternoon bookings', 'Book only the hours you need.'],
      ['FaCar', 'Easy parking', 'Covered stilt parking for six cars.'],
    ],
    photos: ['living-room', 'bar-lounge', 'dining', 'staircase', 'rooftop-lawn', 'living-foyer'],
    highlights: [
      ['FaHome', 'A formal living room for the whole group'],
      ['FaCocktail', 'A private bar lounge'],
      ['FaUtensils', 'An eight-seat dining room'],
      ['FaCamera', 'Marble lobby and curved staircase for photos'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBolt', '100% power backup'],
      ['FaWifi', '300 Mbps Wi-Fi'],
    ],
    faqs: [
      { question: 'Can we host a kitty party at Catarina?', answer: 'Yes. Kitty parties and ladies\' get-togethers are welcome. Tell us the date, the time and the number of guests.' },
      { question: 'Can we book only for the afternoon?', answer: 'Yes. Catarina can be booked for the day with no overnight stay. Tell us the hours you need.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests.' },
      { question: 'Is there parking?', answer: 'Yes. Covered stilt parking for six cars.' },
      { question: 'How much does it cost to host a kitty party at Catarina?', answer: 'We do not publish prices. The rate depends on the date, the hours and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'bachelor-bachelorette-party-villa-gurgaon',
    path: '/catarina/bachelor-bachelorette-party-villa-gurgaon',
    metaTitle: 'Bachelor & Bachelorette Party Villa in Gurgaon | Catarina',
    metaDescription: 'A private 5 BHK villa in Sushant Lok 3, Gurgaon, for a bachelor or bachelorette party of up to 20: bar lounge, home theatre, rooftop lawn and five ensuite bedrooms to stay the night.',
    breadcrumb: 'Bachelor & bachelorette',
    formPlan: 'party',
    formHeading: 'Check Availability for the Party',
    guides: [
      ['birthday-bachelor-party-villa-gurgaon-friends', 'Planning a bachelor or bachelorette party'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Bachelor Party', sub: 'Villa in Gurgaon' },
    stat: { number: '5', label: 'ensuite bedrooms' },
    heroPhoto: 'rooftop-lawn',
    intro: {
      eyebrow: 'Bachelor & bachelorette parties',
      title: 'One Last Night Out, <br /> in a Villa of Your Own',
      paragraphs: [
        'A bachelor or bachelorette party works best when nobody has to leave. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road: a bar lounge, a home theatre, a rooftop terrace with a lawn, and five ensuite bedrooms so the whole group stays the night.',
        'It is just you and your friends, up to 20 of you, with no other guests and no closing time at the bar. Do the night out and come back to the villa, or keep the whole party in.',
        'Tell us the date and the size of the group, and we will confirm availability and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaCocktail', 'Bachelor parties', 'The bar lounge, the rooftop and a room for everyone.'],
      ['FaCrown', 'Bachelorette parties', 'A bachelorette night with photos on the staircase.'],
      ['FaFilm', 'Movie nights', 'A film in the home theatre to wind down.'],
      ['FaBed', 'Stay the night', 'Five ensuite bedrooms, so no one drives home.'],
      ['FaSun', 'Morning after', 'A slow brunch in the island kitchen.'],
      ['FaUsers', 'Groups up to 20', 'Room for the whole group.'],
    ],
    photos: ['rooftop-lawn', 'bar-lounge', 'bedroom-suite', 'staircase', 'living-room', 'kitchen'],
    highlights: [
      ['FaCocktail', 'A private bar lounge'],
      ['FaFilm', 'A home theatre'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaUtensils', 'A modular island kitchen'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaWifi', '300 Mbps Wi-Fi'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'Can we have a bachelor or bachelorette party at Catarina?', answer: 'Yes. Tell us the date and the size of the group, and we will confirm.' },
      { question: 'How many people can come?', answer: 'Up to 20 guests.' },
      { question: 'Can the group stay the night?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'Are there rules on music?', answer: 'Catarina is in a gated community, so there are house rules on music, timings and parking. We share them when you book.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date and the size of the group. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'baby-shower-venue-gurgaon',
    path: '/catarina/baby-shower-venue-gurgaon',
    metaTitle: 'Baby Shower & Godh Bharai Venue in Gurgaon | Catarina',
    metaDescription: 'Host a baby shower or godh bharai at Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon: a private temple, a lift for elders, a formal living room and a courtyard. Up to 20 guests.',
    breadcrumb: 'Baby showers',
    formPlan: 'party',
    formHeading: 'Check Availability for the Baby Shower',
    guides: [
      ['villa-with-private-lift-gurgaon-visiting-parents', 'A private lift for visiting parents'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Baby Shower', sub: 'Venue in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'living-foyer',
    intro: {
      eyebrow: 'Baby showers & godh bharai',
      title: 'A Gentle Day <br /> for the Mother-to-Be',
      paragraphs: [
        'A baby shower or godh bharai should be easy for the mother-to-be and the grandparents. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with a private lift to every floor, so nobody has to manage the stairs.',
        'There is a private temple for the puja, a formal living room for the ceremony and the gifts, an eight-seat dining room for the family meal, and a landscaped courtyard and rooftop lawn for photos. The whole house is yours, for up to 20 guests.',
        'Book it for the day. Tell us the date, the number of guests and your plans for the ceremony, and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaBaby', 'Baby showers', 'A baby shower with games in the living room and photos on the rooftop.'],
      ['FaPrayingHands', 'Godh bharai', 'The ceremony and puja, with a private temple in the house.'],
      ['FaHome', 'Family gatherings', 'Space for both families, with a lift for the elders.'],
      ['FaUtensils', 'Family lunch', 'A meal together at the eight-seat dining table.'],
      ['FaCamera', 'Maternity photos', 'The staircase, the courtyard and the rooftop as backdrops.'],
      ['FaSun', 'Day bookings', 'Book only the hours you need.'],
    ],
    photos: ['living-foyer', 'prayer-room', 'living-room', 'dining', 'courtyard', 'staircase'],
    highlights: [
      ['FaHome', 'A private lift to every floor'],
      ['FaPrayingHands', 'A private temple'],
      ['FaUtensils', 'Formal living and dining rooms'],
      ['FaLeaf', 'Landscaped courtyard and rooftop lawn'],
      ['FaCamera', 'Marble lobby and curved staircase for photos'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBolt', '100% power backup'],
      ['FaBed', 'Five ensuite bedrooms if family stays over'],
    ],
    faqs: [
      { question: 'Can we host a baby shower or godh bharai at Catarina?', answer: 'Yes. Baby showers, godh bharai and other family ceremonies are welcome. Tell us the date and the number of guests.' },
      { question: 'Is there a lift for elderly guests and the mother-to-be?', answer: 'Yes. Catarina has a private lift to every floor.' },
      { question: 'Is there a place for the puja?', answer: 'Yes. The villa has a private temple.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests.' },
      { question: 'Can we book only for the day?', answer: 'Yes. Day bookings with no overnight stay are available.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the hours and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'anniversary-party-venue-gurgaon',
    path: '/catarina/anniversary-party-venue-gurgaon',
    metaTitle: 'Anniversary Party Venue in Gurgaon | Private Villa | Catarina',
    metaDescription: 'Celebrate an anniversary at Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon: a family dinner, a surprise for your parents or a night for two. Rooftop lawn, home theatre, up to 20 guests.',
    breadcrumb: 'Anniversaries',
    formPlan: 'party',
    formHeading: 'Check Availability for the Anniversary',
    guides: [
      ['couple-staycation-gurgaon-private-villa', 'A couple staycation: a whole villa for two'],
      ['family-staycation-villa-gurgaon-weekend', 'A family staycation in Gurgaon'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Anniversary', sub: 'Party Venue in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'dining',
    intro: {
      eyebrow: 'Anniversaries',
      title: 'Celebrate the Years <br /> in a House of Your Own',
      paragraphs: [
        'Your parents\' 25th, your own 10th, or a quiet first: Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, where an anniversary can be a family dinner, a surprise party or a night away for two.',
        'Seat the family at the eight-seat dining table, raise a toast on the rooftop lawn and finish with a film in the home theatre. A private lift means grandparents reach every floor easily, and five ensuite bedrooms mean everyone can stay.',
        'Tell us the date and how many of you are celebrating, up to 20 guests, and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaHeart', 'Anniversary dinners', 'A family dinner at the eight-seat dining table.'],
      ['FaGift', 'Surprise for your parents', 'A 25th or 50th anniversary they will not expect.'],
      ['FaRing', 'Vow renewals', 'A small ceremony with the people who were there.'],
      ['FaMoon', 'A night for two', 'The whole villa to yourselves for the night.'],
      ['FaFilm', 'Movie nights', 'Their wedding video on the home theatre screen.'],
      ['FaHome', 'Family stays', 'Five ensuite bedrooms and a private lift.'],
    ],
    photos: ['dining', 'rooftop-lawn', 'living-room', 'bedroom-suite', 'courtyard', 'bar-lounge'],
    highlights: [
      ['FaUtensils', 'An eight-seat dining room'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaFilm', 'A home theatre'],
      ['FaHome', 'A private lift to every floor'],
      ['FaBed', 'Five ensuite bedrooms'],
      ['FaCocktail', 'A private bar lounge'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'Can we celebrate an anniversary at Catarina?', answer: 'Yes. Anniversary dinners, surprise parties and couple stays are welcome. Tell us the date and the number of guests.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests.' },
      { question: 'Is there a lift for elderly guests?', answer: 'Yes. Catarina has a private lift to every floor.' },
      { question: 'Can we book it for just the two of us?', answer: 'Yes. You can book the whole villa for a night for two.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    // Seasonal: update the year every December. Bonfire confirmed by the owner (Dec 2026); do not promise a dhol until confirmed.
    slug: 'lohri-party-venue-gurgaon',
    path: '/catarina/lohri-party-venue-gurgaon',
    metaTitle: 'Lohri Party Venue in Gurgaon 2027 | Private Villa | Catarina',
    metaDescription: 'Celebrate Lohri 2027 at Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon, with family and friends: a rooftop lawn, a courtyard and a dining room for up to 20 guests.',
    breadcrumb: 'Lohri',
    formPlan: 'party',
    formHeading: 'Check Availability for Lohri',
    guides: [
      ['lohri-party-at-home-gurgaon-2027-guide', "Planning a Lohri party in 2027"],
      ['family-staycation-villa-gurgaon-weekend', 'A family staycation in Gurgaon'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Lohri Party', sub: 'Venue in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'courtyard',
    intro: {
      eyebrow: 'Lohri 2027',
      title: 'Lohri with the Whole Family, <br /> Under One Roof',
      paragraphs: [
        'Lohri is a night for the whole family, and most flats are too small for it. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with a landscaped courtyard, a rooftop terrace with a lawn and an eight-seat dining room for up to 20 guests.',
        'It is a good fit for a first Lohri after a wedding or a new baby, when both families come together. A private lift takes grandparents to every floor, and five ensuite bedrooms mean relatives from out of town can stay the night.',
        'A bonfire is allowed, so the Lohri fire can be lit at home. Tell us the date, the number of guests and your plans for the evening, including any dhol or music, and we will share the gated community\'s house rules, along with availability and the price.',
      ],
    },
    occasions: [
      ['FaFire', 'Lohri night', 'The family together in the courtyard or on the rooftop.'],
      ['FaBaby', 'First Lohri for a baby', 'A first Lohri with both families.'],
      ['FaRing', 'First Lohri after a wedding', 'The newlyweds\' first Lohri, with everyone there.'],
      ['FaUtensils', 'Family dinner', 'Dinner at the eight-seat dining table.'],
      ['FaBed', 'Relatives stay over', 'Five ensuite bedrooms for family from out of town.'],
      ['FaHome', 'Elders welcome', 'A private lift to every floor.'],
    ],
    photos: ['courtyard', 'rooftop-lawn', 'dining', 'living-room', 'prayer-room', 'bedroom-suite'],
    highlights: [
      ['FaFire', 'A bonfire is allowed'],
      ['FaLeaf', 'Landscaped courtyard and rooftop lawn'],
      ['FaUtensils', 'An eight-seat dining room and an island kitchen'],
      ['FaHome', 'A private lift to every floor'],
      ['FaBed', 'Five ensuite bedrooms'],
      ['FaPrayingHands', 'A private temple'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaPaw', 'Pets welcome'],
    ],
    faqs: [
      { question: 'Can we celebrate Lohri at Catarina?', answer: 'Yes. Tell us the date and the number of guests, up to 20, and we will confirm availability.' },
      { question: 'Can we have a Lohri bonfire?', answer: 'Yes. A bonfire is allowed at Catarina. Mention it when you book and we will share the house rules for it. For a dhol or music, tell us your plans and we will confirm what the gated community allows.' },
      { question: 'Can relatives stay overnight?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'Is there a lift for elderly guests?', answer: 'Yes. Catarina has a private lift to every floor.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'villa-booking-gurugram',
    path: '/catarina/villa-booking-gurugram',
    metaTitle: 'Villa Booking in Gurugram | By the Day, Night or Month',
    metaDescription: 'Book a private 5 BHK villa in Gurugram for a party, a staycation or a long stay. Catarina, Sushant Lok 3, near Golf Course Road. WhatsApp your date for a quick reply.',
    breadcrumb: 'Villa booking',
    formPlan: 'party',
    formHeading: 'Check Your Dates and Get a Quote',
    guides: [
      ['how-to-book-villa-gurugram-guide', 'How to book a villa in Gurugram: a step-by-step guide'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
      ['party-venue-gurugram-villa-vs-banquet-farmhouse', 'Party venues in Gurugram compared'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Villa Booking', sub: 'in Gurugram' },
    stat: { number: '5', label: 'BHK private villa' },
    heroPhoto: 'living-foyer',
    intro: {
      eyebrow: 'Book a villa in Gurugram',
      title: 'Book a Private Villa <br /> in Gurugram',
      paragraphs: [
        'Looking to book a villa in Gurugram? Catarina by Sandane Homes is a private 5 BHK villa of about 6,000 sq ft in a gated community in Sushant Lok 3 (Sector 57), Gurugram, near Golf Course Road. Book the whole house for one family, group or company, or a single ensuite room by the night, week or month.',
        'There are three ways to book it. Book it for the day for a party, a get-together, a shoot or a small function where nobody stays over. Book it by the night for a staycation, a family visit or relatives in town for a wedding. Or book it by the month for a long stay or a company lease with a GST invoice.',
        'Send us the date, the number of guests (up to 20) and what you are planning, on WhatsApp at +91 88262 69690 or with the form on this page. We reply with availability, the house rules and a quote. We do not publish prices.',
      ],
    },
    occasions: [
      ['FaGlassCheers', 'For the day', 'Parties, get-togethers and small functions, with nobody staying over.', '/catarina/party-villa-gurgaon'],
      ['FaMoon', 'By the night', 'A night, a weekend or a week in a whole villa.', '/catarina/luxury-villa-stay-gurugram'],
      ['FaHome', 'By the month', 'Furnished, serviced and billed monthly, for families and companies.', '/catarina-villa-sushant-lok-3-gurgaon'],
      ['FaCamera', 'Shoots & ceremonies', 'Pre-wedding shoots, roka, mehendi and content shoots.', '/catarina/events-gurgaon'],
      ['FaBriefcase', 'Corporate offsites', 'A leadership day or a team offsite without leaving Gurugram.', '/catarina/corporate-offsite-venue-gurgaon'],
      ['FaRing', 'Wedding guests', 'Rooms for family coming in for a wedding.', '/catarina/villa-for-wedding-guests-gurgaon'],
    ],
    photos: ['living-foyer', 'living-room', 'rooftop-lawn', 'bedroom-suite', 'dining', 'stilt-parking'],
    highlights: [
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaHome', 'A private lift to every floor'],
      ['FaLeaf', 'Rooftop terrace with a lawn, and a landscaped courtyard'],
      ['FaCocktail', 'A bar lounge and a home theatre'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaPaw', 'Pets welcome'],
      ['FaBolt', '100% power backup and 300 Mbps Wi-Fi'],
    ],
    faqs: [
      { question: 'Can I book just one room?', answer: 'Yes. Catarina\'s five ensuite suites can also be booked one at a time, by the night, the week or the month, for up to two adults and a child per room. See the rooms page or WhatsApp +91 88262 69690 with your dates.' },
      { question: 'How do I book Catarina?', answer: 'WhatsApp +91 88262 69690, or fill in the form on this page, with your date, the number of guests and what you are planning. We confirm availability, share the house rules and send a quote.' },
      { question: 'Can I book a villa in Gurugram for just one day?', answer: 'Yes. Catarina can be booked for the day, with no overnight stay, for parties, get-togethers, shoots and small functions.' },
      { question: 'Can I book it by the night or by the month?', answer: 'Yes. Catarina can be booked by the night for staycations and family visits, or by the month for long stays and company leases.' },
      { question: 'How many guests are allowed?', answer: 'Up to 20 guests.' },
      { question: 'Where is the villa?', answer: 'In a gated community in Sushant Lok 3 (Sector 57), Gurugram, near Golf Course Road.' },
      { question: 'Is the whole villa ours?', answer: 'Yes, when you book the whole villa it goes to one family, group or company, with no other guests. Single ensuite rooms are a separate booking.' },
      { question: 'How much does it cost to book the villa?', answer: 'We do not publish prices. The rate depends on the dates, the number of guests and what you are planning. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'luxury-villa-stay-gurugram',
    path: '/catarina/luxury-villa-stay-gurugram',
    metaTitle: 'Private Luxury Villa in Gurgaon | 5 BHK Stay & Theatre',
    metaDescription: 'Stay in a private 6,000 sq ft villa in Sushant Lok 3, Gurugram: five ensuite bedrooms, a private lift, home theatre and rooftop lawn. By the night, week or month.',
    breadcrumb: 'Villa stay',
    formPlan: 'staycation',
    formHeading: 'Check Availability for Your Stay',
    guides: [
      ['nri-family-visit-gurgaon-villa-stay', 'Home for the holidays: why NRI families rent a villa'],
      ['family-staycation-villa-gurgaon-weekend', 'A family staycation in Gurgaon'],
      ['how-to-book-villa-gurugram-guide', 'How to book a villa in Gurugram'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Luxury Villa Stay', sub: 'in Gurugram' },
    stat: { number: '6,000', label: 'sq ft, all yours' },
    heroPhoto: 'staircase',
    intro: {
      eyebrow: 'Stay in a villa',
      title: 'A Luxury Villa Stay <br /> in Gurugram',
      paragraphs: [
        'Most places to stay in Gurugram are hotel rooms or apartments. Catarina by Sandane Homes is a whole villa: a 5 BHK of about 6,000 sq ft in a gated community in Sushant Lok 3 (Sector 57), near Golf Course Road. You can book it by the night, the week or the month.',
        'Inside there is a marble lobby, a formal living room, an eight-seat dining room, a modular island kitchen, a bar lounge and a home theatre. There are five ensuite bedrooms with walk-in closets, and a private lift to every floor. Outside there is a rooftop terrace with a lawn and a pergola, and a landscaped courtyard.',
        'It suits a family visiting Gurugram, NRIs home for the holidays, relatives in town for a wedding, a group of friends, or a senior executive between homes. Housekeeping, 300 Mbps Wi-Fi and 100% power backup are included. Tell us your dates and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaHome', 'Family visits', 'Room for the whole family, with a lift for grandparents.'],
      ['FaSun', 'Home for the holidays', 'NRIs and families back in Gurugram for the winter break.', '/blog/nri-family-visit-gurgaon-villa-stay'],
      ['FaRing', 'Wedding guests', 'Put up the relatives coming in for a wedding.', '/catarina/villa-for-wedding-guests-gurgaon'],
      ['FaUsers', 'Friends together', 'Five ensuite bedrooms for a group stay.', '/catarina/staycation-gurgaon'],
      ['FaBriefcase', 'Business stays', 'A villa for a visiting executive or a project team, by the month.', '/catarina-villa-sushant-lok-3-gurgaon'],
      ['FaPaw', 'With your pet', 'Pets are welcome.', '/catarina/pet-friendly-villa-gurgaon'],
    ],
    photos: ['staircase', 'living-room', 'bedroom-suite', 'walk-in-closet', 'kitchen', 'rooftop-lawn'],
    highlights: [
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaHome', 'A private lift to every floor'],
      ['FaFilm', 'A home theatre and a bar lounge'],
      ['FaLeaf', 'Rooftop terrace with a lawn, and a landscaped courtyard'],
      ['FaUtensils', 'A modular island kitchen with kitchenware'],
      ['FaWifi', 'Housekeeping and 300 Mbps Wi-Fi'],
      ['FaBolt', '100% power backup'],
      ['FaCar', 'Covered stilt parking for six cars'],
    ],
    faqs: [
      { question: 'Can I book just one room?', answer: 'Yes. Catarina\'s five ensuite suites can also be booked one at a time, by the night, the week or the month, for up to two adults and a child per room. See the rooms page or WhatsApp +91 88262 69690 with your dates.' },
      { question: 'Can I stay at Catarina for just one night?', answer: 'Yes. Catarina can be booked by the night, the week or the month.' },
      { question: 'What is inside the villa?', answer: 'Five ensuite bedrooms with walk-in closets, a private lift, a marble lobby, a formal living room, an eight-seat dining room, a modular island kitchen, a bar lounge, a home theatre, a private temple, a rooftop terrace with a lawn and a landscaped courtyard.' },
      { question: 'Is the villa shared with other guests?', answer: 'No. The whole villa goes to one family or group at a time.' },
      { question: 'What is included in the stay?', answer: 'Furniture, kitchenware and linen, housekeeping, 300 Mbps Wi-Fi, 100% power backup, utilities and maintenance.' },
      { question: 'Are pets allowed?', answer: 'Yes. Catarina is pet-friendly.' },
      { question: 'How much does a villa stay cost?', answer: 'We do not publish prices. The rate depends on the dates and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'christmas-party-villa-gurgaon',
    path: '/catarina/christmas-party-villa-gurgaon',
    metaTitle: 'Christmas Party Venue in Gurgaon 2026 | Private Villa | Catarina',
    metaDescription: 'Host Christmas 2026 at Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon: a family Christmas lunch, a party with friends or an office Christmas get-together for up to 20 guests.',
    breadcrumb: 'Christmas party',
    formPlan: 'party',
    formHeading: 'Check Availability for Christmas',
    guides: [
      ['christmas-party-villa-gurgaon-2026', 'Planning a Christmas party at a villa in Gurgaon'],
      ['office-year-end-party-gurgaon-small-team-ideas', 'Office Christmas or year-end party ideas'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Christmas Party', sub: 'Venue in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'dining',
    intro: {
      eyebrow: 'Christmas 2026',
      title: 'A Christmas Party <br /> in a House of Your Own',
      paragraphs: [
        'Christmas Day falls on a Friday this year, so it starts a long weekend. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, for a Christmas party of up to 20 guests. Have a family lunch at the eight-seat dining table, drinks in the bar lounge, time on the rooftop lawn in the winter sun, and a film in the home theatre.',
        'Book it for the day, or stay the night on Christmas Eve or over the weekend in the five ensuite bedrooms. It also works for a small office Christmas party or a Secret Santa with friends.',
        'Tell us the date, the number of guests and who is arranging the food and decorations. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book. December dates go fast, so WhatsApp +91 88262 69690 to check availability.',
      ],
    },
    occasions: [
      ['FaTree', 'Family Christmas', 'Christmas lunch or dinner with the whole family.'],
      ['FaGift', 'Secret Santa', 'A Christmas party with friends, with room for the gift exchange.'],
      ['FaBriefcase', 'Office Christmas party', 'A small team Christmas party away from the office.', '/catarina/corporate-offsite-venue-gurgaon'],
      ['FaMoon', 'Christmas Eve stay', 'Stay the night in one of five ensuite bedrooms.', '/catarina/luxury-villa-stay-gurugram'],
      ['FaFilm', 'Christmas movie night', 'A home theatre for the films you watch every year.'],
      ['FaGlassCheers', 'Then New Year\'s Eve', 'Book Catarina again for New Year\'s Eve.', '/catarina/new-year-party-villa-gurgaon'],
      ['FaSun', 'Christmas long weekend', 'Stay Friday 25 to Sunday 27 December, the whole villa or one room.', '/catarina/christmas-new-year-staycation-gurgaon'],
    ],
    photos: ['dining', 'living-room', 'bar-lounge', 'rooftop-lawn', 'staircase', 'bedroom-suite'],
    highlights: [
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaCocktail', 'A private bar lounge'],
      ['FaFilm', 'A home theatre'],
      ['FaLeaf', 'Rooftop terrace with a lawn, and a landscaped courtyard'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaHome', 'A private lift to every floor'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaPaw', 'Pets welcome'],
    ],
    faqs: [
      { question: 'Is Catarina available for Christmas 2026?', answer: 'WhatsApp +91 88262 69690 with your date (Christmas Eve, Christmas Day or the weekend after) and we will check availability.' },
      { question: 'How many guests can come to a Christmas party?', answer: 'Up to 20 guests.' },
      { question: 'Can we decorate the villa for Christmas?', answer: 'Tell us what you have in mind when you enquire and we will confirm what is allowed.' },
      { question: 'Can we stay overnight on Christmas Eve?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'Can a company book Catarina for an office Christmas party?', answer: 'Yes. Companies can book Catarina for the day and receive a GST invoice.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'villa-for-wedding-guests-gurgaon',
    path: '/catarina/villa-for-wedding-guests-gurgaon',
    metaTitle: 'Wedding Guest House & Villa in Gurgaon | 5 Ensuite Rooms',
    metaDescription: 'A wedding in Gurgaon this season? Book Catarina, a private 5 BHK villa in Sushant Lok 3, for out-of-town family by the night, with room for a roka, a mehendi or a family dinner.',
    breadcrumb: 'Wedding guests',
    formPlan: 'staycation',
    formHeading: 'Check Dates for the Wedding',
    guides: [
      ['wedding-guests-accommodation-villa-gurgaon', 'Where to put up out-of-town family for a wedding'],
      ['pre-wedding-shoot-roka-content-shoot-villa-gurgaon', 'Pre-wedding shoots, roka and content shoots'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Wedding Guests', sub: 'Villa in Gurgaon' },
    stat: { number: '5', label: 'ensuite bedrooms' },
    heroPhoto: 'living-room',
    intro: {
      eyebrow: 'Wedding season',
      title: 'One House for the Family <br /> Coming In for the Wedding',
      paragraphs: [
        'When family flies in for a wedding, hotel rooms spread them across the city. Catarina by Sandane Homes keeps them under one roof. It is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, and you can book it by the night for the wedding dates.',
        'There are five ensuite bedrooms with walk-in closets, and a private lift for elderly relatives. Family meals happen at the eight-seat dining room and island kitchen, and there is covered parking for six cars. One side of the family can get ready here, and come back to a house instead of a hotel corridor.',
        'Small functions are allowed too: a roka, a mehendi or a family dinner before the wedding, for up to 20 guests. Tell us the dates and the number of guests, and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaBed', 'Out-of-town family', 'Five ensuite bedrooms for relatives arriving for the wedding.'],
      ['FaHome', 'Elders welcome', 'A private lift to every floor.'],
      ['FaRing', 'Roka & mehendi', 'Small ceremonies at the villa.', '/catarina/events-gurgaon'],
      ['FaCamera', 'Getting ready & photos', 'Marble interiors and a curved glass staircase for photos.', '/catarina/events-gurgaon'],
      ['FaUtensils', 'Family meals', 'An eight-seat dining room and an island kitchen.'],
      ['FaPrayingHands', 'Private temple', 'A prayer room in the house.'],
    ],
    photos: ['living-room', 'bedroom-suite', 'walk-in-closet', 'staircase', 'dining', 'prayer-room'],
    highlights: [
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaHome', 'A private lift to every floor'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaPrayingHands', 'A private temple'],
      ['FaLeaf', 'Rooftop terrace with a lawn, and a landscaped courtyard'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaWifi', 'Housekeeping and 300 Mbps Wi-Fi'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      {question: "Can Catarina work as a guest house for wedding guests in Gurgaon?", answer: "Yes. Its five ensuite rooms can be booked together for the wedding family or one room at a time, by the night, in a private villa in Sushant Lok 3 (Sector 57)."},
      { question: 'Can I book just one room?', answer: 'Yes. Catarina\'s five ensuite suites can also be booked one at a time, by the night, the week or the month, for up to two adults and a child per room. See the rooms page or WhatsApp +91 88262 69690 with your dates.' },
      { question: 'Can we book Catarina for wedding guests?', answer: 'Yes. Book it by the night for the wedding dates, and the whole villa is yours, with no other guests.' },
      { question: 'Can we hold a roka or mehendi at the villa?', answer: 'Yes. Small ceremonies such as a roka or a mehendi are allowed, for up to 20 guests. Catarina is in a gated community, so we share the house rules on music and timings when you book.' },
      { question: 'Is there a lift for elderly relatives?', answer: 'Yes. Catarina has a private lift to every floor.' },
      { question: 'Is there parking for the family\'s cars?', answer: 'Yes. The villa has covered stilt parking for six cars.' },
      { question: 'Is there a prayer room?', answer: 'Yes. Catarina has a private temple.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the dates and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'family-get-together-venue-gurgaon',
    path: '/catarina/family-get-together-venue-gurgaon',
    metaTitle: 'Family Get-Together Venue in Gurgaon | Villa, Lift & Lawn',
    metaDescription: 'A family get-together or reunion in Gurgaon at a private 5 BHK villa: a lift for grandparents, a dining room, rooftop lawn and rooms to stay over. Up to 20 guests.',
    breadcrumb: 'Family get-together',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Get-Together',
    guides: [
      ['farewell-retirement-party-venue-gurgaon-guide', "Planning a farewell or retirement party"],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
      ['new-years-eve-with-family-and-kids-gurgaon-2026', 'New Year\'s Eve with family and kids'],
      ['nri-family-visit-gurgaon-villa-stay', 'Home for the holidays: why NRI families rent a villa'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Family Get-Together', sub: 'Venue in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'courtyard',
    intro: {
      eyebrow: 'Get-togethers & reunions',
      title: 'Everyone Together, <br /> in One House',
      paragraphs: [
        'A family get-together rarely fits in a flat, and a restaurant gives you a table for two hours. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, for up to 20 guests. There is a courtyard and a rooftop lawn for the children, a formal living room for the elders, and an eight-seat dining room.',
        'It works for a reunion with cousins, a school or college reunion, a parent\'s retirement, a homecoming for family back from abroad, or simply a Sunday lunch with everyone. A private lift takes grandparents to every floor.',
        'Book it for the day, or let the family stay the night in five ensuite bedrooms. Tell us the date and the number of guests, and we will confirm availability, the house rules and the price.',
      ],
    },
    occasions: [
      ['FaUsers', 'Family reunions', 'Cousins, aunts and uncles, all in one place.'],
      ['FaCrown', 'Retirements & milestones', 'A parent\'s retirement or a milestone birthday.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaSun', 'Homecomings', 'Family back from abroad for the holidays.', '/blog/nri-family-visit-gurgaon-villa-stay'],
      ['FaGlassCheers', 'School & college reunions', 'Old friends, a bar lounge and a rooftop lawn.'],
      ['FaUtensils', 'Sunday lunch', 'The eight-seat dining table and an island kitchen.'],
      ['FaBed', 'Stay over', 'Five ensuite bedrooms for anyone who wants to stay.', '/catarina/luxury-villa-stay-gurugram'],
    ],
    photos: ['courtyard', 'rooftop-lawn', 'living-room', 'dining', 'kitchen', 'bar-lounge'],
    highlights: [
      ['FaLeaf', 'Landscaped courtyard and rooftop lawn'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaHome', 'A private lift to every floor'],
      ['FaCocktail', 'A bar lounge and a home theatre'],
      ['FaBed', 'Five ensuite bedrooms'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaPaw', 'Pets welcome'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'Can we hold a family get-together at Catarina?', answer: 'Yes. Book it for the day for up to 20 guests, or stay the night.' },
      { question: 'Is it suitable for elderly relatives?', answer: 'Yes. Catarina has a private lift to every floor.' },
      { question: 'Can relatives stay overnight?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'Is there parking?', answer: 'Yes. The villa has covered stilt parking for six cars.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    "slug": "villa-on-rent-for-one-day-gurgaon",
    "path": "/catarina/villa-on-rent-for-one-day-gurgaon",
    "metaTitle": "Villa on Rent for One Day in Gurgaon | Day Booking | Catarina",
    "metaDescription": "Need a villa on rent for one day in Gurgaon? Book Catarina, a private 5 BHK villa in Sushant Lok 3, by the day for parties, functions and shoots, for up to 20 guests.",
    "breadcrumb": "Villa for one day",
    "formPlan": "party",
    "formHeading": "Check Availability for Your Date",
    "guides": [
      ['farmhouse-gurgaon-night-stay-checklist', 'What to check before booking a farmhouse'],
      [
        "villa-for-one-day-gurgaon-day-booking",
        "Booking a villa for the day"
      ],
      [
        "how-to-book-villa-gurugram-guide",
        "How to book a villa in Gurugram"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "One-Day Villa",
      "sub": "on Rent in Gurgaon"
    },
    "stat": {
      "number": "20",
      "label": "guests max"
    },
    "heroPhoto": "rooftop-lawn",
    "intro": {
      "eyebrow": "Day bookings",
      "title": "The Whole Villa, <br /> for the Day",
      "paragraphs": [
        "Not every plan needs an overnight stay. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, and you can book it for a single day: for a party, a family function, a shoot, a team day or a long lunch, for up to 20 guests.",
        "The whole house is yours for the booking: the marble lobby, the formal living room, the eight-seat dining room and island kitchen, the bar lounge, the home theatre, the courtyard and the rooftop lawn. Covered stilt parking takes six cars, and a private lift runs to every floor.",
        "If the day runs long, add the night: five ensuite bedrooms are ready upstairs. Tell us the date, the number of guests and what you are planning, and we will confirm availability, timings and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book."
      ]
    },
    "occasions": [
      [
        "FaBirthdayCake",
        "Day parties",
        "Birthdays, anniversaries and celebrations.",
        "/catarina/party-villa-gurgaon"
      ],
      [
        "FaPrayingHands",
        "Small ceremonies",
        "A roka, a puja or a naming ceremony, with a private temple.",
        "/catarina/roka-engagement-venue-gurgaon"
      ],
      [
        "FaCamera",
        "Shoots",
        "A different backdrop in every room.",
        "/catarina/shoot-location-villa-gurgaon"
      ],
      [
        "FaBriefcase",
        "Team days",
        "Offsites and workshops with 300 Mbps Wi-Fi.",
        "/catarina/corporate-offsite-venue-gurgaon"
      ],
      [
        "FaUtensils",
        "Long lunches",
        "Family lunches around an eight-seat dining table.",
        "/catarina/family-get-together-venue-gurgaon"
      ],
      [
        "FaBed",
        "Add the night",
        "Five ensuite bedrooms if anyone wants to stay.",
        "/catarina/luxury-villa-stay-gurugram"
      ]
    ],
    "photos": [
      "rooftop-lawn",
      "living-room",
      "dining",
      "bar-lounge",
      "courtyard",
      "staircase"
    ],
    "highlights": [
      [
        "FaLeaf",
        "Landscaped courtyard and rooftop lawn"
      ],
      [
        "FaUtensils",
        "An eight-seat dining room and a modular island kitchen"
      ],
      [
        "FaHome",
        "A private lift to every floor"
      ],
      [
        "FaCocktail",
        "A bar lounge and a home theatre"
      ],
      [
        "FaBed",
        "Five ensuite bedrooms"
      ],
      [
        "FaCar",
        "Covered stilt parking for six cars"
      ],
      [
        "FaPaw",
        "Pets welcome"
      ],
      [
        "FaBolt",
        "100% power backup"
      ]
    ],
    "faqs": [
      {
        "question": "Can I rent Catarina for just one day?",
        "answer": "Yes. Catarina can be booked for the day, for parties, functions, shoots and team days, for up to 20 guests."
      },
      {
        "question": "Is the whole villa ours for the day?",
        "answer": "Yes. The villa is booked by one group at a time, and nothing is shared."
      },
      {
        "question": "Can we stay the night after a day booking?",
        "answer": "Yes, if the night is free. Catarina has five ensuite bedrooms and can be booked by the night as well."
      },
      {
        "question": "What are the timings for a day booking?",
        "answer": "Timings depend on the date and your plan. We confirm them, along with the gated community's house rules on music and parking, when you book."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the date, the plan and the number of guests. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "house-party-place-gurgaon",
    "path": "/catarina/house-party-place-gurgaon",
    "metaTitle": "House for Party in Gurgaon | Private Villa, BYOB, 20 Guests",
    "metaDescription": "Need a house for a party in Gurgaon? Book Catarina, a private 5 BHK villa in Sushant Lok 3: bar lounge, home theatre, rooftop lawn, BYOB with no corkage. Up to 20 guests.",
    "breadcrumb": "House party",
    "formPlan": "party",
    "formHeading": "Check Availability for Your House Party",
    "guides": [
      [
        "house-party-villa-gurgaon-checklist",
        "Throwing a house party at a rented villa: the checklist"
      ],
      [
        "birthday-bachelor-party-villa-gurgaon-friends",
        "Birthday, bachelor & bachelorette parties"
      ],
      [
        "party-venue-gurugram-villa-vs-banquet-farmhouse",
        "Party venues in Gurugram: villa, banquet hall, farmhouse or restaurant?"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "House Party",
      "sub": "Place in Gurgaon"
    },
    "stat": {
      "number": "20",
      "label": "guests max"
    },
    "heroPhoto": "bar-lounge",
    "intro": {
      "eyebrow": "House parties",
      "title": "A House Party, <br /> Without Your House",
      "paragraphs": [
        "A house party is the best kind of party, until it is your flat: the neighbours, the furniture, and nowhere to put twenty people. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, that you can book for the evening, for up to 20 guests.",
        "There is a bar lounge with a counter and four stools, a home theatre for a movie or match night, a formal living room, an eight-seat dining room with an island kitchen, a landscaped courtyard and a rooftop lawn with a pergola. Housekeeping is included.",
        "Make it a sleepover with five ensuite bedrooms, or keep it to the evening. Tell us the date, the number of guests and your plans for food and music, and we will confirm availability, timings and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book."
      ]
    },
    "occasions": [
      [
        "FaGlassCheers",
        "Friends' nights",
        "Old friends, the bar lounge and the rooftop."
      ],
      [
        "FaFilm",
        "Movie & match nights",
        "A home theatre for the big game or a film."
      ],
      [
        "FaBirthdayCake",
        "Birthday house parties",
        "From a surprise party to a milestone birthday.",
        "/catarina/birthday-party-venue-gurgaon"
      ],
      [
        "FaCocktail",
        "Bachelor & bachelorette",
        "A private house for the night before.",
        "/catarina/bachelor-bachelorette-party-villa-gurgaon"
      ],
      [
        "FaMoon",
        "Festive nights",
        "Christmas, New Year's Eve and Lohri.",
        "/catarina/new-year-party-villa-gurgaon"
      ],
      [
        "FaBed",
        "Sleepovers",
        "Five ensuite bedrooms upstairs.",
        "/catarina/luxury-villa-stay-gurugram"
      ]
    ],
    "photos": [
      "bar-lounge",
      "living-room",
      "rooftop-lawn",
      "dining",
      "kitchen",
      "courtyard"
    ],
    "highlights": [
      [
        "FaLeaf",
        "Landscaped courtyard and rooftop lawn"
      ],
      [
        "FaUtensils",
        "An eight-seat dining room and a modular island kitchen"
      ],
      [
        "FaHome",
        "A private lift to every floor"
      ],
      [
        "FaCocktail",
        "A bar lounge and a home theatre"
      ],
      [
        "FaBed",
        "Five ensuite bedrooms"
      ],
      [
        "FaCar",
        "Covered stilt parking for six cars"
      ],
      [
        "FaPaw",
        "Pets welcome"
      ],
      [
        "FaBolt",
        "100% power backup"
      ]
    ],
    "faqs": [
      {"question": "Can we rent a house for a party in Gurgaon?", "answer": "Yes. Catarina is a whole 5 BHK house you can book by the day or the night for a house party of up to 20, with a bar lounge, home theatre and rooftop lawn."},
      {
        "question": "Can we have a house party at Catarina?",
        "answer": "Yes. Catarina can be booked for a house party of up to 20 guests, for the evening or with an overnight stay."
      },
      {
        "question": "Are there rules on music?",
        "answer": "Catarina is in a gated community, so there are house rules on music, timings and parking. We share them when you book."
      },
      {
        "question": "Is there a bar?",
        "answer": "There is a bar lounge with a counter and four stools. Tell us your plans for food and drinks when you enquire, and we will confirm what works."
      },
      {
        "question": "Is there parking for guests?",
        "answer": "The villa has covered stilt parking for six cars. Tell us how many cars to expect when you book."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the date, the plan and the number of guests. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "mehendi-sangeet-venue-gurgaon",
    "path": "/catarina/mehendi-sangeet-venue-gurgaon",
    "metaTitle": "Mehendi & Sangeet Venue in Gurgaon | Private Villa | Catarina",
    "metaDescription": "A mehendi or sangeet venue in Gurgaon for close family: Catarina, a private 5 BHK villa in Sushant Lok 3 with a courtyard, rooftop lawn and rooms, for up to 20.",
    "breadcrumb": "Mehendi & sangeet",
    "formPlan": "party",
    "formHeading": "Check Availability for Your Function",
    "guides": [
      [
        "mehendi-sangeet-villa-gurgaon-planning-guide",
        "Planning a mehendi or sangeet at a villa"
      ],
      [
        "wedding-guests-accommodation-villa-gurgaon",
        "Where to put up out-of-town family for a wedding"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "Mehendi & Sangeet",
      "sub": "Venue in Gurgaon"
    },
    "stat": {
      "number": "20",
      "label": "guests max"
    },
    "heroPhoto": "courtyard",
    "intro": {
      "eyebrow": "Pre-wedding functions",
      "title": "Close Family, <br /> One Private House",
      "paragraphs": [
        "Not every wedding function needs a banquet hall. For a mehendi with the women of the family, or a sangeet where cousins rehearse and perform for each other, Catarina by Sandane Homes gives you a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, for up to 20 guests.",
        "The landscaped courtyard and the rooftop lawn with its pergola suit a mehendi afternoon, and the formal living room and the double-height staircase with its chandelier make a backdrop for photographs. Five ensuite bedrooms mean the bride, the family or out-of-town relatives can stay the night and get ready in the same house the next morning.",
        "Tell us the function, the date and the number of guests, along with your plans for food, decor and music, and we will confirm availability, timings and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book."
      ]
    },
    "occasions": [
      [
        "FaLeaf",
        "Mehendi",
        "An afternoon in the courtyard or on the rooftop lawn."
      ],
      [
        "FaGlassCheers",
        "Sangeet & rehearsals",
        "Practise and perform for close family."
      ],
      [
        "FaRing",
        "Roka & engagement",
        "A small ceremony at home, with a private temple.",
        "/catarina/roka-engagement-venue-gurgaon"
      ],
      [
        "FaCamera",
        "Pre-wedding shoots",
        "A backdrop in every room.",
        "/catarina/shoot-location-villa-gurgaon"
      ],
      [
        "FaBed",
        "Getting ready",
        "Five ensuite bedrooms with walk-in closets."
      ],
      [
        "FaUsers",
        "Wedding guests",
        "Put up out-of-town family for the wedding week.",
        "/catarina/villa-for-wedding-guests-gurgaon"
      ]
    ],
    "photos": [
      "courtyard",
      "rooftop-lawn",
      "living-room",
      "staircase",
      "bedroom-suite",
      "walk-in-closet"
    ],
    "highlights": [
      [
        "FaLeaf",
        "Landscaped courtyard and rooftop lawn"
      ],
      [
        "FaUtensils",
        "An eight-seat dining room and a modular island kitchen"
      ],
      [
        "FaHome",
        "A private lift to every floor"
      ],
      [
        "FaCocktail",
        "A bar lounge and a home theatre"
      ],
      [
        "FaBed",
        "Five ensuite bedrooms"
      ],
      [
        "FaCar",
        "Covered stilt parking for six cars"
      ],
      [
        "FaPaw",
        "Pets welcome"
      ],
      [
        "FaBolt",
        "100% power backup"
      ]
    ],
    "faqs": [
      {
        "question": "Can we hold a mehendi or sangeet at Catarina?",
        "answer": "Yes, for close family and friends: up to 20 guests. Tell us the function and the date when you enquire."
      },
      {
        "question": "Can we do a haldi at the villa?",
        "answer": "Tell us when you enquire. We will confirm which spaces can be used for a haldi before you book."
      },
      {
        "question": "Can the family stay over?",
        "answer": "Yes. Catarina has five ensuite bedrooms and can be booked by the night."
      },
      {
        "question": "Can we bring our own decorator and caterer?",
        "answer": "Tell us who is arranging the food and decor when you book, and we will confirm what works in the villa."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the date, the plan and the number of guests. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "roka-engagement-venue-gurgaon",
    "path": "/catarina/roka-engagement-venue-gurgaon",
    "metaTitle": "Roka & Engagement Venue in Gurgaon | Private Villa | Catarina",
    "metaDescription": "A roka or small engagement ceremony at a private villa in Gurgaon: Catarina in Sushant Lok 3 has a private temple, living and dining rooms and a lawn, for up to 20.",
    "breadcrumb": "Roka & engagement",
    "formPlan": "party",
    "formHeading": "Check Availability for Your Ceremony",
    "guides": [
      [
        "pre-wedding-shoot-roka-content-shoot-villa-gurgaon",
        "Pre-wedding shoots, roka and content shoots"
      ],
      [
        "wedding-guests-accommodation-villa-gurgaon",
        "Where to put up out-of-town family for a wedding"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "Roka & Engagement",
      "sub": "Venue in Gurgaon"
    },
    "stat": {
      "number": "20",
      "label": "guests max"
    },
    "heroPhoto": "prayer-room",
    "intro": {
      "eyebrow": "Roka, sagai & small ceremonies",
      "title": "Two Families, <br /> One Quiet House",
      "paragraphs": [
        "A roka or a small engagement is a meeting of two families, and it should feel like a home, not a hall. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, for up to 20 guests.",
        "There is a private temple with a backlit carved panel for the puja, a light-filled formal living room for the ceremony, an eight-seat dining room and island kitchen for the meal, and a courtyard and rooftop lawn for photographs. A private lift takes grandparents to every floor, and covered stilt parking takes six cars.",
        "It also suits a sagai, a chunni ceremony, a naming ceremony or a family puja. Tell us the ceremony, the date and the number of guests, and we will confirm availability, timings and the price."
      ]
    },
    "occasions": [
      [
        "FaRing",
        "Roka & sagai",
        "The families meet and the match is made official."
      ],
      [
        "FaPrayingHands",
        "Pujas & ceremonies",
        "A private temple in the house."
      ],
      [
        "FaBaby",
        "Naming ceremonies",
        "Welcome the newest member of the family.",
        "/catarina/baby-shower-venue-gurgaon"
      ],
      [
        "FaHeart",
        "Anniversaries",
        "A milestone anniversary with close family.",
        "/catarina/anniversary-party-venue-gurgaon"
      ],
      [
        "FaUtensils",
        "Family lunch",
        "An eight-seat dining room and an island kitchen."
      ],
      [
        "FaCamera",
        "Photographs",
        "The staircase, the courtyard and the rooftop lawn.",
        "/catarina/shoot-location-villa-gurgaon"
      ]
    ],
    "photos": [
      "prayer-room",
      "living-room",
      "dining",
      "staircase",
      "courtyard",
      "rooftop-lawn"
    ],
    "highlights": [
      [
        "FaLeaf",
        "Landscaped courtyard and rooftop lawn"
      ],
      [
        "FaUtensils",
        "An eight-seat dining room and a modular island kitchen"
      ],
      [
        "FaHome",
        "A private lift to every floor"
      ],
      [
        "FaCocktail",
        "A bar lounge and a home theatre"
      ],
      [
        "FaBed",
        "Five ensuite bedrooms"
      ],
      [
        "FaCar",
        "Covered stilt parking for six cars"
      ],
      [
        "FaPaw",
        "Pets welcome"
      ],
      [
        "FaBolt",
        "100% power backup"
      ]
    ],
    "faqs": [
      {
        "question": "Can we hold a roka ceremony at Catarina?",
        "answer": "Yes. Catarina is booked for small ceremonies such as a roka or an engagement, for up to 20 guests."
      },
      {
        "question": "Is there a place for the puja?",
        "answer": "Yes. The villa has a private temple."
      },
      {
        "question": "Is it suitable for elderly guests?",
        "answer": "Yes. Catarina has a private lift to every floor."
      },
      {
        "question": "Can we arrange our own pandit, food and decor?",
        "answer": "Tell us your arrangements when you book, and we will confirm what works in the villa."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the date, the plan and the number of guests. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "shoot-location-villa-gurgaon",
    "path": "/catarina/shoot-location-villa-gurgaon",
    "metaTitle": "Villa Shoot Location in Gurgaon | Photo & Video Shoots | Catarina",
    "metaDescription": "A shoot location in Gurgaon: Catarina, a 6,000 sq ft villa in Sushant Lok 3 with a marble lobby, chandelier staircase, bar lounge and rooftop lawn. Book by the day.",
    "breadcrumb": "Shoot location",
    "formPlan": "shoot",
    "formHeading": "Check Availability for Your Shoot",
    "guides": [
      [
        "pre-wedding-shoot-roka-content-shoot-villa-gurgaon",
        "Pre-wedding shoots, roka and content shoots"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "Villa Shoot Location",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "6,000",
      "label": "sq ft"
    },
    "heroPhoto": "staircase",
    "intro": {
      "eyebrow": "Photo, video & content shoots",
      "title": "A Different Backdrop <br /> in Every Room",
      "paragraphs": [
        "Catarina by Sandane Homes is a villa of about 6,000 sq ft in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, booked by the day for photo, video and content shoots.",
        "The marble lobby has a backlit feature wall, and the double-height stairwell has a curved glass balustrade and a cascading chandelier. There is a light-filled living room with a statement stone wall, a bar lounge with arched, lit shelves, an island kitchen, ensuite bedrooms with sculpted feature walls and walk-in closets, a private temple, a landscaped courtyard and a rooftop lawn with a pergola.",
        "It suits pre-wedding and couple shoots, fashion and product shoots, brand and social media content, interiors and lifestyle shoots, and short films. Covered stilt parking takes six cars, and there is 100% power backup. Tell us the shoot, the crew size and the date, and we will confirm availability, timings and the price."
      ]
    },
    "occasions": [
      [
        "FaCamera",
        "Pre-wedding & couple shoots",
        "Staircase, courtyard and rooftop backdrops."
      ],
      [
        "FaFilm",
        "Short films & music videos",
        "A furnished villa, ready to shoot."
      ],
      [
        "FaCrown",
        "Fashion & product shoots",
        "Marble, stone walls and designer lighting."
      ],
      [
        "FaLaptop",
        "Brand & social content",
        "Reels, campaigns and creator shoots."
      ],
      [
        "FaHome",
        "Interiors & lifestyle",
        "A fully furnished family home."
      ],
      [
        "FaBed",
        "Hair & wardrobe",
        "Ensuite bedrooms with walk-in closets."
      ]
    ],
    "photos": [
      "staircase",
      "living-foyer",
      "living-room",
      "bar-lounge",
      "bedroom-suite",
      "rooftop-lawn"
    ],
    "highlights": [
      [
        "FaCamera",
        "Marble lobby, chandelier staircase and stone feature walls"
      ],
      [
        "FaCocktail",
        "A bar lounge with lit, arched shelves"
      ],
      [
        "FaUtensils",
        "A modular island kitchen and dining room"
      ],
      [
        "FaBed",
        "Five ensuite bedrooms with walk-in closets"
      ],
      [
        "FaLeaf",
        "Landscaped courtyard and rooftop lawn"
      ],
      [
        "FaPrayingHands",
        "A private temple"
      ],
      [
        "FaCar",
        "Covered stilt parking for six cars"
      ],
      [
        "FaBolt",
        "100% power backup"
      ]
    ],
    "faqs": [
      {
        "question": "Can we shoot at Catarina?",
        "answer": "Yes. Catarina is booked by the day for photo, video and content shoots."
      },
      {
        "question": "How big can the crew be?",
        "answer": "Up to 20 people, cast and crew together. Tell us your numbers when you enquire."
      },
      {
        "question": "Is there power backup for lights and equipment?",
        "answer": "The villa has 100% power backup. Tell us your lighting and equipment plan when you enquire, and we will confirm what works."
      },
      {
        "question": "Is there parking for crew vehicles?",
        "answer": "The villa has covered stilt parking for six cars. Tell us how many vehicles to expect when you book."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the date, the plan and the number of guests. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "group-stay-gurgaon",
    "path": "/catarina/group-stay-gurgaon",
    "metaTitle": "Group Stay in Gurgaon | 5 Ensuite Rooms in a Private Villa",
    "metaDescription": "A place for a group to stay together in Gurgaon: a private 5 BHK villa in Sushant Lok 3 with five ensuite rooms, a kitchen and a rooftop lawn. By the night or month.",
    "breadcrumb": "Group stay",
    "formPlan": "staycation",
    "formHeading": "Check Availability for Your Group",
    "guides": [
      [
        "group-stay-gurgaon-hotel-vs-villa",
        "Staying together in Gurgaon: hotel rooms or a private villa?"
      ],
      [
        "nri-family-visit-gurgaon-villa-stay",
        "Home for the holidays: why NRI families rent a villa"
      ],
      [
        "family-staycation-villa-gurgaon-weekend",
        "A family staycation in Gurgaon"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "Group Stay",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "5",
      "label": "ensuite bedrooms"
    },
    "heroPhoto": "living-room",
    "intro": {
      "eyebrow": "Groups, families & teams",
      "title": "Stay Together, <br /> Not Down a Corridor",
      "paragraphs": [
        "Booking five hotel rooms splits a group down a corridor, with nowhere to sit together. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with five ensuite bedrooms around shared living spaces, booked by the night or by the month.",
        "Each bedroom has its own bathroom and walk-in closet. Downstairs there is a formal living room, an eight-seat dining room, a modular island kitchen with kitchenware, a bar lounge and a home theatre; outside, a courtyard and a rooftop lawn. A private lift runs to every floor, covered stilt parking takes six cars, and housekeeping, 300 Mbps Wi-Fi and full power backup are included.",
        "It suits families travelling together, friends in town for a wedding or a reunion, NRI families home for the holidays, and company teams on a visit. Tell us the dates and how many of you will sleep over, and we will confirm the arrangement, availability and the price."
      ]
    },
    "occasions": [
      [
        "FaUsers",
        "Families travelling together",
        "Grandparents to grandchildren, under one roof."
      ],
      [
        "FaRing",
        "Wedding groups",
        "Friends and family in town for the wedding.",
        "/catarina/villa-for-wedding-guests-gurgaon"
      ],
      [
        "FaSun",
        "NRI family visits",
        "Home for the holidays, all together.",
        "/blog/nri-family-visit-gurgaon-villa-stay"
      ],
      [
        "FaBriefcase",
        "Visiting teams",
        "A house for the team, with Wi-Fi and a GST invoice.",
        "/catarina/corporate-offsite-venue-gurgaon"
      ],
      [
        "FaGlassCheers",
        "Friends' trips",
        "A weekend with the people you grew up with."
      ],
      [
        "FaPaw",
        "With pets",
        "Pets are welcome.",
        "/catarina/pet-friendly-villa-gurgaon"
      ]
    ],
    "photos": [
      "living-room",
      "bedroom-suite",
      "dining",
      "kitchen",
      "rooftop-lawn",
      "courtyard"
    ],
    "highlights": [
      [
        "FaBed",
        "Five ensuite bedrooms with walk-in closets"
      ],
      [
        "FaUtensils",
        "A modular island kitchen with kitchenware"
      ],
      [
        "FaHome",
        "A private lift to every floor"
      ],
      [
        "FaFilm",
        "A home theatre and a bar lounge"
      ],
      [
        "FaLeaf",
        "Courtyard and rooftop lawn"
      ],
      [
        "FaCar",
        "Covered stilt parking for six cars"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaPaw",
        "Pets welcome"
      ]
    ],
    "faqs": [
      {
        "question": "Can I book just one room?",
        "answer": "Yes. Catarina's five ensuite suites can also be booked one at a time, by the night, the week or the month, for up to two adults and a child per room. See the rooms page or WhatsApp +91 88262 69690 with your dates."
      },
      {
        "question": "How many people can stay at Catarina?",
        "answer": "Catarina has five ensuite bedrooms, and the villa takes up to 20 guests in all. Tell us how many will sleep over and we will confirm the arrangement."
      },
      {
        "question": "Can we cook?",
        "answer": "Yes. There is a modular island kitchen with kitchenware, and an eight-seat dining room."
      },
      {
        "question": "Can we book for a month?",
        "answer": "Yes. Catarina can be booked by the night or by the month."
      },
      {
        "question": "Do you issue GST invoices for company groups?",
        "answer": "Yes. We invoice companies with GST."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the date, the plan and the number of guests. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    slug: 'private-theatre-party-gurgaon',
    path: '/catarina/private-theatre-party-gurgaon',
    metaTitle: 'Private Theatre in Gurgaon for Birthday & Movie Screening',
    metaDescription: 'A private theatre for a birthday or movie screening in Gurgaon, with a whole villa around it: home theatre, bar lounge and rooftop lawn for up to 20. Day or overnight.',
    breadcrumb: 'Private theatre party',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Movie Night',
    guides: [
      ['birthday-bachelor-party-villa-gurgaon-friends', 'Planning a birthday, bachelor or bachelorette party'],
      ['couple-staycation-gurgaon-private-villa', 'A couple staycation for two'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Private Theatre', sub: 'Celebration in Gurgaon' },
    stat: { number: '5', label: 'ensuite bedrooms to stay over' },
    heroPhoto: 'living-room',
    intro: {
      eyebrow: 'Movie nights & screenings',
      title: 'A Private Theatre, <br /> and a Whole Villa Around It',
      paragraphs: [
        'Booking a private theatre for a birthday or an anniversary in Gurgaon usually gets you a screening room for a few hours. Catarina by Sandane Homes gives you a home theatre inside a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road: the film, then dinner at the eight-seat table, drinks at the bar lounge and the rooftop lawn, with no one else in the house.',
        'It suits a surprise movie night for a partner, a birthday with friends, an anniversary screening of your wedding film, a match night, or a family movie marathon with the children. Tell us your group size and what you want to watch, and we will confirm the theatre set-up, availability and the price.',
        'Book it for the day, or stay the night: Catarina has five ensuite bedrooms and takes up to 20 guests in all.',
      ],
    },
    occasions: [
      ['FaBirthdayCake', 'Birthday movie nights', 'A film, a cake and the whole house for your friends.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaHeart', 'Anniversaries & date nights', 'Your wedding film on the big screen, then dinner for two.', '/catarina/anniversary-party-venue-gurgaon'],
      ['FaGift', 'Surprise screenings', 'Everyone hidden in the theatre when they walk in.', '/catarina/surprise-party-venue-gurgaon'],
      ['FaUsers', 'Match nights', 'The big game with your group, and the bar lounge at half-time.', '/catarina/ipl-screening-party-gurgaon'],
      ['FaFilm', 'Family movie marathons', 'A weekend of films with the children, and bedrooms to sleep in.', '/catarina/staycation-gurgaon'],
      ['FaCocktail', 'Bachelor & bachelorette', 'A film, a bar and a rooftop, in a house of your own.', '/catarina/bachelor-bachelorette-party-villa-gurgaon'],
    ],
    photos: ['living-room', 'bar-lounge', 'dining', 'rooftop-lawn', 'bedroom-suite', 'staircase'],
    highlights: [
      ['FaFilm', 'A home theatre inside the villa'],
      ['FaCocktail', 'A bar lounge with stools and display shelves'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaLeaf', 'Rooftop lawn and landscaped courtyard'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBolt', '100% power backup, so the film never stops'],
      ['FaWifi', '300 Mbps Wi-Fi'],
    ],
    faqs: [
      { question: 'Can we hold a private movie screening in Gurgaon at Catarina?', answer: 'Yes. Catarina has a home theatre, so you can screen a film, a match or a birthday video for your group, with the bar lounge and rooftop lawn for the rest of the party. Bring the film or stream it; ask us about the setup when you book.' },
      { question: 'Is this a good private theatre for a birthday celebration in Gurgaon?', answer: 'Yes. Unlike a theatre booked by the hour, you get the whole villa: the theatre for the film or the surprise video, then cake on the rooftop and rooms to stay over. Up to 20 guests.' },
      { question: 'Does Catarina have a private theatre?', answer: 'Yes. Catarina has a home theatre, and when you book, the whole villa is yours: the theatre, the bar lounge, the dining room, the rooftop lawn and five ensuite bedrooms.' },
      { question: 'How many people can watch together?', answer: 'Catarina takes up to 20 guests in all. Tell us your group size and we will confirm the theatre seating for your booking.' },
      { question: 'Can we celebrate a birthday or anniversary in the theatre?', answer: 'Yes. Birthdays, anniversaries and surprise parties are allowed. Tell us the date, the occasion and the number of guests when you enquire.' },
      { question: 'Can we book it just for a few hours?', answer: 'Catarina can be booked for the day with no overnight stay, or by the night. Tell us the hours you need and we will confirm.' },
      { question: 'How is this different from a private theatre in a mall?', answer: 'A screening room gives you the film for a slot. At Catarina you have a whole private villa for the day or the night: the film, then dinner, drinks, the rooftop and bedrooms if anyone wants to stay.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the hours and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'surprise-party-venue-gurgaon',
    path: '/catarina/surprise-party-venue-gurgaon',
    metaTitle: 'Surprise Party Venue in Gurgaon | Private Villa | Catarina',
    metaDescription: 'A surprise party place in Gurgaon where you have the whole house: Catarina, a private 5 BHK villa in Sushant Lok 3, for surprise birthdays, anniversaries and proposals. Up to 20 guests.',
    breadcrumb: 'Surprise party',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Surprise',
    guides: [
      ['house-party-villa-gurgaon-checklist', 'Throwing a house party at a rented villa: the checklist'],
      ['birthday-bachelor-party-villa-gurgaon-friends', 'Planning a birthday, bachelor or bachelorette party'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Surprise Party', sub: 'Venue in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'staircase',
    intro: {
      eyebrow: 'Surprises',
      title: 'They Walk In. <br /> The Whole House Is Waiting.',
      paragraphs: [
        'A surprise needs a place they have never seen and no one else in it. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road: a marble lobby and a double-height staircase for the moment they walk in, a rooftop lawn and a bar lounge for the party after.',
        'Surprise birthdays, surprise anniversaries, a proposal, a welcome home for someone back from abroad, or a send-off before a big move. Your guests arrive first and park in the covered stilt parking for six cars, so nothing gives it away.',
        'Tell us the date, the number of guests and when you need to get in to set up, and we will confirm availability, timings and the price. Catarina is in a gated community, so we share the house rules on music and parking when you book.',
      ],
    },
    occasions: [
      ['FaBirthdayCake', 'Surprise birthdays', 'Milestone birthdays they will not see coming.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaHeart', 'Surprise anniversaries', 'Their parents\' anniversary, or your own.', '/catarina/anniversary-party-venue-gurgaon'],
      ['FaRing', 'Proposals', 'A rooftop lawn and a quiet house for the question.', '/catarina/roka-engagement-venue-gurgaon'],
      ['FaSun', 'Welcome home', 'Family or friends back from abroad.', '/catarina/family-get-together-venue-gurgaon'],
      ['FaFilm', 'Surprise screenings', 'Everyone waiting in the home theatre.', '/catarina/private-theatre-party-gurgaon'],
      ['FaBed', 'Then stay over', 'Five ensuite bedrooms for the night.', '/catarina/staycation-gurgaon'],
    ],
    photos: ['staircase', 'living-foyer', 'rooftop-lawn', 'bar-lounge', 'living-room', 'dining'],
    highlights: [
      ['FaHome', 'A marble lobby and a double-height staircase for the reveal'],
      ['FaLeaf', 'Rooftop lawn with a pergola, and a landscaped courtyard'],
      ['FaCocktail', 'A bar lounge with stools and display shelves'],
      ['FaFilm', 'A home theatre'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaPaw', 'Pets welcome'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'Can we throw a surprise party at Catarina?', answer: 'Yes. Surprise birthdays, anniversaries and other celebrations are allowed. Tell us the date, the number of guests and the occasion.' },
      { question: 'Can we get in early to set up?', answer: 'Tell us when you need to arrive to set up, and whether a decorator is coming, and we will confirm the timings for your booking.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests.' },
      { question: 'Where do guests park so the surprise isn\'t spoiled?', answer: 'The villa has covered stilt parking for six cars. Tell us how many cars are coming and we will share the parking rules of the gated community.' },
      { question: 'Can the guest of honour stay the night?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'party-villa-delhi-ncr',
    path: '/catarina/party-villa-delhi-ncr',
    metaTitle: 'Party Villa in Delhi NCR for 20 Guests | BYOB, No Corkage',
    metaDescription: 'A party villa in Delhi NCR, near Golf Course Road, Gurugram: rooftop lawn, bar lounge, home theatre and five rooms to stay over. Up to 20 guests, by the day or night.',
    breadcrumb: 'Party villa in Delhi NCR',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Party',
    guides: [
      ['party-venue-gurugram-villa-vs-banquet-farmhouse', 'Party venues in Gurugram: villa, banquet hall, farmhouse or restaurant?'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Party Villa', sub: 'in Delhi NCR' },
    stat: { number: '6,000', label: 'sq ft private villa' },
    heroPhoto: 'rooftop-lawn',
    intro: {
      eyebrow: 'Delhi NCR',
      title: 'A Party Villa in the City, <br /> Not Out on the Highway',
      paragraphs: [
        'Most party villas and farmhouses around Delhi NCR are out on the edges, which means a long drive home or a night somewhere basic. Catarina by Sandane Homes is a 5 BHK villa inside Gurugram, in a gated community in Sushant Lok 3 (Sector 57), near Golf Course Road, for guests coming from Delhi, Gurugram and the rest of NCR.',
        'The whole house is yours: a rooftop terrace with a lawn and pergola, a bar lounge, a home theatre, a formal living and dining room and a landscaped courtyard, with covered stilt parking for six cars. Birthdays, anniversaries, kitty parties, bachelor and bachelorette nights, Christmas and New Year\'s Eve.',
        'Book it for the day if everyone is driving home, or stay over in five ensuite bedrooms. Tell us the date, the number of guests and the occasion, and we will confirm availability, timings and the price.',
      ],
    },
    occasions: [
      ['FaBirthdayCake', 'Birthdays', 'From milestone birthdays to a child\'s party on the lawn.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaCocktail', 'Bachelor & bachelorette', 'A villa of your own for the last night out.', '/catarina/bachelor-bachelorette-party-villa-gurgaon'],
      ['FaGlassCheers', 'House & kitty parties', 'A bar lounge and a rooftop lawn.', '/catarina/house-party-place-gurgaon'],
      ['FaTree', 'Christmas & New Year', 'Christmas parties and New Year\'s Eve.', '/catarina/new-year-party-villa-gurgaon'],
      ['FaRing', 'Roka, mehendi & sangeet', 'Small family functions at home.', '/catarina/mehendi-sangeet-venue-gurgaon'],
      ['FaHome', 'Instead of a farmhouse', 'The farmhouse party, without the drive.', '/catarina/farmhouse-alternative-gurgaon'],
    ],
    photos: ['rooftop-lawn', 'bar-lounge', 'living-room', 'dining', 'courtyard', 'stilt-parking'],
    highlights: [
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola, and a landscaped courtyard'],
      ['FaCocktail', 'A private bar lounge'],
      ['FaFilm', 'A home theatre'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaPaw', 'Pets welcome'],
      ['FaBolt', '100% power backup and 300 Mbps Wi-Fi'],
    ],
    faqs: [
      { question: 'Where is Catarina?', answer: 'In a gated community in Sushant Lok 3 (Sector 57), Gurugram, near Golf Course Road. We share the exact location and the Google Maps link when you book.' },
      { question: 'Can guests come from Delhi for a party?', answer: 'Yes. Guests come from Delhi, Gurugram and the rest of NCR. Tell us how many cars are coming: the villa has covered stilt parking for six, and we share the gated community\'s parking rules.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests.' },
      { question: 'Is it a farmhouse?', answer: 'No. Catarina is a 5 BHK villa of about 6,000 sq ft inside the city, with a rooftop lawn, a courtyard, a bar lounge and a home theatre, rather than open farmland on the outskirts.' },
      { question: 'Can we stay overnight?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the number of guests and the occasion. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'staycation-near-delhi',
    path: '/catarina/staycation-near-delhi',
    metaTitle: 'Staycation Near Delhi | Private 5 BHK Villa in Gurugram | Catarina',
    metaDescription: 'A staycation near Delhi without the long drive: Catarina, a private 5 BHK villa in Sushant Lok 3, Gurugram, with a rooftop lawn, home theatre and five ensuite bedrooms. For families and friends, by the night.',
    breadcrumb: 'Staycation near Delhi',
    formPlan: 'staycation',
    formHeading: 'Check Availability for Your Staycation',
    guides: [
      ['family-staycation-villa-gurgaon-weekend', 'A family staycation in Gurgaon'],
      ['group-stay-gurgaon-hotel-vs-villa', 'Staying together in Gurgaon: hotel rooms or a villa?'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Staycation', sub: 'Near Delhi' },
    stat: { number: '5', label: 'ensuite bedrooms' },
    heroPhoto: 'bedroom-suite',
    intro: {
      eyebrow: 'Weekends away, close to home',
      title: 'A Weekend Away, <br /> Without the Drive',
      paragraphs: [
        'A weekend in the hills means hours on the road each way. Catarina by Sandane Homes is a private 5 BHK villa in Gurugram, in a gated community in Sushant Lok 3 (Sector 57), near Golf Course Road: close enough to Delhi that the weekend starts on Friday evening, not on Saturday afternoon.',
        'The whole house is yours: five ensuite bedrooms with walk-in closets, a rooftop lawn, a landscaped courtyard, a home theatre, a bar lounge and an island kitchen. Bring the family, a group of friends or the dog.',
        'Book it by the night. Planning around a holiday? See every long weekend of 2027, with the leave to take, and check Catarina for those dates.',
      ],
    },
    occasions: [
      ['FaUsers', 'Family weekends', 'Grandparents, parents and children under one roof, with a lift to every floor.', '/catarina/family-get-together-venue-gurgaon'],
      ['FaGlassCheers', 'Friends\' weekends', 'A group stay with a bar lounge and a rooftop.', '/catarina/group-stay-gurgaon'],
      ['FaHeart', 'Couples', 'A quiet house for an anniversary.', '/catarina/anniversary-party-venue-gurgaon'],
      ['FaPaw', 'With the dog', 'Pets are welcome.', '/catarina/pet-friendly-villa-gurgaon'],
      ['FaSun', 'Long weekends 2027', 'Every break of the year, and the leave to take.', '/catarina/long-weekends-2027'],
      ['FaFilm', 'Movie nights', 'A home theatre for the evenings.', '/catarina/private-theatre-party-gurgaon'],
    ],
    photos: ['bedroom-suite', 'rooftop-lawn', 'living-room', 'kitchen', 'courtyard', 'walk-in-closet'],
    highlights: [
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaLeaf', 'Rooftop lawn and landscaped courtyard'],
      ['FaFilm', 'A home theatre and a bar lounge'],
      ['FaUtensils', 'A modular island kitchen with kitchenware'],
      ['FaHome', 'A private lift to every floor'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaPaw', 'Pets welcome'],
      ['FaWifi', '300 Mbps Wi-Fi and 100% power backup'],
    ],
    faqs: [
      { question: 'Where is Catarina?', answer: 'In a gated community in Sushant Lok 3 (Sector 57), Gurugram, near Golf Course Road. We share the exact location when you book.' },
      { question: 'Can we book Catarina for one night?', answer: 'Yes. Catarina can be booked by the night, by the day or by the month.' },
      { question: 'How many people can stay?', answer: 'Catarina has five ensuite bedrooms and takes up to 20 guests in all. Tell us how many will sleep over and we will confirm the arrangement.' },
      { question: 'Can we bring our dog?', answer: 'Yes. Pets are welcome.' },
      { question: 'Can we cook?', answer: 'Yes. There is a modular island kitchen with kitchenware, and an eight-seat dining room.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'small-party-venue-gurgaon',
    path: '/catarina/small-party-venue-gurgaon',
    metaTitle: 'Small Party Venue in Gurgaon for 10 to 20 Guests | Catarina',
    metaDescription: 'A small party venue in Gurgaon for 10 to 20 guests: Catarina, a private 5 BHK villa in Sushant Lok 3 near Golf Course Road, with a rooftop lawn, bar lounge and home theatre. By the day or overnight.',
    breadcrumb: 'Small party venue',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Party',
    guides: [
      ['house-party-villa-gurgaon-checklist', 'A checklist for a house party in a villa'],
      ['party-venue-gurugram-villa-vs-banquet-farmhouse', 'Party venues in Gurugram: villa, banquet hall, farmhouse or restaurant?'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Small Party Venue', sub: 'in Gurgaon' },
    stat: { number: '20', label: 'guests at most' },
    heroPhoto: 'living-room',
    intro: {
      eyebrow: 'Parties for 10 to 20 people',
      title: 'Too Many for Your Flat, <br /> Too Few for a Banquet Hall',
      paragraphs: [
        'Ten to twenty guests is the awkward size in Gurgaon. A flat feels cramped, a restaurant gives you a long table for two hours, and a banquet hall is built for two hundred. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, sized for exactly this: a party that still feels like a house party.',
        'The whole villa is yours, with no other guests: a formal living room, an eight-seat dining room, a bar lounge, a home theatre, a landscaped courtyard and a rooftop lawn, with covered stilt parking for six cars. Birthdays, anniversaries, kitty parties, get-togethers with old friends and family dinners.',
        'Book it for the day, or stay the night in five ensuite bedrooms. Tell us the date, the number of guests and the occasion, and we will confirm availability, the house rules and the price.',
      ],
    },
    occasions: [
      ['FaBirthdayCake', 'Birthdays', 'A birthday for close friends and family, with room to sit together.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaHeart', 'Anniversaries', 'Dinner for the family and a toast on the rooftop.', '/catarina/anniversary-party-venue-gurgaon'],
      ['FaGlassCheers', 'Kitty parties', 'The whole group in a living room, not a corner table.', '/catarina/kitty-party-venue-gurgaon'],
      ['FaGift', 'Surprise parties', 'Everyone in place before the guest of honour walks in.', '/catarina/surprise-party-venue-gurgaon'],
      ['FaUsers', 'Reunions', 'Old friends together for the day, or the weekend.', '/catarina/reunion-venue-gurgaon'],
      ['FaFilm', 'Movie nights', 'A film in the home theatre, then dinner.', '/catarina/private-theatre-party-gurgaon'],
    ],
    photos: ['living-room', 'dining', 'bar-lounge', 'rooftop-lawn', 'courtyard', 'kitchen'],
    highlights: [
      ['FaHome', 'The whole 5 BHK villa, with no other guests'],
      ['FaUsers', 'Up to 20 guests'],
      ['FaCocktail', 'A bar lounge and a home theatre'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaLeaf', 'Rooftop lawn and landscaped courtyard'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'Is Catarina good for a small party of 10 to 20 people?', answer: 'Yes. Catarina is a private 5 BHK villa that takes up to 20 guests, so a group of 10 to 20 has the living room, dining room, bar lounge, home theatre and rooftop lawn to itself.' },
      { question: 'Is the venue shared with other groups?', answer: 'No. When you book Catarina, the whole villa is yours.' },
      { question: 'Can we book it for just the day?', answer: 'Yes. Catarina can be booked for the day with no overnight stay, or by the night.' },
      { question: 'Where is it?', answer: 'In a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. We share the exact location when you book.' },
      { question: 'Is there parking for guests?', answer: 'Catarina has covered stilt parking for six cars. Tell us how many cars are coming and we will share the gated community\'s parking rules.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the number of guests and the occasion. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'rooftop-party-venue-gurgaon',
    path: '/catarina/rooftop-party-venue-gurgaon',
    metaTitle: 'Rooftop Villa in Gurgaon for Parties | Lawn & Pergola',
    metaDescription: 'A rooftop villa in Gurgaon: Catarina\'s rooftop lawn and pergola, with a whole 5 BHK house below, in Sushant Lok 3 near Golf Course Road. Up to 20 guests, day or night.',
    breadcrumb: 'Rooftop party venue',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Rooftop Party',
    guides: [
      ['party-venue-gurugram-villa-vs-banquet-farmhouse', 'Party venues in Gurugram: villa, banquet hall, farmhouse or restaurant?'],
      ['birthday-bachelor-party-villa-gurgaon-friends', 'Planning a birthday, bachelor or bachelorette party'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Rooftop Party Venue', sub: 'in Gurgaon' },
    stat: { number: '6,000', label: 'sq ft villa below the rooftop' },
    heroPhoto: 'rooftop-lawn',
    intro: {
      eyebrow: 'A rooftop of your own',
      title: 'A Private Rooftop, <br /> With a Whole Villa Below It',
      paragraphs: [
        'Rooftop bars in Gurgaon are great until you want the rooftop to yourselves. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, with a rooftop terrace, a lawn and a pergola that only your group uses.',
        'When the evening cools down, the party moves indoors: a bar lounge, a home theatre, a formal living room and an eight-seat dining room, with a private lift between the floors and a landscaped courtyard at ground level. Birthdays, cocktail evenings, anniversaries, bachelor and bachelorette nights, and winter afternoons in the sun.',
        'Book it for the day, or stay the night in five ensuite bedrooms, for up to 20 guests. Tell us the date and the occasion, and we will confirm availability, the house rules on music and timings, and the price.',
      ],
    },
    occasions: [
      ['FaBirthdayCake', 'Rooftop birthdays', 'Cake on the lawn, then the bar lounge downstairs.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaCocktail', 'Cocktail evenings', 'Drinks on the terrace with your own group.', '/catarina/house-party-place-gurgaon'],
      ['FaCrown', 'Bachelor & bachelorette', 'A rooftop and a villa for the last night out.', '/catarina/bachelor-bachelorette-party-villa-gurgaon'],
      ['FaHeart', 'Anniversaries', 'Dinner for two, or for the whole family, under the pergola.', '/catarina/anniversary-party-venue-gurgaon'],
      ['FaFire', 'Lohri & winter parties', 'A winter evening on the terrace.', '/catarina/lohri-party-venue-gurgaon'],
      ['FaSun', 'Winter afternoons', 'Lunch in the sun on the rooftop lawn.', '/catarina/family-get-together-venue-gurgaon'],
    ],
    photos: ['rooftop-lawn', 'bar-lounge', 'courtyard', 'living-room', 'dining', 'staircase'],
    highlights: [
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaCocktail', 'A bar lounge with stools and display shelves'],
      ['FaFilm', 'A home theatre'],
      ['FaHome', 'A private lift to every floor'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'Is there a villa with a rooftop in Gurgaon for a party?', answer: 'Yes. Catarina has a rooftop lawn with a pergola above a private 5 BHK villa in Sushant Lok 3, so the party can move between the rooftop, the bar lounge and the home theatre.' },
      { question: 'Does Catarina have a rooftop?', answer: 'Yes. Catarina has a rooftop terrace with a lawn and a pergola, and the whole villa is yours when you book.' },
      { question: 'Is the rooftop shared?', answer: 'No. Only your group uses the rooftop and the rest of the villa.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests.' },
      { question: 'Are there rules on music and timings?', answer: 'Catarina is in a gated residential community, so there are house rules on music and timings. We share them when you enquire, before you book.' },
      { question: 'Can we stay over after the party?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the number of guests and the occasion. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'office-party-venue-gurgaon',
    path: '/catarina/office-party-venue-gurgaon',
    metaTitle: 'Office Party Venue in Gurgaon | Private Villa | Catarina',
    metaDescription: 'An office party venue in Gurgaon for teams of up to 20: Catarina, a private 5 BHK villa in Sushant Lok 3 near Golf Course Road, for team lunches, farewells and year-end parties. GST invoice for companies.',
    breadcrumb: 'Office party venue',
    formPlan: 'offsite',
    formHeading: 'Check Availability for Your Team Party',
    guides: [
      ['company-party-international-team-gurgaon-expats', "A party for an international team"],
      ['farewell-retirement-party-venue-gurgaon-guide', "Planning a farewell or retirement party"],
      ['corporate-offsite-leadership-day-villa-gurgaon', 'Running a corporate offsite or leadership day'],
      ['office-year-end-party-gurgaon-small-team-ideas', 'Office Christmas or year-end party ideas'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Office Party Venue', sub: 'in Gurgaon' },
    stat: { number: '20', label: 'people max' },
    heroPhoto: 'bar-lounge',
    intro: {
      eyebrow: 'Team parties, lunches & farewells',
      title: 'A Team Party <br /> That Isn\'t at the Office',
      paragraphs: [
        'The office cafeteria isn\'t a party, and a restaurant books you a long table next to strangers. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, that a team of up to 20 can have to itself for the afternoon or the evening.',
        'Use it for a team lunch, a farewell, a work anniversary, a project wrap-up, a Diwali or year-end party, or an evening for a visiting team. There is a bar lounge, a home theatre for a match or a film, an eight-seat dining room, a formal living room and a rooftop lawn, with covered stilt parking for six cars.',
        'Companies receive a GST invoice. Planning a working day instead? See our corporate offsite page. Tell us the date and the size of the team, and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaUtensils', 'Team lunches', 'A long lunch at the dining table, away from the desk.'],
      ['FaGift', 'Farewells', 'A proper send-off for a colleague.', '/catarina/surprise-party-venue-gurgaon'],
      ['FaGlassCheers', 'Year-end & Diwali parties', 'The team party, in a house of your own.', '/catarina/christmas-party-villa-gurgaon'],
      ['FaCrown', 'Project wins', 'A launch or a closed deal, celebrated on the rooftop.'],
      ['FaFilm', 'Match nights', 'The big game in the home theatre.', '/catarina/private-theatre-party-gurgaon'],
      ['FaBriefcase', 'Working offsites', 'Strategy days and leadership offsites.', '/catarina/corporate-offsite-venue-gurgaon'],
    ],
    photos: ['bar-lounge', 'dining', 'living-room', 'rooftop-lawn', 'living-foyer', 'stilt-parking'],
    highlights: [
      ['FaUsers', 'Up to 20 people, with the whole villa to yourselves'],
      ['FaCocktail', 'A bar lounge and a home theatre'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaWifi', '300 Mbps Wi-Fi'],
      ['FaBolt', '100% power backup'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBriefcase', 'GST invoice for companies'],
    ],
    faqs: [
      { question: 'Can we book Catarina for an office party?', answer: 'Yes. Teams book Catarina for team lunches, farewells, work anniversaries and year-end parties, for the day or the evening.' },
      { question: 'How many people can come?', answer: 'Up to 20 people.' },
      { question: 'Do you give a GST invoice?', answer: 'Yes. Companies receive a GST invoice.' },
      { question: 'Can some of the team stay overnight?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'Where is it?', answer: 'In a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. We share the exact location when you book.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the hours and the number of people. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'reunion-venue-gurgaon',
    path: '/catarina/reunion-venue-gurgaon',
    metaTitle: 'School & College Reunion Venue in Gurgaon | Catarina',
    metaDescription: 'A reunion venue in Gurgaon for school and college friends or cousins: Catarina, a private 5 BHK villa in Sushant Lok 3 with a rooftop lawn, bar lounge and five ensuite bedrooms. Up to 20 guests.',
    breadcrumb: 'Reunion venue',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Reunion',
    guides: [
      ['group-stay-gurgaon-hotel-vs-villa', 'Staying together in Gurgaon: hotel rooms or a villa?'],
      ['birthday-bachelor-party-villa-gurgaon-friends', 'Planning a party with friends'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Reunion Venue', sub: 'in Gurgaon' },
    stat: { number: '5', label: 'ensuite bedrooms to stay over' },
    heroPhoto: 'courtyard',
    intro: {
      eyebrow: 'School, college & family reunions',
      title: 'Ten Years of Catching Up <br /> Needs More Than Two Hours',
      paragraphs: [
        'A reunion in a restaurant ends just as everyone starts talking. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, where your batch, your old friends or your cousins can have the whole house for the day, or for the weekend.',
        'There is a formal living room for the stories, an eight-seat dining room, a bar lounge, a home theatre for the old photos and videos on the big screen, a landscaped courtyard and a rooftop lawn. Friends flying in from other cities can stay over in five ensuite bedrooms with walk-in closets.',
        'Catarina takes up to 20 guests. Tell us the date and how many are coming and staying, and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaUsers', 'School batch reunions', 'Ten or twenty years on, the whole batch in one house.'],
      ['FaGlassCheers', 'College friends', 'A weekend together, like the hostel days, with better rooms.', '/catarina/group-stay-gurgaon'],
      ['FaHome', 'Cousins & family', 'Every branch of the family under one roof.', '/catarina/family-get-together-venue-gurgaon'],
      ['FaFilm', 'Old photos on the big screen', 'The slideshow in the home theatre.', '/catarina/private-theatre-party-gurgaon'],
      ['FaBirthdayCake', 'Milestone birthdays', 'A 40th or 50th that doubles as a reunion.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaGift', 'Farewells', 'A send-off before someone moves abroad.', '/catarina/surprise-party-venue-gurgaon'],
    ],
    photos: ['courtyard', 'living-room', 'bar-lounge', 'rooftop-lawn', 'bedroom-suite', 'dining'],
    highlights: [
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaUsers', 'Up to 20 guests'],
      ['FaFilm', 'A home theatre and a bar lounge'],
      ['FaLeaf', 'Rooftop lawn and landscaped courtyard'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaHome', 'A private lift to every floor'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaWifi', '300 Mbps Wi-Fi and 100% power backup'],
    ],
    faqs: [
      { question: 'Can we hold a school or college reunion at Catarina?', answer: 'Yes. Catarina is a private 5 BHK villa for up to 20 guests, booked by the day or by the night, so a reunion can be an afternoon or a whole weekend.' },
      { question: 'Can friends from out of town stay?', answer: 'Yes. Catarina has five ensuite bedrooms and can be booked by the night.' },
      { question: 'Can we show old photos and videos?', answer: 'Yes. Catarina has a home theatre. Tell us what you want to play and we will confirm the set-up.' },
      { question: 'Where is it?', answer: 'In a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. We share the exact location when you book.' },
      { question: 'How many people can come?', answer: 'Up to 20 guests.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the number of guests and how many nights. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'valentines-day-gurgaon',
    path: '/catarina/valentines-day-gurgaon',
    metaTitle: 'Valentine\'s Day 2027 in Gurgaon | Private Villa | Catarina',
    metaDescription: 'Valentine\'s Day 2027 is a Sunday. Spend the weekend at Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon: a suite for two by the night, or the whole villa for a group of couples. Home theatre and rooftop lawn.',
    breadcrumb: 'Valentine\'s Day 2027',
    formPlan: 'staycation',
    formHeading: 'Check Availability for Valentine\'s Weekend',
    guides: [
      ['valentines-day-2027-gurgaon-ideas', 'Valentine\'s Day 2027 ideas in Gurgaon'],
      ['couple-staycation-gurgaon-private-villa', 'A couple staycation for two'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Valentine\'s Day', sub: '2027 in Gurgaon' },
    stat: { number: '14', label: 'February 2027 is a Sunday' },
    heroPhoto: 'bedroom-suite',
    intro: {
      eyebrow: 'Saturday 13 & Sunday 14 February 2027',
      title: 'Not Another Table <br /> in a Crowded Restaurant',
      paragraphs: [
        'Valentine\'s Day 2027 falls on a Sunday, which makes it a whole weekend rather than one busy dinner. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, that you can have to yourselves for the night: no restaurant queue and no other guests.',
        'Watch a film in the home theatre, have dinner at the dining table or under the pergola on the rooftop lawn, and wake up in an ensuite bedroom with a walk-in closet. Planning a surprise or a proposal? Tell us, and we will make sure the house is ready when you arrive.',
        'Celebrating with friends instead? Catarina takes up to 20 guests for a Galentine\'s or a couples\' evening. Book early: the 13th and 14th will go first. Tell us your dates and we will confirm availability and the price.',
      ],
    },
    occasions: [
      ['FaHeart', 'A night for two', 'The whole villa, just the two of you.', '/catarina/staycation-gurgaon'],
      ['FaRing', 'Proposals', 'A private rooftop for the question.', '/catarina/surprise-party-venue-gurgaon'],
      ['FaFilm', 'Movie night', 'Your film on the big screen in the home theatre.', '/catarina/private-theatre-party-gurgaon'],
      ['FaGlassCheers', 'Galentine\'s', 'Your friends, a bar lounge and a sleepover.', '/catarina/house-party-place-gurgaon'],
      ['FaUsers', 'Couples\' evening', 'Dinner for a few couples, with rooms to stay.', '/catarina/small-party-venue-gurgaon'],
      ['FaGift', 'Anniversaries', 'Celebrating a year, or twenty.', '/catarina/anniversary-party-venue-gurgaon'],
    ],
    photos: ['bedroom-suite', 'rooftop-lawn', 'living-room', 'dining', 'walk-in-closet', 'bar-lounge'],
    highlights: [
      ['FaHome', 'The whole villa, with no other guests'],
      ['FaFilm', 'A home theatre'],
      ['FaLeaf', 'Rooftop lawn and pergola'],
      ['FaBed', 'Ensuite bedrooms with walk-in closets'],
      ['FaCocktail', 'A bar lounge'],
      ['FaUtensils', 'A modular island kitchen and an eight-seat dining room'],
      ['FaPaw', 'Pets welcome'],
      ['FaCar', 'Covered stilt parking'],
    ],
    faqs: [
      { question: 'What day is Valentine\'s Day 2027?', answer: 'Sunday, 14 February 2027. Most couples book the Saturday night, the 13th.' },
      { question: 'Can a couple book the whole villa?', answer: 'Yes. When you book Catarina, the whole villa is yours, whether you are two guests or twenty.' },
      { question: 'Can we plan a surprise or a proposal?', answer: 'Yes. Surprises and proposals are allowed. Tell us what you are planning when you enquire.' },
      { question: 'Can we book for one night?', answer: 'Yes. Catarina can be booked by the night, or for the day.' },
      { question: 'Can we bring our dog?', answer: 'Yes. Pets are welcome.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'shoot-location-gurgaon',
    path: '/catarina/shoot-location-gurgaon',
    metaTitle: 'Shoot Location in Gurgaon | Villa for Photo & Video Shoots',
    metaDescription: 'Catarina, a 6,000 sq ft villa in Sushant Lok 3, Gurgaon, is a shoot location for pre-wedding, fashion, product, ad and content shoots: marble lobby, curved staircase, rooftop lawn. By the day.',
    breadcrumb: 'Shoot location',
    formPlan: 'shoot',
    formHeading: 'Check Availability for Your Shoot',
    guides: [
      ['pre-wedding-shoot-roka-content-shoot-villa-gurgaon', 'Pre-wedding shoots, roka and content shoots'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Shoot Location', sub: 'in Gurgaon' },
    stat: { number: '6,000', label: 'sq ft of sets in one house' },
    heroPhoto: 'staircase',
    intro: {
      eyebrow: 'Photo, video & content shoots',
      title: 'A Different Backdrop <br /> in Every Room',
      paragraphs: [
        'Catarina by Sandane Homes is a 6,000 sq ft villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, that you can book by the day as a shoot location. A marble lobby, a double-height curved staircase with a cascading chandelier, backlit feature walls, a bar lounge, a rooftop lawn with a pergola and a landscaped courtyard give a crew several sets without moving location.',
        'We host pre-wedding and couple shoots, maternity and family portraits, fashion and lookbook shoots, product and ad films, and content for Instagram and YouTube. The whole villa is yours for the booking, so there are no other guests walking through the frame, and five ensuite bedrooms double as changing and make-up rooms.',
        'Tell us the date, the crew size, the hours and the rooms you would like to use, and we will confirm availability and the price. Catarina is in a gated community, so we share the house rules on timings, equipment and parking when you book.',
      ],
    },
    occasions: [
      ['FaRing', 'Pre-wedding shoots', 'Indoor and rooftop backdrops for a couple shoot, in one place.'],
      ['FaBaby', 'Maternity & family portraits', 'Soft light in the bedrooms and a lawn on the roof.'],
      ['FaCrown', 'Fashion & lookbooks', 'A marble lobby and a curved staircase for the hero shots.'],
      ['FaCamera', 'Product & ad films', 'A modular kitchen, a bar lounge and living rooms as real-home sets.'],
      ['FaFilm', 'Instagram & YouTube content', 'A villa to film a series in, without a studio feel.'],
      ['FaPrayingHands', 'Roka & mehendi coverage', 'Shoot the ceremony where it happens.', '/catarina/mehendi-roka-venue-gurgaon'],
    ],
    photos: ['staircase', 'living-foyer', 'bar-lounge', 'rooftop-lawn', 'kitchen', 'walk-in-closet'],
    highlights: [
      ['FaCamera', 'Marble lobby, curved staircase and chandelier, backlit feature walls'],
      ['FaLeaf', 'Rooftop lawn with a pergola, and a landscaped courtyard'],
      ['FaUtensils', 'Modular island kitchen and an eight-seat dining room'],
      ['FaCocktail', 'A bar lounge with display shelves'],
      ['FaBed', 'Five ensuite bedrooms for changing and make-up'],
      ['FaBolt', '100% power backup'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaWifi', '300 Mbps Wi-Fi'],
    ],
    faqs: [
      { question: 'Can we shoot at Catarina?', answer: 'Yes. Photo, video, pre-wedding, fashion, product and content shoots are allowed. Tell us the date, the crew size and the rooms you would like to use.' },
      { question: 'Can we book it for a few hours or a day?', answer: 'Yes. Shoots can be booked for the day, with no overnight stay, or with a night added if the crew is staying. Tell us the hours you need.' },
      { question: 'Which rooms can we use?', answer: 'The whole villa is yours for the booking: the lobby and staircase, the living and dining rooms, the kitchen, the bar lounge, the bedrooms and walk-in closets, the courtyard and the rooftop lawn. Tell us your shot list and we will confirm.' },
      { question: 'Is there power backup for lights?', answer: 'Yes. Catarina has 100% power backup. Tell us about any heavy lighting or equipment when you enquire.' },
      { question: 'How big a crew can come?', answer: 'Up to 20 people, cast and crew together. Covered stilt parking holds six cars; we share the gated community\'s rules on parking and equipment when you book.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the hours and the crew size. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'mehendi-roka-venue-gurgaon',
    path: '/catarina/mehendi-roka-venue-gurgaon',
    metaTitle: 'Mehendi & Roka Venue in Gurgaon | Private Villa | Catarina',
    metaDescription: 'A private villa in Sushant Lok 3, Gurgaon, for a mehendi, roka, haldi, sagai or small family ceremony: rooftop lawn, courtyard, private temple and five ensuite bedrooms. Up to 20 guests.',
    breadcrumb: 'Mehendi & roka venue',
    formPlan: 'shoot',
    formHeading: 'Check Availability for Your Ceremony',
    guides: [
      ['mehendi-sangeet-villa-gurgaon-planning-guide', 'Planning a mehendi or sangeet at a villa'],
      ['wedding-guests-accommodation-villa-gurgaon', 'A villa for wedding guests'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Mehendi & Roka', sub: 'Venue in Gurgaon' },
    stat: { number: '20', label: 'guests, family only' },
    heroPhoto: 'courtyard',
    intro: {
      eyebrow: 'Small family ceremonies',
      title: 'A Family Ceremony, <br /> in a House of Your Own',
      paragraphs: [
        'A roka or a mehendi with the closest family does not need a banquet hall. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, that you can book by the day or the night for up to 20 guests, with no other functions in the building and no hall manager watching the clock.',
        'Hold the ceremony in the private temple or the formal living room, the mehendi on the rooftop lawn or in the landscaped courtyard, and lunch at the eight-seat dining table. Five ensuite bedrooms with walk-in closets mean the bride, the groom and the family have rooms to get ready in, and relatives from out of town can stay over.',
        'Tell us the ceremony, the date and the number of guests, and we will confirm availability and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaRing', 'Roka & sagai', 'The two families together, in a private home.'],
      ['FaLeaf', 'Mehendi', 'A rooftop lawn or a courtyard for the mehendi artists.'],
      ['FaSun', 'Haldi', 'A morning ceremony in the open air.'],
      ['FaPrayingHands', 'Pooja & griha ceremonies', 'A private temple inside the villa.'],
      ['FaHeart', 'Small weddings', 'A wedding with only the closest family.', '/catarina/events-gurgaon'],
      ['FaBed', 'Out-of-town family', 'Five ensuite bedrooms for relatives to stay.', '/catarina/villa-for-wedding-guests-gurgaon'],
    ],
    photos: ['courtyard', 'prayer-room', 'rooftop-lawn', 'living-foyer', 'dining', 'bedroom-suite'],
    highlights: [
      ['FaPrayingHands', 'A private temple'],
      ['FaLeaf', 'Rooftop lawn with a pergola, and a landscaped courtyard'],
      ['FaUtensils', 'Formal living and dining rooms, and an island kitchen'],
      ['FaBed', 'Five ensuite bedrooms with walk-in closets to get ready in'],
      ['FaHome', 'Private lift for elderly relatives'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBolt', '100% power backup'],
      ['FaCamera', 'A curved staircase and marble lobby for photographs'],
    ],
    faqs: [
      { question: 'Can we hold a mehendi or roka at Catarina?', answer: 'Yes. Roka, mehendi, haldi, sagai and other small family ceremonies are welcome. Tell us the ceremony, the date and the number of guests.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests. It suits a ceremony with the closest family rather than a large function.' },
      { question: 'Is there a place for a pooja?', answer: 'Yes. Catarina has a private temple, as well as a formal living room for the ceremony itself.' },
      { question: 'Can family stay overnight?', answer: 'Yes. Catarina can be booked by the night, with five ensuite bedrooms, so relatives can stay before or after the ceremony.' },
      { question: 'Can we bring our own caterer, decorator and mehendi artist?', answer: 'Tell us who you plan to bring when you enquire, and we will confirm what is possible and share the house rules.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the hours and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    // Seasonal: update the season wording every year.
    slug: 'ipl-screening-party-gurgaon',
    path: '/catarina/ipl-screening-party-gurgaon',
    metaTitle: 'IPL Screening Party in Gurgaon | Private Villa | Catarina',
    metaDescription: 'Watch the IPL with your group in a private villa in Sushant Lok 3, Gurgaon: a home theatre, a bar lounge and a rooftop lawn, for up to 20 guests. Book for match day or stay over.',
    breadcrumb: 'IPL screening party',
    formPlan: 'party',
    formHeading: 'Check Availability for Match Day',
    guides: [
      ['house-party-villa-gurgaon-checklist', 'A checklist for a house party at a villa'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'IPL Screening', sub: 'Party in Gurgaon' },
    stat: { number: '20', label: 'friends, one big screen' },
    heroPhoto: 'living-room',
    intro: {
      eyebrow: 'Match nights & finals',
      title: 'The Match on the Big Screen, <br /> the Villa to Yourselves',
      paragraphs: [
        'A sports bar on match night is loud, crowded and full of strangers. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with a home theatre inside: book it for an IPL match, a playoff or the final, for up to 20 friends or colleagues, with no one else in the house.',
        'Watch in the theatre, take the innings break at the bar lounge or on the rooftop lawn, and eat at the eight-seat dining table. If the game finishes late, five ensuite bedrooms mean no one has to drive home.',
        'Tell us the match, the date and your group size, and we will confirm the screen set-up, availability and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaFilm', 'Match nights', 'Your team on the big screen in the home theatre.'],
      ['FaCrown', 'Playoffs & the final', 'The biggest night of the season, with your own crowd.'],
      ['FaBriefcase', 'Office match nights', 'A team evening around the game.', '/catarina/office-party-venue-gurgaon'],
      ['FaUsers', 'Friends\' weekend', 'A double-header and a sleepover.', '/catarina/small-party-venue-gurgaon'],
      ['FaBirthdayCake', 'Birthday on match day', 'Cake at the innings break.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaGlassCheers', 'Movie nights off-season', 'The theatre works for films too.', '/catarina/private-theatre-party-gurgaon'],
    ],
    photos: ['living-room', 'bar-lounge', 'rooftop-lawn', 'dining', 'bedroom-suite', 'stilt-parking'],
    highlights: [
      ['FaFilm', 'A home theatre inside the villa'],
      ['FaCocktail', 'A bar lounge for the innings break'],
      ['FaLeaf', 'Rooftop lawn with a pergola'],
      ['FaUtensils', 'An eight-seat dining room and a modular island kitchen'],
      ['FaBolt', '100% power backup, so you never miss a ball'],
      ['FaBed', 'Five ensuite bedrooms if the game runs late'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaWifi', '300 Mbps Wi-Fi'],
    ],
    faqs: [
      { question: 'Can we watch an IPL match at Catarina?', answer: 'Yes. Catarina has a home theatre. Tell us the match you want to watch and we will confirm the screen set-up when you enquire.' },
      { question: 'How many people can watch together?', answer: 'Catarina takes up to 20 guests in all. Tell us your group size and we will confirm the seating.' },
      { question: 'Can we book just for the match?', answer: 'Yes. Catarina can be booked for the day with no overnight stay, or by the night if your group wants to stay after the game.' },
      { question: 'Can our company book it for a team match night?', answer: 'Yes. Office parties are welcome, and companies receive a GST invoice.' },
      { question: 'Can we bring food and drinks?', answer: 'Yes, drinks are BYOB with no corkage. Tell us what you are planning for food when you enquire, and we will share the house rules for your booking.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the hours and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'villa-near-golf-course-road-gurgaon',
    path: '/catarina/villa-near-golf-course-road-gurgaon',
    metaTitle: 'Villa near Golf Course Road, Gurgaon | Catarina',
    metaDescription: 'Catarina is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, Gurgaon: book it by the day, night or month for parties, staycations, shoots and long stays. Up to 20 guests.',
    breadcrumb: 'Villa near Golf Course Road',
    formPlan: 'staycation',
    formHeading: 'Check Availability at Catarina',
    guides: [
      ['how-to-book-villa-gurugram-guide', 'How to book a villa in Gurugram'],
      ['party-venue-gurugram-villa-vs-banquet-farmhouse', 'Villa, banquet or farmhouse for a party'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Villa near Golf Course Road', sub: 'Gurgaon' },
    stat: { number: '5', label: 'BHK private villa' },
    heroPhoto: 'living-foyer',
    intro: {
      eyebrow: 'Sushant Lok 3, Sector 57',
      title: 'A Private Villa <br /> near Golf Course Road',
      paragraphs: [
        'Most party places and short-stay villas around Gurgaon are farmhouses out on the highways. Catarina by Sandane Homes is a 5 BHK villa inside the city, in a gated community in Sushant Lok 3 (Sector 57), near Golf Course Road, so guests coming from home or the office around Golf Course Road do not have to plan a trip out of town.',
        'Book the whole villa by the day for a party, a ceremony or a shoot, by the night for a staycation, or by the month for a long stay. Inside: a marble-floored living room, an eight-seat dining room, a bar lounge, a home theatre, a private temple, five ensuite bedrooms with walk-in closets, a private lift, a rooftop lawn and stilt parking for six cars.',
        'Tell us your dates and what you are planning, and we will confirm availability and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaGlassCheers', 'Parties', 'Birthdays, anniversaries and get-togethers for up to 20.', '/catarina/party-villa-gurgaon'],
      ['FaSun', 'Staycations', 'A weekend away without leaving the city.', '/catarina/staycation-gurgaon'],
      ['FaBriefcase', 'Office parties & offsites', 'For teams based around Golf Course Road.', '/catarina/office-party-venue-gurgaon'],
      ['FaCamera', 'Shoots', 'A villa location inside Gurgaon.', '/catarina/shoot-location-gurgaon'],
      ['FaRing', 'Family ceremonies', 'A roka or a mehendi with the closest family.', '/catarina/mehendi-roka-venue-gurgaon'],
      ['FaHome', 'Long stays', 'Furnished, by the month, with a GST invoice for companies.', '/catarina-villa-sushant-lok-3-gurgaon'],
    ],
    photos: ['living-foyer', 'living-room', 'rooftop-lawn', 'bar-lounge', 'bedroom-suite', 'stilt-parking'],
    highlights: [
      ['FaHome', 'Gated community in Sushant Lok 3, near Golf Course Road'],
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaFilm', 'A home theatre'],
      ['FaCocktail', 'A bar lounge'],
      ['FaLeaf', 'Rooftop lawn and landscaped courtyard'],
      ['FaCar', 'Covered stilt parking for six cars and a private lift'],
      ['FaWifi', '300 Mbps Wi-Fi and 100% power backup'],
      ['FaPaw', 'Pets welcome'],
    ],
    faqs: [
      { question: 'Can I book just one room?', answer: 'Yes. Catarina\'s five ensuite suites can also be booked one at a time, by the night, the week or the month, for up to two adults and a child per room. See the rooms page or WhatsApp +91 88262 69690 with your dates.' },
      { question: 'Where is Catarina?', answer: 'In a gated community in Sushant Lok 3 (Sector 57), Gurgaon (Gurugram), near Golf Course Road. We share the exact address when you book.' },
      { question: 'Is Catarina a farmhouse?', answer: 'No. It is a villa inside the city, so guests do not have to travel out to a farmhouse on the highway.' },
      { question: 'Can we book it by the day?', answer: 'Yes. Catarina can be booked by the day, by the night or by the month.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests.' },
      { question: 'Is there parking?', answer: 'Yes. Covered stilt parking for six cars. We share the gated community\'s parking rules when you book.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the dates and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'byob-party-villa-gurgaon',
    path: '/catarina/byob-party-villa-gurgaon',
    metaTitle: 'BYOB Party Villa in Gurgaon | No Corkage | Catarina',
    metaDescription: 'Bring your own drinks to Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon, with a bar lounge and a rooftop lawn. No corkage, up to 20 guests.',
    breadcrumb: 'BYOB party villa',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Party',
    guides: [
      ['byob-house-party-gurgaon-drinks-guide', 'How much to buy for a BYOB house party'],
      ['new-years-eve-party-gurgaon-2026-guide', 'Planning a New Year\'s Eve party in Gurgaon'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'BYOB Party Villa', sub: 'in Gurgaon' },
    stat: { number: '0', label: 'corkage' },
    heroPhoto: 'bar-lounge',
    intro: {
      eyebrow: 'Bring your own bottle · No corkage',
      title: 'Your Drinks, <br /> Your Bar, No Corkage',
      paragraphs: [
        'A party at a club or a banquet hall usually means their bar, their prices and a corkage charge on any bottle you bring. Catarina by Sandane Homes works the other way. It is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, and when you book it you can bring your own drinks, with no corkage.',
        'Set up in the bar lounge, which has a counter and four stools, and keep the mixers and ice in the island kitchen next door. The whole house is yours for up to 20 guests: a formal living room, an eight-seat dining room, a home theatre, a landscaped courtyard and a rooftop terrace with a lawn and pergola.',
        'It suits a birthday, a New Year\'s Eve party, a cocktail evening or a get-together with friends. Book it by the day, or add the night so that nobody drives home after drinking: there are five ensuite bedrooms upstairs.',
        'Tell us the date and how many of you are coming, and we will confirm availability and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaGlassCheers', 'New Year\'s Eve', 'Your own bottles for the countdown, and rooms to stay over.', '/catarina/new-year-party-villa-gurgaon'],
      ['FaCocktail', 'Cocktail parties', 'The bar lounge at the centre of the evening.', '/catarina/cocktail-party-venue-gurgaon'],
      ['FaBirthdayCake', 'Birthdays', 'A birthday with your own drinks and your own music.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaCrown', 'Bachelor & bachelorette', 'The last party before the wedding, for up to 20.', '/catarina/bachelor-bachelorette-party-villa-gurgaon'],
      ['FaUsers', 'House parties', 'A house party without squeezing into a flat.', '/catarina/house-party-place-gurgaon'],
      ['FaGift', 'Split the cost', 'Work out each person\'s share of the villa.', '/catarina/party-cost-splitter'],
    ],
    photos: ['bar-lounge', 'kitchen', 'living-room', 'rooftop-lawn', 'dining', 'courtyard'],
    highlights: [
      ['FaCocktail', 'Bring your own drinks, with no corkage'],
      ['FaCocktail', 'A bar lounge with a counter and four stools'],
      ['FaUtensils', 'An island kitchen for the ice, mixers and food'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaFilm', 'A home theatre'],
      ['FaBed', 'Five ensuite bedrooms, so nobody drives home'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'Is Catarina a BYOB party villa?', answer: 'Yes. You can bring your own drinks to Catarina, a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon.' },
      { question: 'Is there a corkage charge?', answer: 'No. There is no corkage at Catarina.' },
      { question: 'Is there a bar at the villa?', answer: 'Yes. Catarina has a bar lounge with a counter and four stools, next to the island kitchen.' },
      { question: 'Can we bring a bartender?', answer: 'Tell us what you are planning when you enquire, and we will confirm what is possible for your booking.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests.' },
      { question: 'Can guests stay the night?', answer: 'Yes. Catarina has five ensuite bedrooms. Book the night as well as the party and nobody has to drive home after drinking.' },
      { question: 'Are there rules on music?', answer: 'Catarina is in a gated community, so there are house rules on music, timings and parking. We share them with you when you book.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the hours and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'cocktail-party-venue-gurgaon',
    path: '/catarina/cocktail-party-venue-gurgaon',
    metaTitle: 'Cocktail Party Venue in Gurgaon | Private Villa, BYOB',
    metaDescription: 'Cocktail party venues in Gurgaon: host up to 20 at Catarina, a private villa in Sushant Lok 3 with an indoor bar lounge, rooftop terrace and no corkage on your drinks.',
    breadcrumb: 'Cocktail party venue',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Cocktail Party',
    guides: [
      ['byob-house-party-gurgaon-drinks-guide', 'Drinks and bar setup for 15 to 20 guests'],
      ['party-venue-gurugram-villa-vs-banquet-farmhouse', 'Villa, banquet or farmhouse?'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Cocktail Party Venue', sub: 'with a Bar Lounge, Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'bar-lounge',
    intro: {
      eyebrow: 'Indoor bar lounge · Rooftop terrace',
      title: 'A Cocktail Party <br /> in Your Own Villa',
      paragraphs: [
        'A cocktail party works best when the bar is the heart of the room and everyone there knows each other. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with an indoor bar lounge with a counter, four stools and arched, lit shelves, and a rooftop terrace with a lawn and pergola for when the evening moves outside.',
        'Bring your own drinks: there is no corkage. Mix at the bar, prep and chill in the island kitchen, and set the small plates out on the eight-seat dining table. The formal living room takes the rest of the crowd, and the home theatre is there for a late film.',
        'Use it for a cocktail evening before a wedding, an engagement, a promotion or a birthday, or a party for a small team, for up to 20 guests. Book it for the evening only, or add the night and use the five ensuite bedrooms.',
        'If you are bringing a bartender or a caterer, tell us when you enquire and we will confirm what is possible for your booking. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaRing', 'Pre-wedding cocktails', 'An evening for the closest family and friends before the wedding.', '/catarina/villa-for-wedding-guests-gurgaon'],
      ['FaHeart', 'Engagement & roka', 'Drinks after the ceremony, at home.', '/catarina/roka-engagement-venue-gurgaon'],
      ['FaBriefcase', 'Team cocktails', 'A year-end or promotion party for a small team.', '/catarina/office-party-venue-gurgaon'],
      ['FaBirthdayCake', 'Birthdays', 'A grown-up birthday around the bar.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaGlassCheers', 'New Year\'s Eve', 'Cocktails at the bar, the countdown on the rooftop.', '/catarina/new-year-party-villa-gurgaon'],
      ['FaCocktail', 'BYOB, no corkage', 'Bring your own bottles.', '/catarina/byob-party-villa-gurgaon'],
    ],
    photos: ['bar-lounge', 'living-room', 'rooftop-lawn', 'kitchen', 'dining', 'staircase'],
    highlights: [
      ['FaCocktail', 'Indoor bar lounge with a counter and four stools'],
      ['FaGlassCheers', 'Bring your own drinks, with no corkage'],
      ['FaUtensils', 'Island kitchen and an eight-seat dining room'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaHome', 'A formal living room and a landscaped courtyard'],
      ['FaFilm', 'A home theatre'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaCar', 'Covered stilt parking for six cars'],
    ],
    faqs: [
      { question: 'What are good cocktail party venues in Gurgaon for a small group?', answer: 'For up to 20 guests, a private villa gives you a bar lounge, a rooftop and no other guests around. At Catarina you bring your own drinks with no corkage; ask us about a bartender when you enquire.' },
      { question: 'Where can I host a cocktail party for 20 in Gurgaon?', answer: 'Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with an indoor bar lounge and a rooftop terrace, for up to 20 guests.' },
      { question: 'Does Catarina have a bar?', answer: 'Yes. There is a bar lounge with a counter, four stools and lit shelves, next to the island kitchen.' },
      { question: 'Can we bring our own drinks?', answer: 'Yes. Catarina is BYOB, and there is no corkage.' },
      { question: 'Can we bring a bartender or a caterer?', answer: 'Tell us what you are planning when you enquire, and we will confirm what is possible for your booking.' },
      { question: 'Can we book just for the evening?', answer: 'Yes. Day bookings with no overnight stay are available, or add the night so your guests can stay.' },
      { question: 'Are there rules on music?', answer: 'Catarina is in a gated community, so there are house rules on music, timings and parking. We share them with you when you book.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the hours and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    // Seasonal: winter page. Bonfire confirmed by the owner (Dec 2026); heaters are NOT confirmed, so do not promise them.
    slug: 'winter-party-villa-gurgaon',
    path: '/catarina/winter-party-villa-gurgaon',
    metaTitle: 'Bonfire Party in Gurgaon | Private Winter Villa for 20',
    metaDescription: 'Winter parties for up to 20 at Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon: a bonfire is allowed, plus an indoor bar lounge and home theatre.',
    breadcrumb: 'Winter party villa',
    formPlan: 'party',
    formHeading: 'Check Availability for Your Winter Party',
    guides: [
      ['winter-house-party-gurgaon-bonfire-guide', 'Planning a winter house party with a bonfire'],
      ['new-years-eve-party-gurgaon-2026-guide', 'Planning a New Year\'s Eve party in Gurgaon'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Winter Party Villa', sub: 'with a Bonfire, Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'rooftop-lawn',
    intro: {
      eyebrow: 'December to February · Bonfire nights',
      title: 'Bonfire Outside, <br /> Bar Lounge Inside',
      paragraphs: [
        'Winter nights in Delhi NCR are made for sitting around a fire, but most flats have nowhere to light one and most clubs are indoors. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, and a bonfire is allowed for your party. Mention it when you book and we will share the house rules for it.',
        'When it gets cold, the party moves indoors without leaving the house: a bar lounge, a formal living room, an eight-seat dining room and a home theatre for a film or the match. During the day, the rooftop lawn is the place for the winter sun.',
        'It suits a New Year\'s Eve party, Lohri, a Christmas get-together, a winter birthday or a weekend with friends, for up to 20 guests. Bring your own drinks with no corkage, and book the night so nobody drives home in the fog after midnight: there are five ensuite bedrooms and 100% power backup.',
        'Tell us the date and how many of you are coming, and we will confirm availability and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaGlassCheers', 'New Year\'s Eve', 'A bonfire, the countdown and rooms to stay over.', '/catarina/new-year-party-villa-gurgaon'],
      ['FaFire', 'Lohri', 'Rewri, gajak and a bonfire with the family.', '/catarina/lohri-party-venue-gurgaon'],
      ['FaTree', 'Christmas', 'A Christmas get-together for up to 20.', '/catarina/christmas-party-villa-gurgaon'],
      ['FaSun', 'Winter staycation', 'A weekend in the winter sun on the rooftop lawn.', '/catarina/staycation-gurgaon'],
      ['FaFilm', 'Movie nights', 'The home theatre on a foggy night.', '/catarina/private-theatre-party-gurgaon'],
      ['FaCocktail', 'BYOB, no corkage', 'Bring your own drinks for the fire.', '/catarina/byob-party-villa-gurgaon'],
    ],
    photos: ['rooftop-lawn', 'courtyard', 'bar-lounge', 'living-room', 'dining', 'bedroom-suite'],
    highlights: [
      ['FaFire', 'A bonfire is allowed for your party'],
      ['FaCocktail', 'Indoor bar lounge, BYOB with no corkage'],
      ['FaFilm', 'A home theatre'],
      ['FaLeaf', 'Rooftop lawn for the winter sun'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaBolt', '100% power backup'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaPaw', 'Pets welcome'],
    ],
    faqs: [
      { question: 'Where can I have a bonfire party in Gurgaon?', answer: 'At Catarina, a private villa in Sushant Lok 3 (Sector 57), Gurgaon, a bonfire is allowed in the courtyard. Book the whole villa for up to 20 guests, and bring your own drinks with no corkage.' },
      { question: 'Can we have a bonfire at Catarina?', answer: 'Yes. A bonfire is allowed. Mention it when you book and we will share the house rules for it.' },
      { question: 'Is there somewhere indoors when it gets cold?', answer: 'Yes. Catarina has a bar lounge, a formal living room, an eight-seat dining room and a home theatre, so the party can move inside.' },
      { question: 'Are heaters provided?', answer: 'Ask us when you enquire and we will tell you what is available for your date.' },
      { question: 'Can we bring our own drinks?', answer: 'Yes. Catarina is BYOB, and there is no corkage.' },
      { question: 'Can we celebrate Lohri with a bonfire?', answer: 'Yes. See the Lohri page, or WhatsApp +91 88262 69690 with your date and the number of guests.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests, with five ensuite bedrooms for those staying the night.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'party-villa-sector-57-gurgaon',
    path: '/catarina/party-villa-sector-57-gurgaon',
    metaTitle: 'Party Villa in Sector 57, Gurgaon | Sushant Lok 3',
    metaDescription: 'Catarina is a private 5 BHK party villa in Sushant Lok 3, Sector 57, Gurgaon, near Golf Course Road and Golf Course Extension Road. BYOB, up to 20 guests.',
    breadcrumb: 'Party villa in Sector 57',
    formPlan: 'party',
    formHeading: 'Check Availability at Catarina',
    guides: [
      ['party-venue-gurugram-villa-vs-banquet-farmhouse', 'Villa, banquet or farmhouse for a party'],
      ['how-to-book-villa-gurugram-guide', 'How to book a villa in Gurugram'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Party Villa', sub: 'in Sector 57, Gurgaon' },
    stat: { number: '5', label: 'BHK private villa' },
    heroPhoto: 'living-foyer',
    intro: {
      eyebrow: 'Sushant Lok 3 · Sector 57',
      title: 'A Party Villa <br /> in Sushant Lok 3',
      paragraphs: [
        'Looking for a party place in Sector 57 or Sushant Lok 3? Catarina by Sandane Homes is a 5 BHK villa of about 6,000 sq ft in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road and Golf Course Extension Road. It is inside the city, so guests from Gurgaon and Delhi do not have to plan a drive out to a farmhouse on the highway.',
        'The whole house is yours for up to 20 guests: a rooftop terrace with a lawn and pergola, a bar lounge, a home theatre, a formal living room, an eight-seat dining room, a landscaped courtyard and five ensuite bedrooms with walk-in closets. Covered stilt parking takes six cars, and a private lift serves every floor.',
        'Book it by the day for a party, by the night if guests want to stay over, or for the weekend. Bring your own drinks with no corkage, and in winter a bonfire is allowed.',
        'Tell us the date and what you are planning, and we will confirm availability and the price. Catarina is in a gated community, so we share the house rules on music, timings and parking when you book.',
      ],
    },
    occasions: [
      ['FaUsers', 'House parties', 'Friends, music and the whole house.', '/catarina/house-party-place-gurgaon'],
      ['FaGlassCheers', 'New Year\'s Eve', 'A private New Year party for up to 20.', '/catarina/new-year-party-villa-gurgaon'],
      ['FaBirthdayCake', 'Birthdays', 'A birthday at a villa in the city.', '/catarina/birthday-party-venue-gurgaon'],
      ['FaHome', 'Small parties', 'For 10 to 20 guests.', '/catarina/small-party-venue-gurgaon'],
      ['FaLeaf', 'Rooftop parties', 'The lawn and pergola on the roof.', '/catarina/rooftop-party-venue-gurgaon'],
      ['FaSun', 'One-day booking', 'The villa for the day, no overnight stay needed.', '/catarina/villa-on-rent-for-one-day-gurgaon'],
    ],
    photos: ['living-foyer', 'rooftop-lawn', 'bar-lounge', 'living-room', 'staircase', 'stilt-parking'],
    highlights: [
      ['FaHome', 'Gated community in Sushant Lok 3, Sector 57'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaCocktail', 'Bar lounge, BYOB with no corkage'],
      ['FaFilm', 'A home theatre'],
      ['FaFire', 'A bonfire is allowed in winter'],
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaCar', 'Covered stilt parking for six cars and a private lift'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'Is there a party villa in Sushant Lok 3, Gurgaon?', answer: 'Yes. Catarina by Sandane Homes is a private 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, booked by the day or night for parties of up to 20 guests.' },
      { question: 'Is Catarina near Golf Course Extension Road?', answer: 'Yes. Sushant Lok 3 (Sector 57) is near both Golf Course Road and Golf Course Extension Road. We share the exact address and directions when you book.' },
      { question: 'Is it a farmhouse?', answer: 'No. It is a villa inside the city, so nobody has to drive out to a farmhouse on the highway.' },
      { question: 'Can we book it for one day?', answer: 'Yes. Catarina can be booked by the day with no overnight stay, by the night, or for longer.' },
      { question: 'Is there parking?', answer: 'Yes. Covered stilt parking for six cars. We share the gated community\'s parking rules when you book.' },
      { question: 'Can we bring our own drinks?', answer: 'Yes. Catarina is BYOB, and there is no corkage.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the hours and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    // Rooms by the room, confirmed by the owner Dec 14 2026: by the night, week or month; up to 2 adults + 1 child per room;
    // room guests share the living and dining room, island kitchen, rooftop lawn and courtyard, home theatre and bar lounge;
    // daily housekeeping, parking and pets included. Breakfast is NOT included.
    slug: 'room-in-villa-gurgaon',
    path: '/catarina/room-in-villa-gurgaon',
    metaTitle: 'Room in a Boutique Villa, Gurgaon | Night, Week or Month',
    metaDescription: 'Book one ensuite room in Catarina, a boutique 5 BHK villa in Sushant Lok 3, Gurgaon, by the night, week or month, with housekeeping, Wi-Fi, power backup and parking included.',
    breadcrumb: 'Rooms in the villa',
    formPlan: 'room',
    formHeading: 'Check Room Availability',
    guides: [
      ['room-in-boutique-villa-gurgaon-long-stay-guide', 'What a long stay in a room includes'],
      ['long-stay-expats-gurgaon-villa-or-room-monthly', "Long stays for expats and project teams"],
      ['room-in-villa-vs-hotel-gurgaon-golf-course-road', 'Hotel or a room in a villa?'],
      ['monthly-room-rent-gurgaon-golf-course-road-guide', 'Renting a room by the month'],
      ['pet-friendly-room-stay-gurgaon-guide', 'A pet-friendly room in Gurgaon'],
      ['relocating-to-gurgaon-temporary-stay-guide', 'Where to stay while house hunting'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'A Room in a Boutique Villa', sub: 'in Gurgaon' },
    stat: { number: '5', label: 'ensuite suites' },
    heroPhoto: 'bedroom-suite',
    intro: {
      eyebrow: 'Sushant Lok 3 · Sector 57 · By the night, week or month',
      title: 'Your Own Suite, <br /> the Whole House to Share',
      paragraphs: [
        'You don\'t need to book the whole villa to stay at Catarina. Catarina by Sandane Homes is a 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, and its five ensuite bedrooms can be booked one room at a time, by the night, by the week or by the month.',
        'Each suite has its own bathroom and a walk-in closet, and sleeps up to two adults and a child. The rest of the house is shared with the other room guests: the formal living room, the eight-seat dining room, the island kitchen, the bar lounge, the home theatre, the landscaped courtyard and the rooftop lawn.',
        'Daily housekeeping, parking, 300 Mbps Wi-Fi and 100% power backup are included, a private lift serves every floor, and pets are welcome. Breakfast isn\'t included, but the kitchen is yours to use. Companies get a GST invoice.',
        'With only five rooms, the house stays quiet. It suits a business trip around Golf Course Road, a project lasting a few weeks or months, family in town for a wedding, or a weekend in the city. Tell us your dates and how many of you are coming, and we will confirm availability and the rate.',
      ],
    },
    occasions: [
      ['FaBriefcase', 'Business trips', 'A suite near Golf Course Road instead of a hotel room.', '/catarina/villa-near-golf-course-road-gurgaon'],
      ['FaLaptop', 'Monthly stays', 'For projects and relocations, with a GST invoice for companies.', '/catarina/luxury-villa-stay-gurugram'],
      ['FaRing', 'Wedding guests', 'A room each for family in town for the wedding.', '/catarina/villa-for-wedding-guests-gurgaon'],
      ['FaHeart', 'Couples', 'A suite for two for a weekend in the city.', '/catarina/valentines-day-gurgaon'],
      ['FaHome', 'A homestay', 'A home to stay in, not a hotel.', '/catarina/homestay-gurgaon'],
      ['FaPaw', 'With your pet', 'Pets are welcome in the rooms too.', '/catarina/pet-friendly-villa-gurgaon'],
      ['FaHome', 'The whole villa', 'For a group or a party, book all five rooms.', '/catarina/group-stay-gurgaon'],
    ],
    photos: ['bedroom-suite', 'walk-in-closet', 'living-room', 'kitchen', 'rooftop-lawn', 'dining'],
    highlights: [
      ['FaBed', 'Ensuite suite with a walk-in closet, for 2 adults and a child'],
      ['FaSun', 'By the night, the week or the month'],
      ['FaUtensils', 'Shared island kitchen and eight-seat dining room'],
      ['FaFilm', 'Shared home theatre, bar lounge and living room'],
      ['FaLeaf', 'Rooftop lawn and landscaped courtyard'],
      ['FaHome', 'Daily housekeeping and a private lift'],
      ['FaCar', 'Parking included'],
      ['FaPaw', 'Pets welcome'],
    ],
    faqs: [
      { question: 'Can I book just one room at Catarina?', answer: 'Yes. The five ensuite rooms at Catarina, a villa in Sushant Lok 3 (Sector 57), Gurgaon, can be booked one at a time, by the night, by the week or by the month.' },
      { question: 'How many people can stay in one room?', answer: 'Up to two adults and one child per room.' },
      { question: 'Does every room have its own bathroom?', answer: 'Yes. All five bedrooms are ensuite, each with a walk-in closet.' },
      { question: 'Which parts of the house can room guests use?', answer: 'Room guests share the formal living room, the eight-seat dining room, the island kitchen, the bar lounge, the home theatre, the landscaped courtyard and the rooftop lawn with the other room guests. Your room and bathroom are your own.' },
      { question: 'Is breakfast included?', answer: 'No. Breakfast isn\'t included, but room guests can use the island kitchen.' },
      { question: 'Is housekeeping included?', answer: 'Yes. Daily housekeeping is included.' },
      { question: 'Is there parking?', answer: 'Yes. Parking in the covered stilt parking is included with your room.' },
      { question: 'Can I bring my pet?', answer: 'Yes. Pets are welcome. Tell us about your pet when you book.' },
      { question: 'Can I stay for a month?', answer: 'Yes. Rooms can be booked by the month as well as by the night or the week. Companies get a GST invoice.' },
      { question: 'Is there a room with all amenities in Gurgaon?', answer: 'Yes. A room at Catarina comes with an ensuite bathroom and walk-in closet, daily housekeeping, 300 Mbps Wi-Fi, 100% power backup, parking, a private lift and use of the island kitchen, dining room, living room, bar lounge, home theatre, courtyard and rooftop lawn. Breakfast is not included.' },
      { question: 'How much does a room cost?', answer: 'We do not publish prices. The rate depends on the dates and the length of stay. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'long-stay-room-furnished-villa-gurgaon',
    path: '/catarina/long-stay-room-furnished-villa-gurgaon',
    metaTitle: 'Long-Stay Room in a Fully Furnished Villa, Gurgaon',
    metaDescription: 'A room for a long stay in a fully furnished boutique villa in Gurgaon: an ensuite suite at Catarina, Sushant Lok 3, by the week or month, with all amenities and housekeeping included.',
    breadcrumb: 'Long-stay room',
    formPlan: 'room',
    formHeading: 'Check Room Availability for Your Dates',
    guides: [
      ['room-in-boutique-villa-gurgaon-long-stay-guide', 'What a long stay in a room includes'],
      ['monthly-room-rent-gurgaon-golf-course-road-guide', 'Renting a room by the month'],
      ['long-stay-expats-gurgaon-villa-or-room-monthly', 'Long stays for expats and project teams'],
      ['relocating-to-gurgaon-temporary-stay-guide', 'Where to stay while house hunting'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'A Long-Stay Room', sub: 'in a Fully Furnished Villa' },
    stat: { number: '5', label: 'ensuite suites' },
    heroPhoto: 'walk-in-closet',
    intro: {
      eyebrow: 'Sushant Lok 3 · Sector 57 · By the week or the month',
      title: 'A Room That Feels Like Home, <br /> for Weeks or Months',
      paragraphs: [
        'A hotel room gets small after the first week, and leasing a flat is too much for a stay of a few months. Catarina by Sandane Homes sits in between: a fully furnished 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, where you can book one ensuite room by the week or by the month.',
        'Your room has its own bathroom and a walk-in closet, and sleeps up to two adults and a child. The rest of the house is shared with the other room guests: the formal living room, the eight-seat dining room, the island kitchen, the bar lounge, the home theatre, the landscaped courtyard and the rooftop lawn.',
        'Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking are included, a private lift serves every floor, and pets are welcome. Breakfast is not included, but the kitchen is there for you to cook. Companies get a GST invoice.',
        'It suits a project of a few weeks or months, the first months after a move to Gurgaon while you look for a home, or anyone who would rather live in a quiet house than a hotel. Tell us your dates and we will confirm the room and the rate.',
      ],
    },
    occasions: [
      ['FaLaptop', 'Project stays', 'A room for the length of the project, with a GST invoice.', '/catarina/villa-near-golf-course-road-gurgaon'],
      ['FaBriefcase', 'New in Gurgaon', 'A furnished base while you look for a home.', '/catarina/homestay-gurgaon'],
      ['FaUsers', 'A few rooms', 'Two or three rooms for colleagues or family.', '/catarina/group-stay-gurgaon'],
      ['FaPaw', 'With your pet', 'Pets are welcome in the rooms.', '/catarina/pet-friendly-villa-gurgaon'],
      ['FaBed', 'Shorter stays', 'One room by the night.', '/catarina/room-in-villa-gurgaon'],
      ['FaHome', 'The whole villa', 'All five suites for a family or team.', '/catarina/luxury-villa-stay-gurugram'],
    ],
    photos: ['walk-in-closet', 'bedroom-suite', 'kitchen', 'dining', 'living-room', 'rooftop-lawn'],
    highlights: [
      ['FaBed', 'Ensuite suite with a walk-in closet'],
      ['FaSun', 'By the week or the month'],
      ['FaHome', 'Daily housekeeping and a private lift'],
      ['FaLaptop', '300 Mbps Wi-Fi and 100% power backup'],
      ['FaUtensils', 'Shared island kitchen and dining room'],
      ['FaFilm', 'Home theatre, bar lounge and living room'],
      ['FaLeaf', 'Rooftop lawn and courtyard'],
      ['FaCar', 'Parking included, pets welcome'],
    ],
    faqs: [
      { question: 'Can I rent a room for a long stay in a furnished villa in Gurgaon?', answer: 'Yes. The five ensuite rooms at Catarina, a fully furnished villa in Sushant Lok 3 (Sector 57), Gurgaon, can be booked one at a time by the week or by the month.' },
      { question: 'What amenities come with the room?', answer: 'An ensuite bathroom and walk-in closet, daily housekeeping, 300 Mbps Wi-Fi, 100% power backup, parking and a private lift, plus shared use of the island kitchen, dining room, living room, bar lounge, home theatre, courtyard and rooftop lawn.' },
      { question: 'Is breakfast included?', answer: 'No. Breakfast is not included, but long-stay guests can use the island kitchen.' },
      { question: 'How many people can stay in one room?', answer: 'Up to two adults and one child.' },
      { question: 'Who else stays in the house?', answer: 'Other room guests, in the other four suites, unless the whole villa has been booked by one group. With only five rooms, the house stays quiet.' },
      { question: 'Can my company pay?', answer: 'Yes. Companies get a GST invoice.' },
      { question: 'Can I book the whole villa for a long stay instead?', answer: 'Yes. A family or a team can book all five suites by the month. Ask us what is included for a whole-villa monthly stay.' },
      { question: 'How much does a long-stay room cost?', answer: 'We do not publish prices. The rate depends on the dates and the length of stay. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'boutique-stay-gurgaon',
    path: '/catarina/boutique-stay-gurgaon',
    metaTitle: 'Boutique Villa Stay in Gurgaon near Golf Course Road',
    metaDescription: 'A boutique stay in Gurgaon: book one ensuite suite or the whole of Catarina, a 5 BHK villa in Sushant Lok 3, near Golf Course Road, by the night, week or month.',
    breadcrumb: 'Boutique stay',
    formPlan: 'staycation',
    formHeading: 'Check Availability at Catarina',
    guides: [
      ['room-in-boutique-villa-gurgaon-long-stay-guide', 'A room in a boutique villa: what is included'],
      ['room-in-villa-vs-hotel-gurgaon-golf-course-road', 'Hotel or a room in a villa?'],
      ['monthly-room-rent-gurgaon-golf-course-road-guide', 'Renting a room by the month'],
      ['family-staycation-villa-gurgaon-weekend', 'A family staycation in Gurgaon'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Boutique Villa Stay', sub: 'in Gurgaon' },
    stat: { number: '5', label: 'suites, one house' },
    heroPhoto: 'living-foyer',
    intro: {
      eyebrow: 'Near Golf Course Road · A hotel alternative',
      title: 'Five Suites, <br /> One Private House',
      paragraphs: [
        'Most places to stay around Golf Course Road are large hotels or serviced apartment blocks. Catarina by Sandane Homes is something smaller: a 5 BHK villa of about 6,000 sq ft in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, with just five ensuite suites.',
        'Book one suite for yourself, a few for the family, or all five and have the whole house, by the night, the week or the month. Every suite has its own bathroom and a walk-in closet and sleeps two adults and a child.',
        'Room guests share the living room, the eight-seat dining room and island kitchen, the bar lounge, the home theatre, the courtyard and the rooftop lawn. Daily housekeeping, parking, 300 Mbps Wi-Fi and 100% power backup are included, and pets are welcome. Book all five rooms and the whole house is yours, for up to 20 guests.',
        'Tell us your dates and how many of you are coming, and we will confirm availability and the rate. Companies get a GST invoice. Catarina is in a gated community, so we share the house rules when you book.',
      ],
    },
    occasions: [
      ['FaBed', 'One suite', 'A single room, booked on its own.', '/catarina/room-in-villa-gurgaon'],
      ['FaUsers', 'A few rooms', 'Rooms for the family in town for a wedding.', '/catarina/villa-for-wedding-guests-gurgaon'],
      ['FaHome', 'The whole villa', 'All five suites and the whole house.', '/catarina/luxury-villa-stay-gurugram'],
      ['FaBriefcase', 'Work trips', 'Near Golf Course Road, with a GST invoice.', '/catarina/villa-near-golf-course-road-gurgaon'],
      ['FaSun', 'Staycations', 'A weekend away without leaving the city.', '/catarina/staycation-gurgaon'],
      ['FaPaw', 'With the dog', 'Pets are welcome.', '/catarina/pet-friendly-villa-gurgaon'],
    ],
    photos: ['living-foyer', 'bedroom-suite', 'walk-in-closet', 'staircase', 'living-room', 'rooftop-lawn'],
    highlights: [
      ['FaBed', 'Five ensuite suites with walk-in closets'],
      ['FaHome', 'Book one room or the whole villa'],
      ['FaSun', 'By the night, the week or the month'],
      ['FaUtensils', 'Shared kitchen, dining and living room'],
      ['FaLeaf', 'Rooftop lawn, courtyard, home theatre and bar lounge'],
      ['FaHome', 'Daily housekeeping and a private lift'],
      ['FaCar', 'Parking included'],
      ['FaBriefcase', 'GST invoice for companies'],
    ],
    faqs: [
      { question: 'Is there a boutique stay near Golf Course Road, Gurgaon?', answer: 'Yes. Catarina by Sandane Homes is a villa with five ensuite suites in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. Book one suite or the whole villa, by the night, the week or the month.' },
      { question: 'Can I book a single room?', answer: 'Yes. The five suites can be booked one at a time, or all together.' },
      { question: 'Is Catarina a hotel?', answer: 'No. It is a private villa in a gated community with just five suites, not a hotel.' },
      { question: 'What is a boutique villa stay?', answer: 'A stay in a small private villa instead of a large hotel: at Catarina, five ensuite suites in one house, with a shared kitchen, living room, home theatre and rooftop lawn, and daily housekeeping.' },
      { question: 'How many people can stay in a suite?', answer: 'Up to two adults and one child per suite. Book all five for up to 20 guests.' },
      { question: 'What is included?', answer: 'Daily housekeeping, parking, 300 Mbps Wi-Fi and 100% power backup, and use of the shared living room, dining room, kitchen, bar lounge, home theatre, courtyard and rooftop lawn. Breakfast is not included.' },
      { question: 'Do companies get a GST invoice?', answer: 'Yes. Companies get a GST invoice.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the dates, the number of rooms and the length of stay. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: "5-bhk-villa-gurugram",
    path: "/catarina/5-bhk-villa-gurugram",
    metaTitle: "5 BHK Villa in Gurugram | Catarina by Sandane Homes",
    metaDescription: "Catarina is a furnished 5 BHK villa of about 6,000 sq ft in Sushant Lok 3, Sector 57, Gurugram: five ensuite bedrooms, a private lift and a rooftop lawn. By the night or month.",
    breadcrumb: "5 BHK villa",
    formPlan: "staycation",
    formHeading: "Check Availability at Catarina",
    guides: [
      ["what-is-a-5-bhk-villa-gurugram-guide", "What a 5 BHK villa is, and who it suits"],
      ["5-bhk-furnished-villa-for-rent-gurgaon", "5 BHK furnished villa for rent"],
      ["catarina-whole-villa-or-single-room-which-to-book", "Whole villa or a single room?"],
      ["catarina-by-sandane-homes-5-bhk-villa-sushant-lok-3-gurgaon", "Catarina: the guide and FAQs"],
    ],
    h1: { top: "Catarina by Sandane Homes", main: "5 BHK Villa", sub: "in Gurugram" },
    stat: { number: "6,000", label: "sq ft, five ensuite bedrooms" },
    heroPhoto: "living-room",
    intro: {
      eyebrow: "Sushant Lok 3 · Sector 57 · Near Golf Course Road",
      title: "A Whole 5 BHK House, <br /> Furnished and Run for You",
      paragraphs: [
        "Catarina by Sandane Homes is a 5 BHK villa of about 6,000 sq ft, built on a 418 sq yd plot in a gated community in Sushant Lok 3 (Sector 57), Gurugram, near Golf Course Road. It is fully furnished and run by our team, so you can stay a night or a few months without setting anything up.",
        "All five bedrooms are ensuite, each with a walk-in closet. Downstairs there is a marble lobby, a formal living room, an eight-seat dining room, a modular island kitchen and a bar lounge. There is a home theatre, a private temple, a landscaped courtyard and a rooftop lawn with a pergola, and a private lift serves every floor.",
        "Covered stilt parking takes six cars, and there are servant quarters for a driver or staff. Daily housekeeping, 300 Mbps Wi-Fi and 100% power backup are included, and pets are welcome.",
        "Book the whole villa for a family, a group or a company team, or book a single ensuite room on its own. Tell us your dates and we will confirm availability and send a quote. Companies get a GST invoice.",
      ],
    },
    occasions: [
      ["FaHome", "The whole villa", "All five bedrooms for one family or team.", "/catarina/luxury-villa-stay-gurugram"],
      ["FaBed", "One room", "A single ensuite room by the night, week or month.", "/catarina/room-in-villa-gurgaon"],
      ["FaBriefcase", "Long stays", "A furnished villa by the month for a posting or a project.", "/catarina/long-stay-room-furnished-villa-gurgaon"],
      ["FaUsers", "Family visits", "Room for visiting parents, with a private lift.", "/catarina/family-get-together-venue-gurgaon"],
      ["FaSun", "Staycations", "A weekend in a whole house.", "/catarina/staycation-gurgaon"],
      ["FaPaw", "With pets", "Pets are welcome.", "/catarina/pet-friendly-villa-gurgaon"],
    ],
    photos: ["living-room", "dining", "kitchen", "bedroom-suite", "staircase", "rooftop-lawn"],
    highlights: [
      ["FaBed", "Five ensuite bedrooms with walk-in closets"],
      ["FaHome", "About 6,000 sq ft on a 418 sq yd plot"],
      ["FaHome", "Private lift to every floor"],
      ["FaUtensils", "Modular island kitchen and eight-seat dining room"],
      ["FaFilm", "Home theatre and bar lounge"],
      ["FaLeaf", "Rooftop lawn and landscaped courtyard"],
      ["FaCar", "Stilt parking for six cars, servant quarters"],
      ["FaWifi", "300 Mbps Wi-Fi and 100% power backup"],
    ],
    faqs: [
      { question: "Is there a 5 BHK villa for rent in Gurugram?", answer: "Yes. Catarina by Sandane Homes is a furnished 5 BHK villa of about 6,000 sq ft in Sushant Lok 3 (Sector 57), Gurugram, near Golf Course Road. Book it by the day, the night, the week or the month." },
      { question: "How big is the villa?", answer: "About 6,000 sq ft built-up, on a 418 sq yd plot, with five ensuite bedrooms, a rooftop lawn, a courtyard and stilt parking for six cars." },
      { question: "Is it furnished?", answer: "Yes. It is fully furnished, with kitchenware and linen. Daily housekeeping, 300 Mbps Wi-Fi and 100% power backup are included." },
      { question: "Can I book only part of the villa?", answer: "Yes. Each of the five ensuite rooms can be booked on its own, for up to two adults and a child per room." },
      { question: "Does the villa have a lift?", answer: "Yes. A private lift serves every floor, which helps with older parents, children and luggage." },
      { question: "Is it in a gated community?", answer: "Yes. Catarina is an independent villa in a gated community in Sushant Lok 3." },
      { question: "Can a company book it?", answer: "Yes. Companies get a GST invoice, for a long stay or an offsite." },
      { question: "How much does it cost?", answer: "We do not publish prices. The rate depends on the dates, the number of guests or rooms and the length of stay. WhatsApp +91 88262 69690 for a quote." },
    ],
  },
  {
    slug: "villa-sushant-lok-3-sector-57-gurugram",
    path: "/catarina/villa-sushant-lok-3-sector-57-gurugram",
    metaTitle: "Villa in Sushant Lok 3, Sector 57 Gurugram | Catarina",
    metaDescription: "Stay at Catarina, a furnished 5 BHK villa in a gated community in Sushant Lok 3, Sector 57, Gurugram, near Golf Course Road. Whole villa or one ensuite room, by night or month.",
    breadcrumb: "Sushant Lok 3, Sector 57",
    formPlan: "staycation",
    formHeading: "Check Availability in Sushant Lok 3",
    guides: [
      ["sushant-lok-3-sector-57-gurugram-area-guide", "Sushant Lok 3 (Sector 57): the area guide"],
      ["villa-for-rent-in-gurgaon-sectors-complete-guide", "A villa across Gurgaon sectors"],
      ["catarina-whole-villa-or-single-room-which-to-book", "Whole villa or a single room?"],
      ["relocating-to-gurgaon-temporary-stay-guide", "Where to stay while house hunting"],
    ],
    h1: { top: "Catarina by Sandane Homes", main: "A Villa in Sushant Lok 3", sub: "Sector 57, Gurugram" },
    stat: { number: "5", label: "ensuite bedrooms" },
    heroPhoto: "courtyard",
    intro: {
      eyebrow: "Sector 57 · Gated community · Near Golf Course Road",
      title: "A Quiet Street in Sector 57, <br /> and a Whole House to Stay In",
      paragraphs: [
        "Sushant Lok 3 is a residential part of Sector 57, Gurugram, close to Golf Course Road and Golf Course Extension Road. It is mostly homes and gated communities, which makes it quieter than the office towers a short drive away.",
        "Catarina by Sandane Homes is a furnished 5 BHK villa of about 6,000 sq ft in one of those gated communities. It has five ensuite bedrooms with walk-in closets, an island kitchen, a living and dining room, a bar lounge, a home theatre, a courtyard, a rooftop lawn and a private lift.",
        "Stay for a night, a week or a few months. Book the whole villa for your family or team, or a single ensuite room for yourself. Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking are included, and pets are welcome.",
        "It suits people working around Golf Course Road who want a home rather than a hotel, families visiting relatives in the area, and companies housing a team. Tell us your dates and we will confirm availability and the rate.",
      ],
    },
    occasions: [
      ["FaBriefcase", "Work near Golf Course Road", "A home base for work trips and projects.", "/catarina/villa-near-golf-course-road-gurgaon"],
      ["FaBed", "One room", "An ensuite room by the night, week or month.", "/catarina/room-in-villa-gurgaon"],
      ["FaHome", "The whole villa", "All five bedrooms for one family or team.", "/catarina/luxury-villa-stay-gurugram"],
      ["FaUsers", "Visiting family", "Room for relatives, with a private lift.", "/catarina/villa-for-wedding-guests-gurgaon"],
      ["FaLaptop", "Long stays", "By the month, with a GST invoice.", "/catarina/long-stay-room-furnished-villa-gurgaon"],
      ["FaPaw", "With pets", "Pets are welcome.", "/catarina/pet-friendly-villa-gurgaon"],
    ],
    photos: ["courtyard", "living-foyer", "living-room", "bedroom-suite", "kitchen", "rooftop-lawn"],
    highlights: [
      ["FaHome", "Independent villa in a gated community"],
      ["FaBed", "Five ensuite bedrooms with walk-in closets"],
      ["FaSun", "By the night, the week or the month"],
      ["FaHome", "Private lift to every floor"],
      ["FaUtensils", "Island kitchen and dining room"],
      ["FaLeaf", "Rooftop lawn and courtyard"],
      ["FaWifi", "300 Mbps Wi-Fi and 100% power backup"],
      ["FaCar", "Parking for six cars"],
    ],
    faqs: [
      { question: "Is there a villa to stay in Sushant Lok 3, Gurugram?", answer: "Yes. Catarina by Sandane Homes is a furnished 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurugram. Book the whole villa or one ensuite room." },
      { question: "Which sector is Sushant Lok 3 in?", answer: "Sushant Lok 3 is in Sector 57, Gurugram, close to Golf Course Road and Golf Course Extension Road." },
      { question: "Is Sushant Lok 3 a residential area?", answer: "Yes. It is mostly homes and gated communities, which keeps it quieter than the office areas nearby." },
      { question: "Can I stay for a month?", answer: "Yes. The whole villa or a single room can be booked by the month. Companies get a GST invoice." },
      { question: "What is included?", answer: "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking. Breakfast is not included, but there is a full island kitchen." },
      { question: "Are pets allowed?", answer: "Yes. Pets are welcome." },
      { question: "How much does it cost?", answer: "We do not publish prices. The rate depends on the dates, the number of guests or rooms and the length of stay. WhatsApp +91 88262 69690 for a quote." },
    ],
  },
  {
    slug: "serviced-villa-gurgaon",
    path: "/catarina/serviced-villa-gurgaon",
    metaTitle: "Serviced Villa in Gurgaon | Housekeeping, Wi-Fi & Backup",
    metaDescription: "A serviced villa in Gurgaon: Catarina, a furnished 5 BHK villa in Sushant Lok 3 with daily housekeeping, 300 Mbps Wi-Fi and 100% power backup. Whole villa or one room.",
    breadcrumb: "Serviced villa",
    formPlan: "staycation",
    formHeading: "Check Availability for a Serviced Stay",
    guides: [
      ["furnished-villa-monthly-rental-gurgaon", "Renting a furnished villa by the month"],
      ["villa-vs-apartment-gurgaon-long-posting", "Villa or serviced apartment for a long posting?"],
      ["catarina-whole-villa-or-single-room-which-to-book", "Whole villa or a single room?"],
      ["what-is-a-5-bhk-villa-gurugram-guide", "What a 5 BHK villa is, and who it suits"],
    ],
    h1: { top: "Catarina by Sandane Homes", main: "A Serviced Villa", sub: "in Gurgaon" },
    stat: { number: "100%", label: "power backup" },
    heroPhoto: "living-foyer",
    intro: {
      eyebrow: "Like a serviced apartment, but a whole house",
      title: "The Space of a Villa, <br /> the Ease of a Serviced Stay",
      paragraphs: [
        "A serviced apartment gives you a furnished flat with cleaning, Wi-Fi and bills taken care of. A serviced villa does the same for a whole house. Catarina by Sandane Homes is a furnished 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, run day to day by our team.",
        "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking are included, so there are no connections to set up and nothing to fix yourself. The house is furnished down to the kitchenware and linen.",
        "You get five ensuite bedrooms with walk-in closets, a modular island kitchen, an eight-seat dining room, a living room, a bar lounge, a home theatre, a courtyard, a rooftop lawn and a private lift. Book the whole villa, or one ensuite room on its own.",
        "It suits families who want more space than an apartment, senior executives on a posting, and companies housing a project team. Stay by the night, the week or the month. Companies get a GST invoice.",
      ],
    },
    occasions: [
      ["FaBriefcase", "Executives", "A whole house for a senior posting.", "/catarina/luxury-villa-stay-gurugram"],
      ["FaUsers", "Project teams", "Five ensuite rooms under one roof.", "/catarina/group-stay-gurgaon"],
      ["FaLaptop", "Long stays", "By the month, with a GST invoice.", "/catarina/long-stay-room-furnished-villa-gurgaon"],
      ["FaBed", "One room", "A serviced room on its own.", "/catarina/room-in-villa-gurgaon"],
      ["FaHome", "Families", "Space, a kitchen and a private lift.", "/catarina/family-staycation-gurgaon"],
      ["FaPaw", "With pets", "Pets are welcome.", "/catarina/pet-friendly-villa-gurgaon"],
    ],
    photos: ["living-foyer", "living-room", "kitchen", "bedroom-suite", "walk-in-closet", "rooftop-lawn"],
    highlights: [
      ["FaHome", "Daily housekeeping"],
      ["FaWifi", "300 Mbps Wi-Fi"],
      ["FaBolt", "100% power backup"],
      ["FaCar", "Parking for six cars"],
      ["FaBed", "Five ensuite bedrooms"],
      ["FaUtensils", "Fully equipped island kitchen"],
      ["FaHome", "Private lift to every floor"],
      ["FaBriefcase", "GST invoice for companies"],
    ],
    faqs: [
      { question: "What is a serviced villa?", answer: "A furnished villa where the running of the house is taken care of: housekeeping, Wi-Fi, power backup and repairs. It works like a serviced apartment, but for a whole house." },
      { question: "Is there a serviced villa in Gurgaon?", answer: "Yes. Catarina by Sandane Homes is a serviced 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road." },
      { question: "What services are included?", answer: "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking, with a fully furnished home including kitchenware and linen. Breakfast and meals are not included." },
      { question: "Can I book one room instead of the whole villa?", answer: "Yes. Each of the five ensuite rooms can be booked on its own." },
      { question: "What is the minimum stay?", answer: "One night. Longer stays are booked by the week or the month." },
      { question: "Do companies get a GST invoice?", answer: "Yes." },
      { question: "How much does it cost?", answer: "We do not publish prices. The rate depends on the dates, the number of guests or rooms and the length of stay. WhatsApp +91 88262 69690 for a quote." },
    ],
  },
  {
    slug: "independent-villa-for-rent-gurgaon",
    path: "/catarina/independent-villa-for-rent-gurgaon",
    metaTitle: "Independent Villa for Rent in Gurgaon | Furnished 5 BHK",
    metaDescription: "Rent Catarina, an independent, furnished 5 BHK villa in a gated community in Sushant Lok 3, Sector 57, Gurgaon, by the night or the month. Housekeeping and bills included.",
    breadcrumb: "Independent villa for rent",
    formPlan: "staycation",
    formHeading: "Check Availability and Get a Quote",
    guides: [
      ["5-bhk-furnished-villa-for-rent-gurgaon", "5 BHK furnished villa for rent"],
      ["furnished-villa-monthly-rental-gurgaon", "Renting a furnished villa by the month"],
      ["villa-for-senior-executive-housing-gurgaon", "Housing a senior executive"],
      ["sushant-lok-3-sector-57-gurugram-area-guide", "Sushant Lok 3 (Sector 57): the area guide"],
    ],
    h1: { top: "Catarina by Sandane Homes", main: "An Independent Villa", sub: "for Rent in Gurgaon" },
    stat: { number: "418", label: "sq yd plot" },
    heroPhoto: "staircase",
    intro: {
      eyebrow: "Independent villa · Gated community · Sector 57",
      title: "Your Own House in Gurgaon, <br /> Without a Long Lease",
      paragraphs: [
        "Most homes for rent in Gurgaon are flats in towers or a single floor of a builder house. Catarina by Sandane Homes is an independent villa: the whole building, about 6,000 sq ft on a 418 sq yd plot, in a gated community in Sushant Lok 3 (Sector 57), near Golf Course Road.",
        "It is rented furnished and serviced, not as a bare house on a long lease. Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking are included, and our team looks after the house. You can stay a night, a few weeks or many months.",
        "There are five ensuite bedrooms with walk-in closets, a modular island kitchen, a living and dining room, a bar lounge, a home theatre, a private temple, a courtyard, a rooftop lawn, a private lift, stilt parking for six cars and servant quarters.",
        "If you are looking for an unfurnished house on an 11-month lease, Catarina is not that. If you want a whole house that is ready the day you arrive, tell us your dates and we will send a quote. Companies get a GST invoice.",
      ],
    },
    occasions: [
      ["FaBriefcase", "Executive housing", "A whole house for a senior posting.", "/catarina/luxury-villa-stay-gurugram"],
      ["FaLaptop", "By the month", "Furnished and serviced, billed monthly.", "/catarina/long-stay-room-furnished-villa-gurgaon"],
      ["FaUsers", "Families", "Space for children and visiting parents.", "/catarina/family-get-together-venue-gurgaon"],
      ["FaHome", "5 BHK villa", "The house, room by room.", "/catarina/5-bhk-villa-gurugram"],
      ["FaBed", "One room", "An ensuite room on its own.", "/catarina/room-in-villa-gurgaon"],
      ["FaPaw", "With pets", "Pets are welcome.", "/catarina/pet-friendly-villa-gurgaon"],
    ],
    photos: ["staircase", "living-room", "dining", "bedroom-suite", "courtyard", "stilt-parking"],
    highlights: [
      ["FaHome", "Independent villa, the whole building"],
      ["FaHome", "Gated community in Sushant Lok 3"],
      ["FaBed", "Five ensuite bedrooms"],
      ["FaUtensils", "Furnished, with kitchenware and linen"],
      ["FaHome", "Daily housekeeping"],
      ["FaWifi", "300 Mbps Wi-Fi and 100% power backup"],
      ["FaCar", "Stilt parking for six cars"],
      ["FaHome", "Private lift and servant quarters"],
    ],
    faqs: [
      { question: "Is there an independent villa for rent in Gurgaon?", answer: "Yes. Catarina by Sandane Homes is an independent, furnished 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, rented by the night, the week or the month." },
      { question: "Is it furnished or unfurnished?", answer: "Furnished and serviced, with daily housekeeping, Wi-Fi, power backup and parking included. It is not offered as an unfurnished house on a long lease." },
      { question: "Is it the whole building?", answer: "Yes. It is an independent villa of about 6,000 sq ft on a 418 sq yd plot, not a floor in a builder house." },
      { question: "How long can I rent it for?", answer: "From one night to many months. Long stays are billed by the month." },
      { question: "Is there a deposit or brokerage?", answer: "There is no broker: you book directly with Sandane Homes. Ask us about the terms for your dates." },
      { question: "Can a company rent it for an employee?", answer: "Yes. Companies get a GST invoice." },
      { question: "How much does it cost?", answer: "We do not publish prices. The rate depends on the dates, the number of guests or rooms and the length of stay. WhatsApp +91 88262 69690 for a quote." },
    ],
  },
  {
    slug: "corporate-housing-villa-gurgaon",
    path: "/catarina/corporate-housing-villa-gurgaon",
    metaTitle: "Corporate Housing in a Villa, Gurgaon | Rooms or Whole 5 BHK",
    metaDescription: "Corporate housing in a serviced villa in Gurgaon: book one ensuite room for an employee or the whole 5 BHK for a team, by the week or month, with a GST invoice.",
    breadcrumb: "Corporate housing",
    formPlan: "staycation",
    formHeading: "Check Availability for Your Team",
    guides: [
      ["corporate-housing-villa-vs-serviced-apartment-vs-hotel-gurgaon", "Villa, serviced apartment or hotel?"],
      ["project-team-accommodation-gurugram-shared-4bhk-homes", "Housing a project team"],
      ["corporate-relocation-checklist-moving-employees-to-gurgaon", "Relocation checklist for HR"],
      ["long-stay-expats-gurgaon-villa-or-room-monthly", "Long stays for expats and teams"],
    ],
    h1: { top: "Catarina by Sandane Homes", main: "Corporate Housing", sub: "in a Serviced Villa, Gurgaon" },
    stat: { number: "5", label: "ensuite rooms" },
    heroPhoto: "living-room",
    intro: {
      eyebrow: "Sushant Lok 3 · Sector 57 · By the week or month",
      title: "Corporate Housing That Feels <br /> Like a Home, Not a Hotel",
      paragraphs: [
        "Catarina by Sandane Homes is a fully furnished 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. Companies use it two ways: one ensuite room for an employee on a posting or a project, or the whole villa for a team that works and lives together.",
        "Each room has its own bathroom and a walk-in closet and sleeps up to two adults and a child. The house is shared: a formal living room, an eight-seat dining room, an island kitchen, a bar lounge, a home theatre, a landscaped courtyard and a rooftop lawn, with a private lift to every floor.",
        "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking are included. Breakfast is not included; the kitchen is there for guests to cook. The company gets a GST invoice, by the week or by the month.",
        "Tell us who is coming, for how long and where they work, and we will confirm the rooms and send a quote. For employees who need a whole apartment for 30 days or more, our Residences homes in Sectors 27 and 58 are the other option.",
      ],
    },
    occasions: [
      ["FaBed", "One employee", "A single ensuite room by the week or month.", "/catarina/single-room-corporate-stay-gurgaon"],
      ["FaUsers", "A project team", "Five rooms, one villa, one invoice.", "/catarina/project-team-accommodation-gurgaon"],
      ["FaBriefcase", "Visiting executives", "A quiet guest house for head-office visits.", "/catarina/executive-guest-house-villa-gurgaon"],
      ["FaLaptop", "Long stays", "A room for weeks or months.", "/catarina/long-stay-room-furnished-villa-gurgaon"],
      ["FaGlassCheers", "Team offsites", "A day for strategy and dinner.", "/catarina/corporate-offsite-venue-gurgaon"],
      ["FaHome", "Apartments for 30+ days", "Our furnished Residences homes.", "/gurugram-corporate-housing"],
    ],
    photos: ["living-room", "bedroom-suite", "dining", "kitchen", "walk-in-closet", "rooftop-lawn"],
    highlights: [
      ["FaBed", "Five ensuite rooms with walk-in closets"],
      ["FaLaptop", "300 Mbps Wi-Fi and 100% power backup"],
      ["FaHome", "Daily housekeeping and a private lift"],
      ["FaBriefcase", "GST invoice to the company"],
      ["FaUtensils", "Island kitchen and eight-seat dining room"],
      ["FaFilm", "Living room, bar lounge and home theatre"],
      ["FaLeaf", "Rooftop lawn and courtyard"],
      ["FaCar", "Parking included, pets welcome"],
    ],
    faqs: [
      { question: "Do you offer corporate housing in Gurgaon?", answer: "Yes. At Catarina, a serviced 5 BHK villa in Sushant Lok 3 (Sector 57), companies can book one ensuite room for an employee or the whole villa for a team, by the week or by the month." },
      { question: "Is this a hotel or serviced apartment?", answer: "Neither. It is a private villa with five ensuite rooms and shared living spaces, looked after daily by our team. It suits people who would rather live in a house than a hotel." },
      { question: "What is included?", answer: "For a room: daily housekeeping, 300 Mbps Wi-Fi, 100% power backup, parking, a private lift and shared use of the kitchen, dining and living rooms, bar lounge, home theatre, courtyard and rooftop lawn. For a whole-villa monthly stay, ask us for the full list." },
      { question: "Is breakfast or food included?", answer: "No. Breakfast is not included. Guests can cook in the island kitchen or order in." },
      { question: "How long can employees stay?", answer: "From a single night to many months. Longer stays are billed by the week or month." },
      { question: "Can the company pay and get a GST invoice?", answer: "Yes. We invoice the company with GST, by the week or by the month." },
      { question: "Can you host employees from abroad?", answer: "Yes. As the law requires, we report every foreign guest's stay to the FRRO through Form C, so we ask for passport and visa copies at check-in. We can help in English and Japanese." },
      { question: "What if the employee needs a whole apartment?", answer: "For stays of 30 days or more, Residences by Sandane Homes rents furnished 3 and 4 BHK homes in Sectors 27 and 58 on one monthly GST invoice." },
      { question: "How much does it cost?", answer: "We do not publish prices. The rate depends on the dates, the number of rooms and the length of stay. WhatsApp +91 88262 69690 for a quote." },
    ],
  },
  {
    slug: "executive-guest-house-villa-gurgaon",
    path: "/catarina/executive-guest-house-villa-gurgaon",
    metaTitle: "Executive Guest House in Gurgaon | Private 5 BHK Villa",
    metaDescription: "A private villa as your company guest house in Gurgaon: ensuite rooms for visiting executives and clients near Golf Course Road, by the night or month, with a GST invoice.",
    breadcrumb: "Executive guest house",
    formPlan: "staycation",
    formHeading: "Check Rooms for Your Visitors",
    guides: [
      ["corporate-housing-villa-vs-serviced-apartment-vs-hotel-gurgaon", "Villa, serviced apartment or hotel?"],
      ["corporate-guest-house-vs-serviced-apartments-gurgaon-comparison", "Guest house or serviced apartments?"],
      ["corporate-offsite-leadership-day-villa-gurgaon", "A leadership day at the villa"],
      ["sushant-lok-3-sector-57-gurugram-area-guide", "The Sushant Lok 3 area"],
    ],
    h1: { top: "Catarina by Sandane Homes", main: "An Executive Guest House", sub: "in Gurgaon, Without Running One" },
    stat: { number: "5", label: "ensuite rooms" },
    heroPhoto: "living-foyer",
    intro: {
      eyebrow: "Sushant Lok 3 · Sector 57 · Near Golf Course Road",
      title: "A Guest House for Your Visitors, <br /> Looked After Every Day",
      paragraphs: [
        "When directors, auditors or clients visit the Gurgaon office, a hotel room is the default. A private villa is often the better welcome: a quiet ensuite room, a proper dining table, and a living room where people can talk after a long day.",
        "Catarina by Sandane Homes is a fully furnished 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road. Book one room for a single visitor or several rooms for a delegation, by the night or for the month, without leasing, furnishing or staffing a guest house yourself.",
        "Every room is ensuite with a walk-in closet. Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup, parking and a private lift are included, and the company gets a GST invoice. Breakfast is not included.",
        "For a visit that ends in a dinner or a working session, the dining room seats eight and the living room, bar lounge and rooftop lawn are there for the evening. Tell us the dates and who is coming.",
      ],
    },
    occasions: [
      ["FaBriefcase", "Head-office visits", "Rooms for directors and auditors.", "/catarina/corporate-housing-villa-gurgaon"],
      ["FaUsers", "Client delegations", "Several rooms in one house.", "/catarina/project-team-accommodation-gurgaon"],
      ["FaUtensils", "Working dinners", "An eight-seat dining room.", "/catarina/corporate-offsite-venue-gurgaon"],
      ["FaBed", "One visitor", "A single room by the night.", "/catarina/room-in-villa-gurgaon"],
      ["FaLaptop", "Longer visits", "A room by the week or month.", "/catarina/single-room-corporate-stay-gurgaon"],
      ["FaHome", "Monthly guest house", "A whole apartment from 30 days.", "/corporate-guest-house-gurgaon"],
    ],
    photos: ["living-foyer", "bedroom-suite", "dining", "bar-lounge", "courtyard", "rooftop-lawn"],
    highlights: [
      ["FaBed", "Five ensuite rooms with walk-in closets"],
      ["FaLaptop", "300 Mbps Wi-Fi and 100% power backup"],
      ["FaHome", "Daily housekeeping and a private lift"],
      ["FaBriefcase", "GST invoice to the company"],
      ["FaUtensils", "Island kitchen and eight-seat dining room"],
      ["FaFilm", "Living room, bar lounge and home theatre"],
      ["FaLeaf", "Rooftop lawn and courtyard"],
      ["FaCar", "Parking included, pets welcome"],
    ],
    faqs: [
      { question: "Can a company use Catarina as a guest house in Gurgaon?", answer: "Yes. Companies book one or more of the five ensuite rooms for visiting executives, auditors and clients, by the night, week or month, with a GST invoice." },
      { question: "Can different colleagues use the same room through the month?", answer: "Yes, if the company books the room for the month. Tell us who is arriving and when, so we can register each guest at check-in." },
      { question: "Do visitors share the house with others?", answer: "If you book some rooms, other room guests may stay in the rest. If you want the house to yourselves, book the whole villa." },
      { question: "Can we hold a working dinner or meeting there?", answer: "Yes. The dining room seats eight, and the living room and rooftop lawn work for a smaller session. Tell us the plan when you enquire." },
      { question: "Is breakfast included?", answer: "No. Breakfast is not included. Guests can use the island kitchen or order in." },
      { question: "Can the company pay and get a GST invoice?", answer: "Yes. We invoice the company with GST, by the week or by the month." },
      { question: "Can you host employees from abroad?", answer: "Yes. As the law requires, we report every foreign guest's stay to the FRRO through Form C, so we ask for passport and visa copies at check-in. We can help in English and Japanese." },
      { question: "Do you also run monthly corporate guest houses?", answer: "Yes. Residences by Sandane Homes rents whole furnished 3 and 4 BHK homes in Gurgaon as company guest houses, from 30 days." },
      { question: "How much does it cost?", answer: "We do not publish prices. The rate depends on the dates, the number of rooms and the length of stay. WhatsApp +91 88262 69690 for a quote." },
    ],
  },
  {
    slug: "project-team-accommodation-gurgaon",
    path: "/catarina/project-team-accommodation-gurgaon",
    metaTitle: "Project Team Accommodation in Gurgaon | 5-Room Villa",
    metaDescription: "House a project team in one furnished villa in Gurgaon: five ensuite rooms, a shared kitchen and living spaces, daily housekeeping and one GST invoice, by the week or month.",
    breadcrumb: "Project team stay",
    formPlan: "staycation",
    formHeading: "Check Availability for Your Team",
    guides: [
      ["project-team-accommodation-gurugram-shared-4bhk-homes", "Housing a project team for 6–18 months"],
      ["villa-for-india-office-setup-team-gurgaon", "A villa for an India office set-up team"],
      ["corporate-housing-villa-vs-serviced-apartment-vs-hotel-gurgaon", "Villa, serviced apartment or hotel?"],
      ["group-stay-gurgaon-hotel-vs-villa", "Group stay: hotel or villa?"],
    ],
    h1: { top: "Catarina by Sandane Homes", main: "Project Team Accommodation", sub: "in One Villa, Gurgaon" },
    stat: { number: "5", label: "ensuite rooms" },
    heroPhoto: "dining",
    intro: {
      eyebrow: "Sushant Lok 3 · Sector 57 · By the week or month",
      title: "One House for the Whole Team, <br /> One Invoice for the Company",
      paragraphs: [
        "A team on a project in Gurgaon for a few weeks or months can spread across five hotel rooms, or live in one house. Catarina by Sandane Homes is a fully furnished 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, that a company can book whole for its team.",
        "That is five colleagues with an ensuite room each, or up to ten if two share; each room sleeps up to two adults and a child. The team shares an island kitchen, an eight-seat dining room, a living room, a bar lounge, a home theatre, a courtyard and a rooftop lawn, with a private lift to every floor.",
        "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking are included, so people can work from the house on the days they are not on site. Breakfast is not included. The company gets one GST invoice, by the week or by the month.",
        "Smaller team? Book two or three rooms instead. Tell us the headcount, the dates and where the site is, and we will confirm availability and send a quote.",
      ],
    },
    occasions: [
      ["FaUsers", "The whole villa", "All five rooms for one team.", "/catarina/luxury-villa-stay-gurugram"],
      ["FaBed", "A few rooms", "Two or three rooms for a smaller team.", "/catarina/group-stay-gurgaon"],
      ["FaBriefcase", "Corporate housing", "Rooms or the villa by the month.", "/catarina/corporate-housing-villa-gurgaon"],
      ["FaLaptop", "Work from the house", "Fast Wi-Fi and full power backup.", "/catarina/serviced-villa-gurgaon"],
      ["FaGlassCheers", "Team evenings", "The rooftop lawn and bar lounge.", "/catarina/office-party-venue-gurgaon"],
      ["FaHome", "Longer projects", "Furnished apartments from 30 days.", "/gurugram-corporate-housing"],
    ],
    photos: ["dining", "kitchen", "bedroom-suite", "living-room", "bar-lounge", "rooftop-lawn"],
    highlights: [
      ["FaBed", "Five ensuite rooms with walk-in closets"],
      ["FaLaptop", "300 Mbps Wi-Fi and 100% power backup"],
      ["FaHome", "Daily housekeeping and a private lift"],
      ["FaBriefcase", "GST invoice to the company"],
      ["FaUtensils", "Island kitchen and eight-seat dining room"],
      ["FaFilm", "Living room, bar lounge and home theatre"],
      ["FaLeaf", "Rooftop lawn and courtyard"],
      ["FaCar", "Parking included, pets welcome"],
    ],
    faqs: [
      { question: "Can a project team stay together in one villa in Gurgaon?", answer: "Yes. A company can book all five ensuite rooms at Catarina, a furnished villa in Sushant Lok 3 (Sector 57), by the week or by the month." },
      { question: "How many people can stay?", answer: "Five people with a room each, or up to ten if two share. Each room sleeps up to two adults and a child." },
      { question: "Can the team work from the house?", answer: "Yes. There is 300 Mbps Wi-Fi and 100% power backup, and the dining room and living room work as a team table on non-site days." },
      { question: "Can we book only some of the rooms?", answer: "Yes. Rooms can be booked one at a time, so a team of two or three can book only what it needs." },
      { question: "Is food included?", answer: "No. Breakfast is not included. The team can cook in the island kitchen or order in." },
      { question: "Can the company pay and get a GST invoice?", answer: "Yes. We invoice the company with GST, by the week or by the month." },
      { question: "Can you host employees from abroad?", answer: "Yes. As the law requires, we report every foreign guest's stay to the FRRO through Form C, so we ask for passport and visa copies at check-in. We can help in English and Japanese." },
      { question: "How much does it cost?", answer: "We do not publish prices. The rate depends on the dates, the number of rooms and the length of stay. WhatsApp +91 88262 69690 for a quote." },
    ],
  },
  {
    slug: "single-room-corporate-stay-gurgaon",
    path: "/catarina/single-room-corporate-stay-gurgaon",
    metaTitle: "1 Room for Corporate Stays in Gurgaon | Ensuite, Monthly",
    metaDescription: "A single furnished ensuite room for a corporate stay in Gurgaon, by the week or month: an alternative to a 1 BHK service apartment, with housekeeping, Wi-Fi and a GST invoice.",
    breadcrumb: "Single room for work",
    formPlan: "room",
    formHeading: "Check Room Availability for Your Dates",
    guides: [
      ["room-in-boutique-villa-gurgaon-long-stay-guide", "What a long stay in a room includes"],
      ["monthly-room-rent-gurgaon-golf-course-road-guide", "Renting a room by the month"],
      ["corporate-housing-villa-vs-serviced-apartment-vs-hotel-gurgaon", "Villa, serviced apartment or hotel?"],
      ["relocating-to-gurgaon-temporary-stay-guide", "Where to stay while house hunting"],
    ],
    h1: { top: "Catarina by Sandane Homes", main: "One Room for a Corporate Stay", sub: "in Gurgaon, by the Week or Month" },
    stat: { number: "1", label: "room, all yours" },
    heroPhoto: "bedroom-suite",
    intro: {
      eyebrow: "Sushant Lok 3 · Sector 57 · Instead of a 1 BHK",
      title: "A Furnished Room for Work Stays, <br /> Without a Lease",
      paragraphs: [
        "Someone coming to Gurgaon alone for a project, a training or the first months of a new job usually looks for a 1 BHK service apartment. A single ensuite room at Catarina by Sandane Homes is another way: a furnished room in a 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, booked by the week or by the month.",
        "To be clear, this is a room in a shared house, not a 1 BHK flat. The bedroom and its bathroom and walk-in closet are yours; the island kitchen, dining room, living room, bar lounge, home theatre, courtyard and rooftop lawn are shared with the other room guests.",
        "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup, parking and a private lift are included, and pets are welcome. Breakfast is not included. Companies get a GST invoice; individuals pay directly.",
        "Tell us the dates and we will confirm the room and send a quote. If you would rather have a whole apartment, our Residences homes start at 30 days.",
      ],
    },
    occasions: [
      ["FaBriefcase", "Projects and training", "One room for the length of the work.", "/catarina/corporate-housing-villa-gurgaon"],
      ["FaHome", "New job in Gurgaon", "A base while you look for a flat.", "/catarina/homestay-gurgaon"],
      ["FaLaptop", "Long stays", "A room by the month.", "/catarina/long-stay-room-furnished-villa-gurgaon"],
      ["FaBed", "A few nights", "One room by the night.", "/catarina/room-in-villa-gurgaon"],
      ["FaPaw", "With your pet", "Pets are welcome.", "/catarina/pet-friendly-villa-gurgaon"],
      ["FaUsers", "Bringing colleagues", "Two or more rooms for a team.", "/catarina/project-team-accommodation-gurgaon"],
    ],
    photos: ["bedroom-suite", "walk-in-closet", "kitchen", "dining", "living-room", "rooftop-lawn"],
    highlights: [
      ["FaBed", "Five ensuite rooms with walk-in closets"],
      ["FaLaptop", "300 Mbps Wi-Fi and 100% power backup"],
      ["FaHome", "Daily housekeeping and a private lift"],
      ["FaBriefcase", "GST invoice to the company"],
      ["FaUtensils", "Island kitchen and eight-seat dining room"],
      ["FaFilm", "Living room, bar lounge and home theatre"],
      ["FaLeaf", "Rooftop lawn and courtyard"],
      ["FaCar", "Parking included, pets welcome"],
    ],
    faqs: [
      { question: "Do you have 1 BHK service apartments for corporate stays in Gurgaon?", answer: "Not 1 BHK flats. Catarina offers single ensuite rooms in a furnished villa in Sushant Lok 3 (Sector 57), by the week or month, which many people use instead of a 1 BHK for a work stay." },
      { question: "What is mine and what is shared?", answer: "The bedroom, its bathroom and its walk-in closet are yours. The kitchen, dining room, living room, bar lounge, home theatre, courtyard and rooftop lawn are shared with the other room guests." },
      { question: "What is included?", answer: "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup, parking and a private lift. Breakfast is not included." },
      { question: "Can I stay for a month or longer?", answer: "Yes. Rooms can be booked by the week or by the month, and extended." },
      { question: "Can my company pay?", answer: "Yes. Companies get a GST invoice. You can also pay yourself." },
      { question: "Can you host employees from abroad?", answer: "Yes. As the law requires, we report every foreign guest's stay to the FRRO through Form C, so we ask for passport and visa copies at check-in. We can help in English and Japanese." },
      { question: "Can I get a whole apartment instead?", answer: "Yes, from 30 days: Residences by Sandane Homes rents furnished 3 and 4 BHK homes in Sectors 27 and 58." },
      { question: "How much does it cost?", answer: "We do not publish prices. The rate depends on the dates, the number of rooms and the length of stay. WhatsApp +91 88262 69690 for a quote." },
    ],
  },
  {
    slug: 'christmas-new-year-staycation-gurgaon',
    path: '/catarina/christmas-new-year-staycation-gurgaon',
    metaTitle: 'Christmas & New Year Staycation in Gurgaon 2026 | Villa',
    metaDescription: 'A Christmas or New Year staycation in Gurgaon: book Catarina, a private 5 BHK villa in Sushant Lok 3, for the long weekends, or one ensuite room by the night.',
    breadcrumb: 'Christmas & New Year staycation',
    formPlan: 'staycation',
    formHeading: 'Check Dates for Christmas or New Year',
    guides: [
      ['christmas-party-villa-gurgaon-2026', 'Planning Christmas at a villa in Gurgaon'],
      ['new-years-eve-with-family-and-kids-gurgaon-2026', 'New Year\'s Eve with family and kids'],
      ['new-years-eve-party-gurgaon-2026-guide', 'Planning a New Year\'s Eve party in Gurgaon'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Christmas & New Year Staycation', sub: 'in Gurgaon' },
    stat: { number: '2', label: 'long weekends' },
    heroPhoto: 'living-room',
    intro: {
      eyebrow: 'Christmas & New Year 2026',
      title: 'Two Long Weekends, <br /> One House in the City',
      paragraphs: [
        'This year the holidays line up well. Christmas Day 2026 is a Friday, so Friday 25 to Sunday 27 December is a long weekend. New Year\'s Eve is a Thursday and New Year\'s Day 2027 a Friday, a restricted holiday on the central government list for Delhi, so if your office gives it, Thursday 31 December runs into Sunday 3 January.',
        'Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, for a staycation without the drive out of town. Book the whole villa for your family or friends, up to 20 guests, with five ensuite bedrooms, a home theatre for the holiday films, a bar lounge, a rooftop lawn in the winter sun and a courtyard for a bonfire on a cold night.',
        'Just two of you, or one small family? The five ensuite suites can also be booked one at a time by the night, for up to two adults and a child per room, with shared use of the living rooms, kitchen, theatre and rooftop. Holiday dates go first, so WhatsApp +91 88262 69690 with your dates.',
      ],
    },
    occasions: [
      ['FaTree', 'Christmas weekend', 'Friday 25 to Sunday 27 December, with Christmas lunch at an eight-seat dining table.', '/catarina/christmas-party-villa-gurgaon'],
      ['FaGlassCheers', 'New Year long weekend', 'Thursday 31 December to Sunday 3 January, with the countdown on the rooftop.', '/catarina/new-year-party-villa-gurgaon'],
      ['FaHome', 'Family holiday stay', 'Grandparents, children and cousins under one roof, a room for every family.', '/catarina/family-get-together-venue-gurgaon'],
      ['FaHeart', 'Couples', 'A suite for two, or a few couples taking the whole villa together.', '/catarina/new-year-party-for-couples-gurgaon'],
      ['FaBed', 'One room only', 'Book a single ensuite suite by the night for the holidays.', '/catarina/room-in-villa-gurgaon'],
      ['FaFire', 'Winter evenings', 'A bonfire in the courtyard and drinks in the bar lounge.', '/catarina/winter-party-villa-gurgaon'],
      ['FaFilm', 'Holiday films', 'A home theatre for the films you watch every December.'],
      ['FaPaw', 'Bring the dog', 'Pets are welcome, so nobody stays home.', '/catarina/pet-friendly-villa-gurgaon'],
    ],
    photos: ['living-room', 'bedroom-suite', 'rooftop-lawn', 'dining', 'bar-lounge', 'courtyard'],
    highlights: [
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaFilm', 'A home theatre'],
      ['FaCocktail', 'A bar lounge; bring your own drinks with no corkage'],
      ['FaLeaf', 'Rooftop terrace with a lawn, and a landscaped courtyard'],
      ['FaUtensils', 'A modular island kitchen and an eight-seat dining room'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaWifi', 'Daily housekeeping and 300 Mbps Wi-Fi'],
      ['FaBolt', '100% power backup and a private lift'],
    ],
    faqs: [
      { question: 'Is Christmas 2026 a long weekend?', answer: 'Yes. Christmas Day 2026 is a Friday and a gazetted holiday, so Friday 25 to Sunday 27 December is a three-day weekend.' },
      { question: 'Is New Year 2027 a long weekend?', answer: 'It can be. New Year\'s Eve 2026 is a Thursday and New Year\'s Day 2027 is a Friday, a restricted holiday on the central government list for Delhi. If your office gives it, you have Thursday night to Sunday 3 January.' },
      { question: 'Can we book Catarina for both Christmas and New Year?', answer: 'Yes, subject to availability. Tell us both sets of dates on WhatsApp at +91 88262 69690 and we will check them together.' },
      { question: 'Can I book just one room for the holidays?', answer: 'Yes. The five ensuite suites can be booked one at a time by the night, the week or the month, for up to two adults and a child per room, with shared use of the living and dining rooms, kitchen, bar lounge, home theatre, courtyard and rooftop.' },
      { question: 'How many guests can stay?', answer: 'Up to 20 guests when you book the whole villa, with five ensuite bedrooms. A single room takes two adults and a child.' },
      { question: 'Is breakfast included?', answer: 'No. Breakfast is not included, but there is a modular island kitchen and an eight-seat dining room for a holiday lunch.' },
      { question: 'Can we have a bonfire?', answer: 'Yes. A bonfire is allowed. Mention it when you book and we will share the house rules for it.' },
      { question: 'How much is a holiday stay?', answer: 'We do not publish prices. The rate depends on the dates and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'new-year-party-for-couples-gurgaon',
    path: '/catarina/new-year-party-for-couples-gurgaon',
    metaTitle: 'New Year\'s Eve for Couples in Gurgaon | Private Villa',
    metaDescription: 'New Year\'s Eve 2026 for couples in Gurgaon: a few couples take Catarina, a 5 BHK villa in Sushant Lok 3, with an ensuite room each, or book one suite for two.',
    breadcrumb: 'New Year for couples',
    formPlan: 'party',
    formHeading: 'Check New Year\'s Eve for Your Group',
    guides: [
      ['new-years-eve-party-gurgaon-2026-guide', 'Planning a New Year\'s Eve party in Gurgaon'],
      ['couple-staycation-gurgaon-private-villa', 'A couple staycation: a whole villa for two'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'New Year\'s Eve for Couples', sub: 'in Gurgaon' },
    stat: { number: '5', label: 'ensuite rooms, one per couple' },
    heroPhoto: 'rooftop-lawn',
    intro: {
      eyebrow: 'New Year\'s Eve · Thursday 31 December 2026',
      title: 'Five Couples, <br /> Five Ensuite Rooms',
      paragraphs: [
        'Couple entries, a crowded dance floor and a cab queue at one in the morning: that is New Year\'s Eve at a club. Catarina by Sandane Homes is the other way to do it. It is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, and its five bedrooms each have their own bathroom and walk-in closet, so up to five couples get a room each and nobody drives home after midnight.',
        'See in 2027 together on the rooftop lawn, set up your own bar in the bar lounge (bring your own drinks, no corkage), light a bonfire in the courtyard and finish with a film in the home theatre. Couples with a child can bring them too: each room takes two adults and a child.',
        'Only the two of you? A single ensuite suite can be booked by the night as well, with shared use of the house. New Year\'s Eve 2026 is a Thursday, so if your office gives Friday off you can stay the long weekend. WhatsApp +91 88262 69690 to check the date.',
      ],
    },
    occasions: [
      ['FaHeart', 'A few couples together', 'Two to five couples with a room each, and the house to yourselves.'],
      ['FaGlassCheers', 'Countdown on the rooftop', 'A rooftop lawn and pergola to see in 2027.', '/catarina/rooftop-party-venue-gurgaon'],
      ['FaCocktail', 'Your own bar', 'Bring your own drinks with no corkage.', '/catarina/byob-party-villa-gurgaon'],
      ['FaFire', 'Bonfire night', 'A bonfire is allowed for the cold night.', '/catarina/winter-party-villa-gurgaon'],
      ['FaBed', 'Just the two of you', 'Book one ensuite suite by the night.', '/catarina/room-in-villa-gurgaon'],
      ['FaSun', 'Stay the long weekend', 'Thursday 31 December to Sunday 3 January.', '/catarina/christmas-new-year-staycation-gurgaon'],
    ],
    photos: ['rooftop-lawn', 'bedroom-suite', 'bar-lounge', 'courtyard', 'living-room', 'dining'],
    highlights: [
      ['FaBed', 'Five ensuite bedrooms with walk-in closets'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaCocktail', 'A private bar lounge'],
      ['FaFilm', 'A home theatre'],
      ['FaFire', 'A courtyard where a bonfire is allowed'],
      ['FaHome', 'A private lift to every floor'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'How many couples can stay at Catarina on New Year\'s Eve?', answer: 'Up to five couples can have an ensuite room each. The villa takes up to 20 guests in all.' },
      { question: 'Can just the two of us book for New Year\'s Eve?', answer: 'Yes. A single ensuite suite can be booked by the night, with shared use of the living rooms, kitchen, bar lounge, home theatre and rooftop. Or book the whole villa for two. WhatsApp +91 88262 69690 to check the date.' },
      { question: 'Can we bring our own drinks?', answer: 'Yes. Catarina is BYOB with no corkage.' },
      { question: 'Can couples bring a child?', answer: 'Yes. Each room takes two adults and a child.' },
      { question: 'Is the villa shared with other groups on New Year\'s Eve?', answer: 'Not when you book the whole villa: it goes to one group. If you book a single room, the shared spaces are shared with the other room guests.' },
      { question: 'How much does New Year\'s Eve at Catarina cost?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'last-minute-new-year-party-venue-gurgaon',
    path: '/catarina/last-minute-new-year-party-venue-gurgaon',
    metaTitle: 'Last-Minute New Year Party Venue in Gurgaon | Catarina',
    metaDescription: 'Still no plan for New Year\'s Eve? Check if Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon, is free for up to 20 guests, or try 1 or 2 January.',
    breadcrumb: 'Last-minute New Year',
    formPlan: 'party',
    formHeading: 'Is New Year\'s Eve Still Free?',
    guides: [
      ['new-years-eve-party-gurgaon-2026-guide', 'Planning a New Year\'s Eve party in Gurgaon'],
      ['winter-house-party-gurgaon-bonfire-guide', 'A winter house party with a bonfire'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Last-Minute New Year Party', sub: 'Venue in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'bar-lounge',
    intro: {
      eyebrow: 'New Year\'s Eve · Thursday 31 December 2026',
      title: 'Plans Fell Through? <br /> Check Catarina First',
      paragraphs: [
        'The club is sold out, the house party got cancelled, or the group only just agreed. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, for a New Year\'s Eve party of up to 20 guests, and a private villa needs very little setting up: the bar lounge, home theatre, rooftop lawn and five ensuite bedrooms are already there.',
        'Because you bring your own drinks with no corkage and arrange your own food, a party can come together in a day or two. A bonfire is allowed in the courtyard, and guests can stay over instead of looking for a cab after midnight.',
        'We will tell you straight away if 31 December is free. If it is not, New Year\'s Day (Friday 1 January) and Saturday 2 January are good nights for the same party, and many of your friends will be free then too. WhatsApp +91 88262 69690 with the date and the number of guests.',
      ],
    },
    occasions: [
      ['FaGlassCheers', 'New Year\'s Eve party', 'Up to 20 guests, with the countdown on the rooftop.', '/catarina/new-year-party-villa-gurgaon'],
      ['FaSun', 'New Year\'s Day instead', 'Friday 1 January 2027: a lunch or a second party.'],
      ['FaMoon', 'The weekend after', 'Saturday 2 January, when everyone has slept it off.'],
      ['FaHeart', 'A few couples', 'A room each for up to five couples.', '/catarina/new-year-party-for-couples-gurgaon'],
      ['FaGift', 'Send the invite tonight', 'A free WhatsApp invite maker for your party.', '/catarina/party-invite-maker'],
      ['FaUsers', 'Split the cost', 'Work out each person\'s share before you book.', '/catarina/party-cost-splitter'],
    ],
    photos: ['bar-lounge', 'rooftop-lawn', 'living-room', 'courtyard', 'dining', 'bedroom-suite'],
    highlights: [
      ['FaCocktail', 'A bar lounge; bring your own drinks with no corkage'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaFilm', 'A home theatre'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaFire', 'A courtyard where a bonfire is allowed'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBolt', '100% power backup'],
      ['FaPaw', 'Pets welcome'],
    ],
    faqs: [
      { question: 'Is Catarina still free for New Year\'s Eve 2026?', answer: 'WhatsApp +91 88262 69690 with the date and the number of guests and we will tell you straight away.' },
      { question: 'How quickly can we book?', answer: 'As soon as we confirm the date and the rate. You bring your own drinks and arrange your own food, so there is little to set up.' },
      { question: 'What if 31 December is already booked?', answer: 'Ask about New Year\'s Day, Friday 1 January 2027, or Saturday 2 January. The same party works on either night.' },
      { question: 'How many guests can come?', answer: 'Up to 20 guests.' },
      { question: 'Can guests stay overnight?', answer: 'Yes. Catarina has five ensuite bedrooms, so guests can stay over instead of driving home after midnight.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date and the number of guests. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'holi-long-weekend-staycation-gurgaon',
    path: '/catarina/holi-long-weekend-staycation-gurgaon',
    metaTitle: 'Holi 2027 Long Weekend Staycation in Gurgaon | Private Villa',
    metaDescription: 'Holi 2027 is Tuesday 23 March and Good Friday is 26 March: take three days off for nine days, 20 to 28 March. Spend Holi at Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon.',
    breadcrumb: 'Holi long weekend 2027',
    formPlan: 'staycation',
    formHeading: 'Check the Holi Weekend',
    guides: [
      ['holi-2027-date-long-weekend-gurgaon', 'Holi 2027: date, long weekend and a safe Holi'],
      ['staycation-gurgaon-with-activities-weekend-ideas', 'A staycation in Gurgaon with things to do'],
      ['couple-staycation-gurgaon-private-villa', 'A couple staycation for two'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Holi Long Weekend 2027', sub: 'Staycation in Gurgaon' },
    stat: { number: '9', label: 'days for 3 days of leave' },
    heroPhoto: 'courtyard',
    intro: {
      eyebrow: 'Holika Dahan Monday 22 March, Holi Tuesday 23 March 2027',
      title: 'Holi at Home, <br /> With Room for Everyone',
      paragraphs: [
        'In 2027 Holika Dahan falls on Monday 22 March and Holi on Tuesday 23 March, with Good Friday on 26 March. Take Monday 22, Wednesday 24 and Thursday 25 March off and you have nine days, from Saturday 20 to Sunday 28 March. For a shorter break, take only Monday off: Saturday 20 to Tuesday 23 March is four days.',
        'Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. Book the whole villa for family coming in for Holi, with five ensuite bedrooms, an island kitchen for gujiya and thandai, a home theatre, a bar lounge and a rooftop lawn. You bring your own drinks with no corkage, and pets are welcome. Or book a single ensuite room for two by the night.',
        'Planning to play with colours? Tell us when you enquire, and we will confirm which outdoor areas you can use and what clean-up is needed. Long weekends book up first, so WhatsApp +91 88262 69690 early with your dates and the number of guests.',
      ],
    },
    occasions: [
      ['FaHome', 'Family Holi', 'Five ensuite rooms for relatives coming in for the festival.', '/catarina/family-get-together-venue-gurgaon'],
      ['FaUsers', 'Friends\' Holi lunch', 'A day booking for a Holi lunch with friends, up to 20 guests.', '/catarina/villa-on-rent-for-one-day-gurgaon'],
      ['FaSun', 'The whole nine days', 'Stay from Saturday 20 to Sunday 28 March.', '/catarina/staycation-gurgaon'],
      ['FaFilm', 'A film after the colours', 'Wind down in the home theatre.', '/catarina/private-theatre-party-gurgaon'],
      ['FaPaw', 'Bring the dog', 'Pets are welcome; keep them indoors, away from the colours.', '/catarina/pet-friendly-villa-gurgaon'],
      ['FaBed', 'Just the two of you', 'A single ensuite room by the night.', '/catarina/room-in-villa-gurgaon'],
    ],
    photos: ['courtyard', 'rooftop-lawn', 'living-room', 'kitchen', 'bedroom-suite', 'bar-lounge'],
    highlights: [
      ['FaBed', 'Five ensuite bedrooms, or a single room'],
      ['FaSun', 'Rooftop lawn and a courtyard'],
      ['FaUtensils', 'An island kitchen for gujiya and thandai'],
      ['FaFilm', 'A home theatre'],
      ['FaCocktail', 'A bar lounge; bring your own drinks with no corkage'],
      ['FaPrayingHands', 'A private prayer room'],
      ['FaPaw', 'Pets welcome'],
      ['FaCar', 'Covered stilt parking for six cars'],
    ],
    faqs: [
      { question: 'When is Holi in 2027?', answer: 'Holika Dahan is on Monday 22 March 2027 and Holi (Dhulandi) on Tuesday 23 March 2027, on the central government holiday list for Delhi. Haryana and private offices can differ, so check your own list.' },
      { question: 'Is there a long weekend for Holi 2027?', answer: 'Yes. Take Monday 22 March off for four days, Saturday 20 to Tuesday 23 March. Take Monday 22, Wednesday 24 and Thursday 25 March off as well, and Good Friday (26 March) gives you nine days, Saturday 20 to Sunday 28 March.' },
      { question: 'Can we play Holi with colours at Catarina?', answer: 'Tell us when you enquire. We will confirm which outdoor areas can be used for colours and what clean-up is needed before you book.' },
      { question: 'How many people can come?', answer: 'Catarina has five ensuite bedrooms for an overnight stay. For a Holi lunch or party, up to 20 guests.' },
      { question: 'Can we book just for Holi day?', answer: 'Yes. Day bookings with no overnight stay are available, or book the nights around Holi.' },
      { question: 'Is food included?', answer: 'No. Breakfast and meals are not included. Use the island kitchen, or order in.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the dates and what you book. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'kids-birthday-party-venue-gurgaon',
    path: '/catarina/kids-birthday-party-venue-gurgaon',
    metaTitle: 'Kids Birthday Party Venue in Gurgaon | Villa with Theatre',
    metaDescription: 'A private villa for a children\'s birthday in Gurgaon: a home theatre for a film, a rooftop lawn and courtyard for games, an island kitchen and a lift. Up to 20 guests, near Golf Course Road.',
    breadcrumb: 'Kids\' birthday party venue',
    formPlan: 'party',
    formHeading: 'Check a Date for the Birthday',
    guides: [
      ['kids-birthday-party-venue-gurgaon-villa-guide', 'Planning a kids\' birthday party in Gurgaon'],
      ['villa-for-one-day-gurgaon-day-booking', 'Booking a villa for the day'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Kids\' Birthday Party Venue', sub: 'in Gurgaon' },
    stat: { number: '20', label: 'guests, children and adults' },
    heroPhoto: 'rooftop-lawn',
    intro: {
      eyebrow: 'Sushant Lok 3, Sector 57, Gurgaon',
      title: 'A Birthday at a House, <br /> Not a Play Zone',
      paragraphs: [
        'Play zones and restaurants run birthdays in two-hour slots, with other families at the next table. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, that you book for the day: a home theatre for a film, a rooftop lawn and a courtyard for games, and an island kitchen for the cake and the food.',
        'Up to 20 guests in all, so tell us how many are children and how many are parents. A lift helps with grandparents and prams. Order the food in or cook it here, bring your own decorations and tell us your plans so we can confirm what works, and if you are booking an entertainer, mention it when you enquire. Children on the rooftop should always have an adult with them.',
        'Want cousins to stay over? Add the night, with five ensuite bedrooms. WhatsApp +91 88262 69690 with the date and the number of guests.',
      ],
    },
    occasions: [
      ['FaBaby', 'First birthday', 'A family first birthday, with room for grandparents.'],
      ['FaFilm', 'Film party', 'The birthday child picks the film for the home theatre.', '/catarina/private-theatre-party-gurgaon'],
      ['FaSun', 'Games on the lawn', 'Treasure hunts and games on the rooftop lawn and in the courtyard.'],
      ['FaBirthdayCake', 'Cake and lunch', 'An island kitchen and a dining room for the cake and the food.'],
      ['FaBed', 'Cousins\' sleepover', 'Add the night, with five ensuite bedrooms.', '/catarina/family-get-together-venue-gurgaon'],
      ['FaGift', 'Day booking', 'The villa for the day, with no overnight stay.', '/catarina/villa-on-rent-for-one-day-gurgaon'],
    ],
    photos: ['rooftop-lawn', 'courtyard', 'living-room', 'dining', 'kitchen', 'bedroom-suite'],
    highlights: [
      ['FaFilm', 'A home theatre'],
      ['FaSun', 'Rooftop lawn and a courtyard'],
      ['FaUtensils', 'An island kitchen and dining room'],
      ['FaUsers', 'Up to 20 guests'],
      ['FaBed', 'Five ensuite bedrooms for a sleepover'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBolt', '100% power backup'],
      ['FaPaw', 'Pets welcome'],
    ],
    faqs: [
      { question: 'Is Catarina a good kids\' birthday party venue in Gurgaon?', answer: 'For a small party, yes. It is a private villa you book for the day, with a home theatre, a rooftop lawn and a courtyard, for up to 20 guests in all.' },
      { question: 'How many children can come?', answer: 'Up to 20 guests in total, children and adults together. Tell us how many of each when you enquire.' },
      { question: 'Can we decorate and bring a cake?', answer: 'Yes, bring your cake. Tell us your decoration plans when you book and we will confirm what works in the villa.' },
      { question: 'Can we bring an entertainer, like a magician?', answer: 'Mention it when you enquire, with the timings, and we will confirm.' },
      { question: 'Is food provided?', answer: 'No. Order in or cook in the island kitchen. Breakfast is not included for overnight stays.' },
      { question: 'Can we book only for the afternoon?', answer: 'Yes. Day bookings with no overnight stay are available. Add the night if family wants to stay.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the date, the number of guests and how long you need the villa. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'republic-day-long-weekend-staycation-gurgaon',
    path: '/catarina/republic-day-long-weekend-staycation-gurgaon',
    metaTitle: 'Republic Day Long Weekend 2027 Staycation in Gurgaon',
    metaDescription: 'Republic Day 2027 is a Tuesday: take Monday off for four days, 23 to 26 January. Spend them at Catarina, a private 5 BHK villa in Sushant Lok 3, Gurgaon.',
    breadcrumb: 'Republic Day long weekend',
    formPlan: 'staycation',
    formHeading: 'Check the Republic Day Weekend',
    guides: [
      ['republic-day-2027-long-weekend-things-to-do-gurgaon', 'Things to do on the Republic Day long weekend'],
      ['lohri-party-at-home-gurgaon-2027-guide', 'Planning a Lohri party in January'],
      ['winter-house-party-gurgaon-bonfire-guide', 'A winter house party with a bonfire'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Republic Day Long Weekend', sub: 'Staycation in Gurgaon' },
    stat: { number: '4', label: 'days off' },
    heroPhoto: 'rooftop-lawn',
    intro: {
      eyebrow: 'Saturday 23 to Tuesday 26 January 2027',
      title: 'Four Days in January, <br /> Without the Drive',
      paragraphs: [
        'Republic Day falls on Tuesday 26 January 2027. Take Monday 25 January off and you have four days, from Saturday 23 to Tuesday 26 January. Hill stations and highways fill up on long weekends; Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, so the holiday starts as soon as you arrive.',
        'Book the whole villa for family or friends coming in from out of town, with five ensuite bedrooms, a home theatre, a bar lounge and a rooftop lawn for winter afternoons in the sun. A bonfire is allowed in the courtyard, you bring your own drinks with no corkage, and pets are welcome. Or book a single ensuite room if there are just two of you.',
        'Long weekends book up first, so ask early. WhatsApp +91 88262 69690 with your dates and the number of guests.',
      ],
    },
    occasions: [
      ['FaSun', 'Next: Holi 2027', 'Nine days for three days of leave, 20 to 28 March.', '/catarina/holi-long-weekend-staycation-gurgaon'],
      ['FaHome', 'Family visiting', 'Five ensuite rooms for relatives in from out of town.'],
      ['FaUsers', 'Friends\' getaway', 'A long weekend together, with no one driving.', '/catarina/group-stay-gurgaon'],
      ['FaFilm', 'Parade and films', 'Watch the parade on the big screen in the home theatre.', '/catarina/private-theatre-party-gurgaon'],
      ['FaFire', 'Bonfire night', 'A winter evening round a bonfire in the courtyard.', '/catarina/winter-party-villa-gurgaon'],
      ['FaPaw', 'Bring the dog', 'Pets are welcome.', '/catarina/pet-friendly-villa-gurgaon'],
      ['FaBed', 'Just the two of you', 'A single ensuite room by the night.', '/catarina/room-in-villa-gurgaon'],
    ],
    photos: ['rooftop-lawn', 'living-room', 'bedroom-suite', 'courtyard', 'dining', 'bar-lounge'],
    highlights: [
      ['FaBed', 'Five ensuite bedrooms, or a single room'],
      ['FaSun', 'Rooftop lawn for winter sun'],
      ['FaFire', 'A courtyard where a bonfire is allowed'],
      ['FaFilm', 'A home theatre'],
      ['FaCocktail', 'A bar lounge; bring your own drinks with no corkage'],
      ['FaUtensils', 'An island kitchen'],
      ['FaPaw', 'Pets welcome'],
      ['FaCar', 'Covered stilt parking for six cars'],
    ],
    faqs: [
      { question: 'When is the Republic Day long weekend in 2027?', answer: 'Republic Day is Tuesday 26 January 2027. With Monday 25 January off, you get four days: Saturday 23 to Tuesday 26 January.' },
      { question: 'Can we book Catarina for the whole long weekend?', answer: 'Yes. Book the whole villa by the night for all four nights, or a single ensuite room. WhatsApp +91 88262 69690 to check the dates.' },
      { question: 'How many people can stay?', answer: 'Catarina has five ensuite bedrooms. For a party during the weekend, up to 20 guests.' },
      { question: 'Is breakfast included?', answer: 'No. Breakfast is not included, but you can use the island kitchen.' },
      { question: 'Can we have a bonfire?', answer: 'Yes. A bonfire is allowed in the courtyard.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. The rate depends on the dates and what you book. WhatsApp +91 88262 69690 for a quote.' },
    ],
  },
  {
    slug: 'farewell-party-venue-gurgaon',
    path: '/catarina/farewell-party-venue-gurgaon',
    metaTitle: 'Farewell Party Venue in Gurgaon | Private Villa for 20',
    metaDescription: 'A farewell or retirement party venue in Gurgaon: a private 5 BHK villa in Sushant Lok 3 with a bar lounge, home theatre and rooftop lawn, for up to 20. GST invoice.',
    breadcrumb: 'Farewell party venue',
    formPlan: 'party',
    formHeading: 'Plan the Farewell',
    guides: [
      ['farewell-retirement-party-venue-gurgaon-guide', 'Planning a farewell or retirement party'],
      ['company-party-international-team-gurgaon-expats', 'A party for an international team'],
    ],
    h1: { top: 'Catarina by Sandane Homes', main: 'Farewell Party Venue', sub: 'in Gurgaon' },
    stat: { number: '20', label: 'guests max' },
    heroPhoto: 'bar-lounge',
    intro: {
      eyebrow: 'Farewells · Retirements · Going-away parties',
      title: 'A Proper Send-Off, <br /> in a Place of Your Own',
      paragraphs: [
        'A colleague moving on, a parent retiring after thirty years, a friend going abroad or an expat heading home: a farewell deserves more than a reserved table. Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, for a farewell of up to 20 guests, booked by the day or the night.',
        'Play the photo slideshow and the messages from people who could not come in the home theatre, give the speeches in the living room, and finish on the rooftop lawn. You bring your own drinks with no corkage. Companies can ask for a GST invoice, and the guest of honour can stay the night in one of five ensuite rooms.',
        'Ask about bringing in food when you enquire. WhatsApp +91 88262 69690 with the date and the number of guests.',
      ],
    },
    occasions: [
      ['FaBriefcase', 'Office farewell', 'For a colleague leaving the team.', '/catarina/office-party-venue-gurgaon'],
      ['FaCrown', 'Retirement party', 'For a parent or a long-serving colleague.'],
      ['FaGlassCheers', 'Going abroad', 'A send-off before a friend flies out.'],
      ['FaUsers', 'Expat going home', 'A goodbye for an international team.', '/blog/company-party-international-team-gurgaon-expats'],
      ['FaFilm', 'Slideshow and messages', 'The home theatre for photos and videos.', '/catarina/private-theatre-party-gurgaon'],
      ['FaBed', 'Stay the night', 'Five ensuite rooms for the guest of honour and family.'],
    ],
    photos: ['bar-lounge', 'living-room', 'rooftop-lawn', 'dining', 'courtyard', 'bedroom-suite'],
    highlights: [
      ['FaCocktail', 'A bar lounge; bring your own drinks with no corkage'],
      ['FaFilm', 'A home theatre for the slideshow'],
      ['FaLeaf', 'Rooftop terrace with a lawn and pergola'],
      ['FaUtensils', 'An eight-seat dining room and island kitchen'],
      ['FaBed', 'Five ensuite bedrooms to stay over'],
      ['FaBriefcase', 'GST invoice for companies'],
      ['FaCar', 'Covered stilt parking for six cars'],
      ['FaBolt', '100% power backup'],
    ],
    faqs: [
      { question: 'Can we host a farewell party at Catarina?', answer: 'Yes. Book the whole villa by the day or the night for a farewell or retirement party of up to 20 guests.' },
      { question: 'Can the company get a GST invoice?', answer: 'Yes. Companies can ask for a GST invoice when they book.' },
      { question: 'Can we play a slideshow or video?', answer: 'Yes. Catarina has a home theatre; ask us about the setup when you book.' },
      { question: 'Can we bring our own drinks and food?', answer: 'You bring your own drinks with no corkage. Ask us about bringing in food when you enquire.' },
      { question: 'How much does it cost?', answer: 'We do not publish prices. WhatsApp +91 88262 69690 with the date and the number of guests for a quote.' },
    ],
  },
  {
    "slug": "homestay-gurgaon",
    "path": "/catarina/homestay-gurgaon",
    "metaTitle": "Homestay in Gurgaon | Ensuite Rooms in a Private Villa",
    "metaDescription": "A homestay in Gurgaon near Golf Course Road: book one ensuite room or the whole of Catarina, a 5 BHK villa in Sushant Lok 3, by the night, week or month.",
    "breadcrumb": "Homestay",
    "formPlan": "staycation",
    "formHeading": "Check Room Availability",
    "guides": [
      [
        "room-in-villa-vs-hotel-gurgaon-golf-course-road",
        "Hotel or a room in a villa?"
      ],
      [
        "monthly-room-rent-gurgaon-golf-course-road-guide",
        "Renting a room by the month"
      ],
      [
        "pet-friendly-room-stay-gurgaon-guide",
        "A pet-friendly room in Gurgaon"
      ],
      [
        "family-staycation-villa-gurgaon-weekend",
        "A family staycation in Gurgaon"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "Homestay",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "5",
      "label": "ensuite rooms"
    },
    "heroPhoto": "living-room",
    "intro": {
      "eyebrow": "Sushant Lok 3 · Sector 57 · A room or the whole villa",
      "title": "A Home to Stay In, <br /> Not a Hotel Corridor",
      "paragraphs": [
        "People look for a homestay in Gurgaon when they want somewhere that feels like a home rather than a hotel: a quiet bedroom, a kitchen they can use and someone looking after the house. Catarina by Sandane Homes is a 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, and it works exactly that way.",
        "Book a single ensuite room by the night, the week or the month, or book the whole villa for your family or group. Each room has its own bathroom and a walk-in closet and sleeps up to two adults and a child. Room guests share the living and dining rooms, the island kitchen, the bar lounge, the home theatre, the courtyard and the rooftop lawn.",
        "Daily housekeeping, parking, 300 Mbps Wi-Fi and 100% power backup are included, a private lift serves every floor, and pets are welcome. Breakfast is not included, but the kitchen is yours to use. Companies get a GST invoice.",
        "Tell us your dates and how many of you are coming on WhatsApp, +91 88262 69690, and we will confirm availability and the rate. Catarina is in a gated community, so we share the house rules when you book."
      ]
    },
    "occasions": [
      [
        "FaBriefcase",
        "Work trips",
        "A room near Golf Course Road instead of a hotel.",
        "/catarina/villa-near-golf-course-road-gurgaon"
      ],
      [
        "FaLaptop",
        "Monthly stays",
        "A room by the month, with a GST invoice for companies.",
        "/catarina/room-in-villa-gurgaon"
      ],
      [
        "FaUsers",
        "Family visiting",
        "Rooms for relatives in town, or the whole villa.",
        "/catarina/family-staycation-gurgaon"
      ],
      [
        "FaRing",
        "Wedding guests",
        "A room each for family in town for a wedding.",
        "/catarina/villa-for-wedding-guests-gurgaon"
      ],
      [
        "FaPaw",
        "With your pet",
        "Pets are welcome.",
        "/catarina/pet-friendly-villa-gurgaon"
      ],
      [
        "FaHome",
        "The whole villa",
        "All five rooms for your group.",
        "/catarina/group-stay-gurgaon"
      ]
    ],
    "photos": [
      "living-room",
      "bedroom-suite",
      "kitchen",
      "walk-in-closet",
      "rooftop-lawn",
      "courtyard"
    ],
    "highlights": [
      [
        "FaBed",
        "Ensuite rooms with walk-in closets, for 2 adults and a child"
      ],
      [
        "FaSun",
        "By the night, the week or the month"
      ],
      [
        "FaUtensils",
        "Shared island kitchen and eight-seat dining room"
      ],
      [
        "FaFilm",
        "Shared home theatre, bar lounge and living room"
      ],
      [
        "FaLeaf",
        "Rooftop lawn and landscaped courtyard"
      ],
      [
        "FaHome",
        "Daily housekeeping and a private lift"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi and 100% power backup"
      ],
      [
        "FaPaw",
        "Pets welcome"
      ]
    ],
    "faqs": [
      {
        "question": "Is there a homestay in Gurgaon near Golf Course Road?",
        "answer": "Yes. Catarina by Sandane Homes is a villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. Book one ensuite room or the whole villa, by the night, the week or the month."
      },
      {
        "question": "Is Catarina a homestay or a hotel?",
        "answer": "It is a private villa in a gated community with five ensuite rooms and shared living spaces, not a hotel. There is no restaurant, and breakfast is not included."
      },
      {
        "question": "Can a family stay?",
        "answer": "Yes. Each room sleeps up to two adults and one child, and a family can book several rooms or the whole villa."
      },
      {
        "question": "Can we cook?",
        "answer": "Yes. Guests can use the island kitchen and the eight-seat dining room."
      },
      {
        "question": "Is housekeeping included?",
        "answer": "Yes. Daily housekeeping is included, along with parking, Wi-Fi and power backup."
      },
      {
        "question": "Can I stay for a month?",
        "answer": "Yes. Rooms can be booked by the month as well as by the night or the week. Companies get a GST invoice."
      },
      {
        "question": "Are pets allowed?",
        "answer": "Yes. Pets are welcome. Tell us about your pet when you book."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the dates, the number of rooms and the length of stay. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "family-staycation-gurgaon",
    "path": "/catarina/family-staycation-gurgaon",
    "metaTitle": "Staycation in Gurgaon for Family | Private 5 BHK Villa",
    "metaDescription": "A family staycation in Gurgaon: the whole of Catarina, a private 5 BHK villa in Sushant Lok 3 with a rooftop lawn, home theatre, lift and kitchen. Pets welcome.",
    "breadcrumb": "Family staycation",
    "formPlan": "staycation",
    "formHeading": "Plan a Family Staycation",
    "guides": [
      ['staycation-gurgaon-with-activities-weekend-ideas', 'Things to do on a staycation'],
      [
        "family-staycation-villa-gurgaon-weekend",
        "A family staycation in Gurgaon"
      ],
      [
        "private-villa-vs-5-star-hotel-gurgaon-families-groups-expats",
        "A private villa or a 5-star hotel?"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "Family Staycation",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "5",
      "label": "ensuite bedrooms"
    },
    "heroPhoto": "courtyard",
    "intro": {
      "eyebrow": "Sushant Lok 3 · Sector 57 · The whole villa or a few rooms",
      "title": "A Weekend Away, <br /> Without the Long Drive",
      "paragraphs": [
        "A family staycation works when everyone has room: grandparents who would rather not climb stairs, children who need space to play, and parents who want an evening off. Catarina by Sandane Homes is a private 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road.",
        "Book the whole villa and it is yours alone: five ensuite bedrooms, a private lift to every floor, a formal living room, an eight-seat dining room, an island kitchen, a home theatre for film nights, a courtyard and a rooftop lawn. Or book just a few rooms by the night.",
        "Daily housekeeping, parking, 300 Mbps Wi-Fi and 100% power backup are included, and the family dog is welcome. Breakfast is not included, so bring food or order in and use the kitchen. In winter, a bonfire is allowed in the courtyard.",
        "Tell us your dates and how many of you are coming on WhatsApp, +91 88262 69690."
      ]
    },
    "occasions": [
      [
        "FaHome",
        "Grandparents",
        "A private lift serves every floor."
      ],
      [
        "FaFilm",
        "Film night",
        "The home theatre, for the whole family.",
        "/catarina/private-theatre-party-gurgaon"
      ],
      [
        "FaBirthdayCake",
        "A birthday",
        "Celebrate at home, then stay the night.",
        "/catarina/birthday-party-venue-gurgaon"
      ],
      [
        "FaUsers",
        "Get-togethers",
        "Cousins and relatives under one roof.",
        "/catarina/family-get-together-venue-gurgaon"
      ],
      [
        "FaFire",
        "Winter evenings",
        "A bonfire is allowed in the courtyard.",
        "/catarina/winter-party-villa-gurgaon"
      ],
      [
        "FaPaw",
        "The dog too",
        "Pets are welcome.",
        "/catarina/pet-friendly-villa-gurgaon"
      ]
    ],
    "photos": [
      "courtyard",
      "living-room",
      "bedroom-suite",
      "dining",
      "kitchen",
      "rooftop-lawn"
    ],
    "highlights": [
      [
        "FaBed",
        "Five ensuite bedrooms"
      ],
      [
        "FaHome",
        "A private lift to every floor"
      ],
      [
        "FaFilm",
        "A home theatre"
      ],
      [
        "FaUtensils",
        "Island kitchen and eight-seat dining room"
      ],
      [
        "FaLeaf",
        "Rooftop lawn and landscaped courtyard"
      ],
      [
        "FaFire",
        "A bonfire is allowed in the courtyard"
      ],
      [
        "FaPaw",
        "Pets welcome"
      ],
      [
        "FaCar",
        "Covered stilt parking for six cars"
      ]
    ],
    "faqs": [
      {
        "question": "Where can we go for a family staycation in Gurgaon?",
        "answer": "Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road. Book the whole villa for the family, or a few ensuite rooms, by the night."
      },
      {
        "question": "Does Catarina have a swimming pool?",
        "answer": "No. Catarina has no pool. It has a rooftop lawn, a courtyard, a home theatre and a bar lounge."
      },
      {
        "question": "Is it suitable for elderly parents?",
        "answer": "A private lift serves every floor, and every bedroom has its own bathroom."
      },
      {
        "question": "How many of us can stay?",
        "answer": "Each of the five ensuite rooms sleeps up to two adults and one child. For a party during your stay, up to 20 guests."
      },
      {
        "question": "Can we cook our own food?",
        "answer": "Yes. The island kitchen is yours to use. Breakfast is not included."
      },
      {
        "question": "Can we bring our dog?",
        "answer": "Yes. Pets are welcome."
      },
      {
        "question": "How much does a family staycation cost?",
        "answer": "We do not publish prices. The rate depends on the dates and whether you book the whole villa or a few rooms. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "15-day-stay-gurgaon",
    "path": "/catarina/15-day-stay-gurgaon",
    "metaTitle": "15 Days Stay in Gurgaon | Room or Villa for Two Weeks",
    "metaDescription": "Staying 15 days in Gurgaon? Book an ensuite room or the whole 5 BHK villa at Catarina, Sushant Lok 3, with daily housekeeping, 300 Mbps Wi-Fi and power backup.",
    "breadcrumb": "15-day stay",
    "formPlan": "room",
    "formHeading": "Check Dates for a 15-Day Stay",
    "guides": [
      [
        "two-week-stay-gurgaon-hotel-serviced-apartment-or-villa-room",
        "Hotel, serviced apartment or villa room for two weeks?"
      ],
      [
        "room-in-boutique-villa-gurgaon-long-stay-guide",
        "What a long stay in a villa room includes"
      ],
      [
        "business-trip-gurgaon-foreign-visitors-where-to-stay",
        "Business trip to Gurgaon: where to stay"
      ],
      [
        "catarina-whole-villa-or-single-room-which-to-book",
        "Whole villa or a single room?"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "A 15-Day Stay",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "5",
      "label": "ensuite suites"
    },
    "heroPhoto": "bedroom-king",
    "intro": {
      "eyebrow": "Two weeks, without living out of a suitcase",
      "title": "Long Enough to Settle In, <br /> Short Enough to Skip the Lease",
      "paragraphs": [
        "Fifteen days is an awkward length for a stay in Gurgaon. It is long for a hotel room, and far too short for a flat on an 11-month lease. Catarina by Sandane Homes suits stays like this: a furnished 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, where you can book one ensuite room or the whole house.",
        "A room gives you a private suite with its own bathroom and walk-in closet, and shared use of the island kitchen, dining room, living room, home theatre, courtyard and rooftop lawn. Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking are included.",
        "Two weeks is long enough to want your own space to cook, work and unwind. The kitchen is fully equipped, the Wi-Fi holds up for video calls, and with only five suites the house stays quiet. For longer stays our team can also wash, iron or dry clean your clothes.",
        "It suits consultants on a project, visiting executives, families between homes and guests in Gurgaon for treatment or a family event. Foreign guests are registered through Form C, companies get a GST invoice, and our team can help in Japanese."
      ]
    },
    "occasions": [
      [
        "FaBriefcase",
        "Company visits",
        "A quiet base for a business trip.",
        "/catarina/company-visit-stay-gurgaon"
      ],
      [
        "FaUsers",
        "Project teams",
        "Five suites under one roof.",
        "/catarina/project-team-accommodation-gurgaon"
      ],
      [
        "FaLaptop",
        "Longer stays",
        "By the week or the month.",
        "/catarina/long-stay-room-furnished-villa-gurgaon"
      ],
      [
        "FaBed",
        "One room",
        "A private ensuite suite.",
        "/catarina/room-in-villa-gurgaon"
      ],
      [
        "FaHome",
        "Families",
        "Space, a kitchen and a lift.",
        "/catarina/family-staycation-gurgaon"
      ],
      [
        "FaCrown",
        "The whole villa",
        "All five suites, just for you.",
        "/catarina/luxury-villa-stay-gurugram"
      ]
    ],
    "photos": [
      "bedroom-king",
      "ensuite-bathroom",
      "island-kitchen",
      "living-room",
      "upstairs-lounge",
      "rooftop-lawn"
    ],
    "highlights": [
      [
        "FaHome",
        "Daily housekeeping"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaBolt",
        "100% power backup"
      ],
      [
        "FaCar",
        "Parking for six cars"
      ],
      [
        "FaBed",
        "Five ensuite suites"
      ],
      [
        "FaUtensils",
        "Fully equipped island kitchen"
      ],
      [
        "FaHome",
        "Private lift to every floor"
      ],
      [
        "FaBriefcase",
        "GST invoice for companies"
      ]
    ],
    "faqs": [
      {
        "question": "Can I book a room in Gurgaon for 15 days?",
        "answer": "Yes. Catarina's ensuite rooms are booked by the night, the week or the month, so a 15-day stay is easy to arrange. You can also book the whole villa."
      },
      {
        "question": "What is included?",
        "answer": "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup, parking and shared use of the kitchen, dining room, living room, home theatre, courtyard and rooftop lawn. Breakfast and meals are not included."
      },
      {
        "question": "Can I cook during my stay?",
        "answer": "Yes. Guests share a fully equipped island kitchen. Breakfast is not included."
      },
      {
        "question": "Is laundry available on a longer stay?",
        "answer": "Yes. For longer stays our team can wash, iron or dry clean your clothes. They will tell you the prices."
      },
      {
        "question": "How many people can stay in one room?",
        "answer": "Up to two adults and one child."
      },
      {
        "question": "Can foreign guests stay?",
        "answer": "Yes. We register every foreign guest's stay through Form C, as Indian law requires, so please bring your passport and visa. Our team can help Japanese guests in Japanese."
      },
      {
        "question": "Can my company pay and get a GST invoice?",
        "answer": "Yes. Companies get a GST invoice."
      },
      {
        "question": "Where is Catarina?",
        "answer": "In a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road."
      },
      {
        "question": "How much does a 15-day stay cost?",
        "answer": "We do not publish prices. Tell us your dates and whether you need one room or more, and we will send a quote for the whole stay. WhatsApp +91 88262 69690."
      }
    ]
  },
  {
    "slug": "short-term-stay-gurgaon",
    "path": "/catarina/short-term-stay-gurgaon",
    "metaTitle": "Short-Term Stay in Gurgaon | Catarina Villa, Nights to Weeks",
    "metaDescription": "A short-term stay in Gurgaon from one night to a few weeks: an ensuite room or the whole 5 BHK villa at Catarina, Sushant Lok 3, near Golf Course Road. Daily housekeeping.",
    "breadcrumb": "Short-term stay",
    "formPlan": "room",
    "formHeading": "Check Availability for a Short Stay",
    "guides": [
      [
        "two-week-stay-gurgaon-hotel-serviced-apartment-or-villa-room",
        "Hotel, serviced apartment or villa room?"
      ],
      [
        "boutique-hotel-vs-boutique-villa-gurgaon",
        "Boutique hotel or boutique villa?"
      ],
      [
        "business-trip-gurgaon-foreign-visitors-where-to-stay",
        "Business trip to Gurgaon: where to stay"
      ],
      [
        "sushant-lok-3-sector-57-gurugram-area-guide",
        "Sushant Lok 3 (Sector 57): area guide"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "A Short-Term Stay",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "1",
      "label": "night minimum"
    },
    "heroPhoto": "living-room",
    "intro": {
      "eyebrow": "From one night to a few weeks",
      "title": "A Short Stay that Feels <br /> Like Your Own Home",
      "paragraphs": [
        "For a few nights or a few weeks in Gurgaon, most people choose between a hotel and a short-term rental. Catarina by Sandane Homes sits between the two: a furnished 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, run day to day by our own team.",
        "Book one ensuite room, a few rooms, or the whole villa. The minimum stay is one night, and longer stays are booked by the week.",
        "Every stay includes daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking. Guests share a fully equipped island kitchen, a living room, a home theatre, a courtyard and a rooftop lawn, and a private lift serves every floor.",
        "Short stays here suit business visitors, families in town for a wedding or treatment, and guests from abroad who want a quieter place than a large hotel. Foreign guests are registered through Form C, and companies get a GST invoice."
      ]
    },
    "occasions": [
      [
        "FaBriefcase",
        "Company visits",
        "A quiet base for a business trip.",
        "/catarina/company-visit-stay-gurgaon"
      ],
      [
        "FaRing",
        "Wedding guests",
        "Five suites for the family.",
        "/catarina/villa-for-wedding-guests-gurgaon"
      ],
      [
        "FaHome",
        "Families",
        "Space, a kitchen and a lift.",
        "/catarina/family-staycation-gurgaon"
      ],
      [
        "FaMoon",
        "Two weeks",
        "A 15-day stay, arranged simply.",
        "/catarina/15-day-stay-gurgaon"
      ],
      [
        "FaBed",
        "One room",
        "A private ensuite suite.",
        "/catarina/room-in-villa-gurgaon"
      ],
      [
        "FaPaw",
        "With pets",
        "Pets are welcome.",
        "/catarina/pet-friendly-villa-gurgaon"
      ]
    ],
    "photos": [
      "living-room",
      "bedroom-suite",
      "kitchen",
      "tv-lounge-dining",
      "courtyard",
      "rooftop-lawn"
    ],
    "highlights": [
      [
        "FaHome",
        "Daily housekeeping"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaBolt",
        "100% power backup"
      ],
      [
        "FaCar",
        "Parking for six cars"
      ],
      [
        "FaBed",
        "Five ensuite suites"
      ],
      [
        "FaUtensils",
        "Fully equipped island kitchen"
      ],
      [
        "FaHome",
        "Private lift to every floor"
      ],
      [
        "FaBriefcase",
        "GST invoice for companies"
      ]
    ],
    "faqs": [
      {
        "question": "What is the minimum stay?",
        "answer": "One night. Longer stays are booked by the week or the month."
      },
      {
        "question": "Can I book one room instead of the whole villa?",
        "answer": "Yes. Each of the five ensuite rooms can be booked on its own, or you can book the whole villa."
      },
      {
        "question": "What is included?",
        "answer": "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup, parking and shared use of the kitchen, dining room, living room, home theatre, courtyard and rooftop lawn. Breakfast and meals are not included."
      },
      {
        "question": "How many people can stay in one room?",
        "answer": "Up to two adults and one child."
      },
      {
        "question": "Can foreign guests stay?",
        "answer": "Yes. We register every foreign guest's stay through Form C, as Indian law requires, so please bring your passport and visa. Our team can help Japanese guests in Japanese."
      },
      {
        "question": "Can my company pay and get a GST invoice?",
        "answer": "Yes. Companies get a GST invoice."
      },
      {
        "question": "Where is Catarina?",
        "answer": "In a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the dates, the number of rooms or guests and the length of stay. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "company-visit-stay-gurgaon",
    "path": "/catarina/company-visit-stay-gurgaon",
    "metaTitle": "Company Visit Stay in Gurgaon | Villa for Visiting Teams",
    "metaDescription": "Hosting visitors from head office or overseas? Catarina, a serviced 5 BHK villa near Golf Course Road, Gurgaon, has five ensuite suites, fast Wi-Fi, a GST invoice and Form C.",
    "breadcrumb": "Company visits",
    "formPlan": "staycation",
    "formHeading": "Plan a Stay for Your Visitors",
    "guides": [
      [
        "business-trip-gurgaon-foreign-visitors-where-to-stay",
        "Business trip to Gurgaon: a guide for foreign visitors"
      ],
      [
        "corporate-housing-villa-vs-serviced-apartment-vs-hotel-gurgaon",
        "Villa, serviced apartment or hotel?"
      ],
      [
        "employee-housing-policy-gurgaon-hr-guide",
        "Setting a housing policy for visitors"
      ],
      [
        "two-week-stay-gurgaon-hotel-serviced-apartment-or-villa-room",
        "Planning a two-week visit"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "A Stay for Company Visits",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "300",
      "label": "Mbps Wi-Fi"
    },
    "heroPhoto": "living-foyer",
    "intro": {
      "eyebrow": "For head-office visits, audits and client teams",
      "title": "Look After Your Visitors <br /> the Way You Would at Home",
      "paragraphs": [
        "When colleagues fly in from head office, a client team arrives for a project review or a new leader visits the India team, where they stay shapes the trip. Catarina by Sandane Homes is a serviced 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with five ensuite suites under one roof.",
        "Book one room for a single visitor or the whole villa for a visiting team. Each visitor gets a private suite with an ensuite bathroom and walk-in closet, 300 Mbps Wi-Fi for calls, and 100% power backup, so work never stops.",
        "In the evening the team can meet in the living room or bar lounge, put a presentation on the home theatre screen, or unwind on the rooftop lawn. You can also host a small dinner at the house for up to 20 guests.",
        "The paperwork is handled properly: we register foreign visitors through Form C, the company gets a GST invoice, and our team can help Japanese visitors in Japanese. Daily housekeeping and parking for six cars are included."
      ]
    },
    "occasions": [
      [
        "FaCrown",
        "Visiting leaders",
        "A private house for senior guests.",
        "/catarina/executive-guest-house-villa-gurgaon"
      ],
      [
        "FaUsers",
        "Project teams",
        "Five suites under one roof.",
        "/catarina/project-team-accommodation-gurgaon"
      ],
      [
        "FaUtensils",
        "Team dinners",
        "Host up to 20 at the house.",
        "/catarina/corporate-event-venue-gurgaon"
      ],
      [
        "FaBriefcase",
        "Offsites",
        "A day away from the office.",
        "/catarina/corporate-offsite-venue-gurgaon"
      ],
      [
        "FaBed",
        "One visitor",
        "A single ensuite suite.",
        "/catarina/single-room-corporate-stay-gurgaon"
      ],
      [
        "FaLeaf",
        "Foreign guests",
        "Form C and help in Japanese.",
        "/catarina/foreign-guests-stay-gurgaon"
      ]
    ],
    "photos": [
      "living-foyer",
      "bar-lounge",
      "dining",
      "bedroom-suite",
      "tv-lounge-dining",
      "rooftop-lawn"
    ],
    "highlights": [
      [
        "FaHome",
        "Daily housekeeping"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaBolt",
        "100% power backup"
      ],
      [
        "FaCar",
        "Parking for six cars"
      ],
      [
        "FaBed",
        "Five ensuite suites"
      ],
      [
        "FaUtensils",
        "Fully equipped island kitchen"
      ],
      [
        "FaHome",
        "Private lift to every floor"
      ],
      [
        "FaBriefcase",
        "GST invoice for companies"
      ]
    ],
    "faqs": [
      {
        "question": "Can we house a visiting team at Catarina?",
        "answer": "Yes. Book the whole villa and each visitor gets one of the five ensuite suites, with shared living spaces for the team."
      },
      {
        "question": "Can one visitor book a single room?",
        "answer": "Yes. Each ensuite room can be booked on its own by the night, the week or the month."
      },
      {
        "question": "Can visitors work from the house?",
        "answer": "Yes. There is 300 Mbps Wi-Fi and 100% power backup, and the living room and bar lounge work well for calls and small meetings."
      },
      {
        "question": "Can we host a dinner for our visitors?",
        "answer": "Yes, for up to 20 guests. Drinks are bring-your-own with no corkage. Food can be ordered in, or tell us what you need when you enquire."
      },
      {
        "question": "Can foreign guests stay?",
        "answer": "Yes. We register every foreign guest's stay through Form C, as Indian law requires, so please bring your passport and visa. Our team can help Japanese guests in Japanese."
      },
      {
        "question": "Can my company pay and get a GST invoice?",
        "answer": "Yes. Companies get a GST invoice."
      },
      {
        "question": "Is breakfast included?",
        "answer": "No. The island kitchen is available to guests, and food can be ordered in."
      },
      {
        "question": "Where is Catarina?",
        "answer": "In a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the dates, the number of rooms or guests and the length of stay. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "boutique-hotel-room-gurgaon",
    "path": "/catarina/boutique-hotel-room-gurgaon",
    "metaTitle": "Boutique Hotel Room in Gurgaon? Try a Boutique Villa Suite",
    "metaDescription": "Looking for a boutique hotel room in Gurgaon? Catarina is a five-suite boutique villa in Sushant Lok 3, near Golf Course Road: ensuite rooms and daily housekeeping, by the night or month.",
    "breadcrumb": "Boutique hotel room",
    "formPlan": "room",
    "formHeading": "Check Availability for a Suite",
    "guides": [
      [
        "boutique-hotel-vs-boutique-villa-gurgaon",
        "Boutique hotel or boutique villa?"
      ],
      [
        "room-in-boutique-villa-gurgaon-long-stay-guide",
        "What a room in a boutique villa includes"
      ],
      [
        "catarina-by-sandane-homes-5-bhk-villa-sushant-lok-3-gurgaon",
        "Catarina by Sandane Homes: the guide"
      ],
      [
        "sushant-lok-3-sector-57-gurugram-area-guide",
        "Sushant Lok 3 (Sector 57): area guide"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "A Boutique Hotel Room",
      "sub": "alternative in Gurgaon"
    },
    "stat": {
      "number": "5",
      "label": "suites only"
    },
    "heroPhoto": "bedroom-lamp",
    "intro": {
      "eyebrow": "Smaller than a hotel, more personal than a rental",
      "title": "The Feel of a Boutique Hotel, <br /> in a Private Villa",
      "paragraphs": [
        "People look for a boutique hotel when they want something more personal than a large chain: fewer rooms, a quieter house and staff who know their name. Catarina by Sandane Homes offers that in a different form. It is not a hotel but a boutique villa: a furnished 5 BHK house in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with just five guest suites.",
        "Each suite has an ensuite bathroom and a walk-in closet. Guests share the island kitchen, an eight-seat dining room, a living room, a bar lounge, a home theatre, a courtyard and a rooftop lawn, and a private lift serves every floor.",
        "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking are included. There is no restaurant or room service and breakfast is not included, but the kitchen is yours to use and food can be ordered in.",
        "Book a suite by the night, the week or the month, or take all five and have the house to yourselves. Foreign guests are registered through Form C, and companies get a GST invoice."
      ]
    },
    "occasions": [
      [
        "FaBed",
        "One suite",
        "A private ensuite room.",
        "/catarina/boutique-suite-gurugram"
      ],
      [
        "FaLaptop",
        "Long stays",
        "By the week or the month.",
        "/catarina/long-stay-room-furnished-villa-gurgaon"
      ],
      [
        "FaHeart",
        "Couples",
        "A quiet escape in the city.",
        "/catarina/staycation-gurgaon"
      ],
      [
        "FaBriefcase",
        "Business trips",
        "A calm base near Golf Course Road.",
        "/catarina/company-visit-stay-gurgaon"
      ],
      [
        "FaCrown",
        "The whole villa",
        "All five suites, just for you.",
        "/catarina/luxury-villa-stay-gurugram"
      ],
      [
        "FaPaw",
        "With pets",
        "Pets are welcome.",
        "/catarina/pet-friendly-villa-gurgaon"
      ]
    ],
    "photos": [
      "bedroom-lamp",
      "bedroom-balcony",
      "ensuite-bathroom",
      "chandelier-stairwell",
      "living-lounge",
      "rooftop-lawn"
    ],
    "highlights": [
      [
        "FaHome",
        "Daily housekeeping"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaBolt",
        "100% power backup"
      ],
      [
        "FaCar",
        "Parking for six cars"
      ],
      [
        "FaBed",
        "Five ensuite suites"
      ],
      [
        "FaUtensils",
        "Fully equipped island kitchen"
      ],
      [
        "FaHome",
        "Private lift to every floor"
      ],
      [
        "FaBriefcase",
        "GST invoice for companies"
      ]
    ],
    "faqs": [
      {
        "question": "Is Catarina a boutique hotel?",
        "answer": "Catarina is a boutique villa rather than a hotel: a private house with five guest suites, run by our team. It has no restaurant or room service."
      },
      {
        "question": "How is a boutique villa different from a boutique hotel?",
        "answer": "A boutique villa has fewer rooms and shared living spaces such as a kitchen, living room and rooftop, like a private home. A boutique hotel usually has more rooms, a restaurant and room service."
      },
      {
        "question": "Can I book just one room?",
        "answer": "Yes. Each of the five ensuite suites can be booked on its own by the night, the week or the month."
      },
      {
        "question": "What is included?",
        "answer": "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup, parking and shared use of the kitchen, dining room, living room, home theatre, courtyard and rooftop lawn. Breakfast and meals are not included."
      },
      {
        "question": "How many people can stay in one room?",
        "answer": "Up to two adults and one child."
      },
      {
        "question": "Can foreign guests stay?",
        "answer": "Yes. We register every foreign guest's stay through Form C, as Indian law requires, so please bring your passport and visa. Our team can help Japanese guests in Japanese."
      },
      {
        "question": "Where is Catarina?",
        "answer": "In a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the dates, the number of rooms or guests and the length of stay. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "boutique-suite-gurugram",
    "path": "/catarina/boutique-suite-gurugram",
    "metaTitle": "Suite Room in a Boutique Villa, Gurugram | Ensuite & Walk-in",
    "metaDescription": "A suite room in a boutique villa in Gurugram: private ensuite bathroom, walk-in closet and daily housekeeping at Catarina, Sushant Lok 3. By the night, the week or the month.",
    "breadcrumb": "Boutique suite",
    "formPlan": "room",
    "formHeading": "Check Availability for a Suite",
    "guides": [
      [
        "room-in-boutique-villa-gurgaon-long-stay-guide",
        "What a long stay in a villa suite includes"
      ],
      [
        "boutique-hotel-vs-boutique-villa-gurgaon",
        "Boutique hotel or boutique villa?"
      ],
      [
        "boutique-villa-room-gurgaon-long-stay-ja",
        "ブティックヴィラの個室（日本語）"
      ],
      [
        "boutique-villa-room-gurgaon-long-stay-ko",
        "부티크 빌라 객실 (한국어)"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "A Boutique Suite",
      "sub": "in Gurugram"
    },
    "stat": {
      "number": "300",
      "label": "Mbps Wi-Fi"
    },
    "heroPhoto": "bedroom-suite",
    "intro": {
      "eyebrow": "Your own suite in a five-suite house",
      "title": "A Suite with Room to Breathe, <br /> in a Quiet Villa",
      "paragraphs": [
        "A suite at Catarina by Sandane Homes is a private ensuite room in a boutique 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurugram, near Golf Course Road. There are only five suites in the house, so it stays calm and personal.",
        "Every suite has its own bathroom and a walk-in closet, with fresh linen and daily housekeeping. A suite sleeps up to two adults and one child.",
        "Outside your suite, the house is shared with a few other guests: a fully equipped island kitchen, an eight-seat dining room, a living room, a bar lounge, a home theatre, a courtyard and a rooftop lawn. A private lift serves every floor, and 300 Mbps Wi-Fi and 100% power backup are included.",
        "Book a suite by the night, the week or the month. It suits business travellers, couples, expats waiting for their home or shipment, and visitors from abroad. Our team can help in Japanese."
      ]
    },
    "occasions": [
      [
        "FaBriefcase",
        "Business travel",
        "A calm base for work trips.",
        "/catarina/company-visit-stay-gurgaon"
      ],
      [
        "FaHeart",
        "Couples",
        "A quiet escape in the city.",
        "/catarina/staycation-gurgaon"
      ],
      [
        "FaLaptop",
        "Long stays",
        "By the week or the month.",
        "/catarina/long-stay-room-furnished-villa-gurgaon"
      ],
      [
        "FaLeaf",
        "Foreign guests",
        "Form C and help in Japanese.",
        "/catarina/foreign-guests-stay-gurgaon"
      ],
      [
        "FaMoon",
        "Two weeks",
        "A 15-day stay.",
        "/catarina/15-day-stay-gurgaon"
      ],
      [
        "FaCrown",
        "The whole villa",
        "All five suites together.",
        "/catarina/luxury-villa-stay-gurugram"
      ]
    ],
    "photos": [
      "bedroom-suite",
      "walk-in-closet",
      "ensuite-bathroom",
      "bedroom-king",
      "upstairs-landing",
      "living-room"
    ],
    "highlights": [
      [
        "FaHome",
        "Daily housekeeping"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaBolt",
        "100% power backup"
      ],
      [
        "FaCar",
        "Parking for six cars"
      ],
      [
        "FaBed",
        "Five ensuite suites"
      ],
      [
        "FaUtensils",
        "Fully equipped island kitchen"
      ],
      [
        "FaHome",
        "Private lift to every floor"
      ],
      [
        "FaBriefcase",
        "GST invoice for companies"
      ]
    ],
    "faqs": [
      {
        "question": "What is in a suite at Catarina?",
        "answer": "A private bedroom with an ensuite bathroom and a walk-in closet, fresh linen and daily housekeeping."
      },
      {
        "question": "How many people can stay in one room?",
        "answer": "Up to two adults and one child."
      },
      {
        "question": "Can I book a suite for a month?",
        "answer": "Yes. Suites are booked by the night, the week or the month."
      },
      {
        "question": "What do guests share?",
        "answer": "The island kitchen, dining room, living room, bar lounge, home theatre, courtyard and rooftop lawn. A private lift serves every floor."
      },
      {
        "question": "Is breakfast included?",
        "answer": "No. Guests can use the kitchen or order food in."
      },
      {
        "question": "Can foreign guests stay?",
        "answer": "Yes. We register every foreign guest's stay through Form C, as Indian law requires, so please bring your passport and visa. Our team can help Japanese guests in Japanese."
      },
      {
        "question": "Where is Catarina?",
        "answer": "In a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the dates, the number of rooms or guests and the length of stay. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "stay-near-offices-gurgaon",
    "path": "/catarina/stay-near-offices-gurgaon",
    "metaTitle": "Stay near Offices in Gurgaon | Villa near Golf Course Road",
    "metaDescription": "A stay near Gurgaon's offices: Catarina, a serviced villa in Sushant Lok 3 (Sector 57) near Golf Course Road, the Extension Road and Sohna Road. Rooms or the whole 5 BHK.",
    "breadcrumb": "Near offices",
    "formPlan": "room",
    "formHeading": "Tell Us Where Your Office Is",
    "guides": [
      [
        "business-trip-gurgaon-foreign-visitors-where-to-stay",
        "Business trip to Gurgaon: choosing where to stay"
      ],
      [
        "sushant-lok-3-sector-57-gurugram-area-guide",
        "Sushant Lok 3 (Sector 57): area guide"
      ],
      [
        "corporate-housing-villa-vs-serviced-apartment-vs-hotel-gurgaon",
        "Villa, serviced apartment or hotel?"
      ],
      [
        "two-week-stay-gurgaon-hotel-serviced-apartment-or-villa-room",
        "Planning a two-week work trip"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "A Stay near Offices",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "100%",
      "label": "power backup"
    },
    "heroPhoto": "living-lounge",
    "intro": {
      "eyebrow": "Golf Course Road, the Extension Road and Sohna Road",
      "title": "Close to Where Gurgaon Works, <br /> Away from the Noise",
      "paragraphs": [
        "Many of Gurgaon's offices sit along Golf Course Road, Golf Course Extension Road and Sohna Road. Catarina by Sandane Homes is in Sushant Lok 3 (Sector 57), in a gated community near Golf Course Road, so it is well placed for these business areas while staying quiet at night.",
        "Drive times in Gurgaon change a lot with the hour and the traffic. Tell us where your office is and we will tell you honestly how long the trip usually takes, before you book.",
        "The house is set up for working days: 300 Mbps Wi-Fi, 100% power backup, parking for six cars and daily housekeeping. Each ensuite suite has a walk-in closet, and the living room and bar lounge work well for a quiet call or an evening meeting.",
        "Book one room for yourself, several for a team, or the whole villa. Stay by the night, the week or the month, with a GST invoice for your company and Form C registration for foreign guests."
      ]
    },
    "occasions": [
      [
        "FaBriefcase",
        "Company visits",
        "A quiet base for a business trip.",
        "/catarina/company-visit-stay-gurgaon"
      ],
      [
        "FaUsers",
        "Project teams",
        "Five suites under one roof.",
        "/catarina/project-team-accommodation-gurgaon"
      ],
      [
        "FaBed",
        "One room",
        "A single suite for work stays.",
        "/catarina/single-room-corporate-stay-gurgaon"
      ],
      [
        "FaLaptop",
        "Long stays",
        "By the week or the month.",
        "/catarina/long-stay-room-furnished-villa-gurgaon"
      ],
      [
        "FaCrown",
        "Executives",
        "A private house for senior guests.",
        "/catarina/executive-guest-house-villa-gurgaon"
      ],
      [
        "FaUtensils",
        "Team dinners",
        "Host up to 20 at the house.",
        "/catarina/corporate-event-venue-gurgaon"
      ]
    ],
    "photos": [
      "living-lounge",
      "sitting-area",
      "bedroom-suite",
      "dining",
      "stilt-parking",
      "rooftop-lawn"
    ],
    "highlights": [
      [
        "FaHome",
        "Daily housekeeping"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaBolt",
        "100% power backup"
      ],
      [
        "FaCar",
        "Parking for six cars"
      ],
      [
        "FaBed",
        "Five ensuite suites"
      ],
      [
        "FaUtensils",
        "Fully equipped island kitchen"
      ],
      [
        "FaHome",
        "Private lift to every floor"
      ],
      [
        "FaBriefcase",
        "GST invoice for companies"
      ]
    ],
    "faqs": [
      {
        "question": "Which offices is Catarina near?",
        "answer": "Catarina is in Sushant Lok 3 (Sector 57), near Golf Course Road, Golf Course Extension Road and Sohna Road, where many of Gurgaon's offices are. Tell us your office address and we will tell you the usual drive time."
      },
      {
        "question": "Is Catarina near Cyber City?",
        "answer": "Cyber City is further north. Tell us your office timings and we will tell you honestly whether the commute from Sushant Lok 3 suits you."
      },
      {
        "question": "Is there parking for a car and driver?",
        "answer": "Yes. There is parking for six cars."
      },
      {
        "question": "Is the Wi-Fi good enough for work?",
        "answer": "Yes. There is 300 Mbps Wi-Fi and 100% power backup."
      },
      {
        "question": "Can my company pay and get a GST invoice?",
        "answer": "Yes. Companies get a GST invoice."
      },
      {
        "question": "Can foreign guests stay?",
        "answer": "Yes. We register every foreign guest's stay through Form C, as Indian law requires, so please bring your passport and visa. Our team can help Japanese guests in Japanese."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the dates, the number of rooms or guests and the length of stay. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "corporate-event-venue-gurgaon",
    "path": "/catarina/corporate-event-venue-gurgaon",
    "metaTitle": "Corporate Event Venue in Gurgaon | Private Villa for 20",
    "metaDescription": "A private corporate event venue in Gurgaon for up to 20 guests: client dinners, team evenings and leadership meetings at Catarina, a 5 BHK villa with a rooftop lawn and theatre.",
    "breadcrumb": "Corporate events",
    "formPlan": "offsite",
    "formHeading": "Plan Your Corporate Event",
    "guides": [
      [
        "corporate-housing-villa-vs-serviced-apartment-vs-hotel-gurgaon",
        "Villa, serviced apartment or hotel for teams?"
      ],
      [
        "farewell-retirement-party-venue-gurgaon-guide",
        "Farewell and retirement parties"
      ],
      [
        "business-trip-gurgaon-foreign-visitors-where-to-stay",
        "Hosting visitors from abroad"
      ],
      [
        "catarina-by-sandane-homes-5-bhk-villa-sushant-lok-3-gurgaon",
        "Catarina by Sandane Homes: the guide"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "A Corporate Event Venue",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "20",
      "label": "guests"
    },
    "heroPhoto": "rooftop-lawn",
    "intro": {
      "eyebrow": "Client dinners, team evenings and leadership meetings",
      "title": "A Private House for <br /> Small Company Events",
      "paragraphs": [
        "Not every company event needs a banquet hall. For a client dinner, a leadership meeting, a welcome evening for visitors from abroad or a small team celebration, a private house is calmer and more personal. Catarina by Sandane Homes is a 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, for up to 20 guests.",
        "Meet in the living room or the eight-seat dining room, put a presentation on the home theatre screen, and move up to the rooftop lawn for the evening. On winter evenings a bonfire is allowed on the rooftop; tell us when you enquire.",
        "Drinks are bring-your-own with no corkage. Food can be ordered in from nearby restaurants, or tell us what you need when you enquire. Music and timings are confirmed when you book.",
        "Guests who are travelling can stay the night in the five ensuite suites. The company gets a GST invoice, and foreign guests staying over are registered through Form C."
      ]
    },
    "occasions": [
      [
        "FaBriefcase",
        "Offsites",
        "A day away from the office.",
        "/catarina/corporate-offsite-venue-gurgaon"
      ],
      [
        "FaGlassCheers",
        "Office parties",
        "A private house for the team.",
        "/catarina/office-party-venue-gurgaon"
      ],
      [
        "FaGift",
        "Farewells",
        "Send a colleague off well.",
        "/catarina/farewell-party-venue-gurgaon"
      ],
      [
        "FaUsers",
        "Visiting teams",
        "Stay and meet in one place.",
        "/catarina/company-visit-stay-gurgaon"
      ],
      [
        "FaFire",
        "Bonfire evenings",
        "The rooftop in winter.",
        "/catarina/terrace-bonfire-villa-gurgaon"
      ],
      [
        "FaFilm",
        "Screenings",
        "A home theatre for the team.",
        "/catarina/private-theatre-party-gurgaon"
      ]
    ],
    "photos": [
      "rooftop-lawn",
      "living-room",
      "dining",
      "bar-lounge",
      "tv-lounge-dining",
      "courtyard"
    ],
    "highlights": [
      [
        "FaUsers",
        "Up to 20 guests"
      ],
      [
        "FaSun",
        "Rooftop lawn"
      ],
      [
        "FaFilm",
        "Home theatre"
      ],
      [
        "FaCocktail",
        "BYOB, no corkage"
      ],
      [
        "FaFire",
        "Bonfire allowed in winter"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaBolt",
        "100% power backup"
      ],
      [
        "FaBriefcase",
        "GST invoice for companies"
      ]
    ],
    "faqs": [
      {
        "question": "How many guests can attend?",
        "answer": "Up to 20."
      },
      {
        "question": "What kind of corporate events suit the villa?",
        "answer": "Client dinners, leadership meetings, welcome evenings for visitors, small team celebrations, farewells and offsites."
      },
      {
        "question": "Is catering included?",
        "answer": "No. Food can be ordered in from nearby restaurants, or tell us what you need when you enquire."
      },
      {
        "question": "Can we serve alcohol?",
        "answer": "Yes. Drinks are bring-your-own with no corkage."
      },
      {
        "question": "Can we show a presentation?",
        "answer": "Yes. There is a home theatre screen, plus 300 Mbps Wi-Fi and 100% power backup."
      },
      {
        "question": "Is a bonfire allowed?",
        "answer": "Yes, on the rooftop lawn on winter evenings. Tell us when you enquire."
      },
      {
        "question": "Can guests stay the night?",
        "answer": "Yes. The villa has five ensuite suites."
      },
      {
        "question": "Can my company pay and get a GST invoice?",
        "answer": "Yes. Companies get a GST invoice."
      },
      {
        "question": "What are the music and timing rules?",
        "answer": "They are confirmed when you book."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the dates, the number of rooms or guests and the length of stay. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "long-term-villa-stay-gurgaon",
    "path": "/catarina/long-term-villa-stay-gurgaon",
    "metaTitle": "Long-Term Villa Stay in Gurgaon | Whole 5 BHK by the Month",
    "metaDescription": "A long-term stay in a villa in Gurgaon: book the whole furnished 5 BHK at Catarina, Sushant Lok 3, by the month, or one ensuite room. Daily housekeeping, Wi-Fi and power backup.",
    "breadcrumb": "Long-term villa stay",
    "formPlan": "long-stay",
    "formHeading": "Plan a Long-Term Stay",
    "guides": [
      [
        "furnished-villa-monthly-rental-gurgaon",
        "Renting a furnished villa by the month"
      ],
      [
        "villa-vs-apartment-gurgaon-long-posting",
        "Villa or serviced apartment for a long posting?"
      ],
      [
        "catarina-5bhk-villa-gurgaon-ja",
        "ヴィラ一棟貸し・長期滞在（日本語）"
      ],
      [
        "catarina-5bhk-villa-gurgaon-ko",
        "빌라 전체 장기 체류 (한국어)"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "A Long-Term Villa Stay",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "6,000",
      "label": "sq ft"
    },
    "heroPhoto": "chandelier-stairwell",
    "intro": {
      "eyebrow": "A whole house, by the month",
      "title": "Settle into a Furnished Villa, <br /> Without the Lease",
      "paragraphs": [
        "For a posting, a long project or a family between homes, a long-term stay in a villa gives you space an apartment cannot. Catarina by Sandane Homes is a furnished 5 BHK villa of about 6,000 sq ft in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, available by the month.",
        "The whole villa has five ensuite bedrooms with walk-in closets, a modular island kitchen, an eight-seat dining room, a living room, a bar lounge, a home theatre, a courtyard, a rooftop lawn and a private lift. If you need less space, book a single ensuite room by the month instead.",
        "The house is furnished down to the kitchenware and linen, with daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking for six cars. There is no 11-month lease and nothing to set up, and our team can wash, iron or dry clean your clothes. For a monthly whole-villa stay, ask us for the full list of what is included in your quote.",
        "It suits expat families, senior executives and companies housing a team. Pets are welcome, foreign guests are registered through Form C, and companies get a GST invoice. Our team can help in Japanese."
      ]
    },
    "occasions": [
      [
        "FaHome",
        "Expat families",
        "Space, a kitchen and a lift.",
        "/catarina/foreign-guests-stay-gurgaon"
      ],
      [
        "FaCrown",
        "Executives",
        "A private house for a posting.",
        "/catarina/executive-guest-house-villa-gurgaon"
      ],
      [
        "FaUsers",
        "Project teams",
        "Five suites under one roof.",
        "/catarina/project-team-accommodation-gurgaon"
      ],
      [
        "FaBed",
        "One room",
        "A suite by the month.",
        "/catarina/long-stay-room-furnished-villa-gurgaon"
      ],
      [
        "FaBriefcase",
        "Corporate housing",
        "Rooms or the whole villa.",
        "/catarina/corporate-housing-villa-gurgaon"
      ],
      [
        "FaPaw",
        "With pets",
        "Pets are welcome.",
        "/catarina/pet-friendly-villa-gurgaon"
      ]
    ],
    "photos": [
      "chandelier-stairwell",
      "living-room",
      "island-kitchen",
      "bedroom-king",
      "walk-in-closet",
      "rooftop-lawn"
    ],
    "highlights": [
      [
        "FaHome",
        "Daily housekeeping"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaBolt",
        "100% power backup"
      ],
      [
        "FaCar",
        "Parking for six cars"
      ],
      [
        "FaBed",
        "Five ensuite suites"
      ],
      [
        "FaUtensils",
        "Fully equipped island kitchen"
      ],
      [
        "FaHome",
        "Private lift to every floor"
      ],
      [
        "FaBriefcase",
        "GST invoice for companies"
      ]
    ],
    "faqs": [
      {
        "question": "Can we rent the whole villa by the month?",
        "answer": "Yes. The whole furnished 5 BHK villa can be booked by the month, so the house is yours alone."
      },
      {
        "question": "Is there a lease?",
        "answer": "No 11-month lease. You book the stay directly with us, by the month."
      },
      {
        "question": "Is the villa fully furnished?",
        "answer": "Yes, down to the kitchenware and linen."
      },
      {
        "question": "What is included in a monthly whole-villa stay?",
        "answer": "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking. Ask us for the full list of what is included in your quote."
      },
      {
        "question": "Is laundry available on a longer stay?",
        "answer": "Yes. For longer stays our team can wash, iron or dry clean your clothes. They will tell you the prices."
      },
      {
        "question": "Are pets allowed?",
        "answer": "Yes. Pets are welcome."
      },
      {
        "question": "Can foreign guests stay?",
        "answer": "Yes. We register every foreign guest's stay through Form C, as Indian law requires, so please bring your passport and visa. Our team can help Japanese guests in Japanese."
      },
      {
        "question": "Can my company pay and get a GST invoice?",
        "answer": "Yes. Companies get a GST invoice."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the dates, the number of rooms or guests and the length of stay. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "foreign-guests-stay-gurgaon",
    "path": "/catarina/foreign-guests-stay-gurgaon",
    "metaTitle": "Stay in Gurgaon for Foreign Guests & Expats | Catarina Villa",
    "metaDescription": "A stay in Gurgaon for foreign guests and expats, including Japanese and Korean visitors: ensuite rooms or a whole villa, Form C registration, fast Wi-Fi and help in Japanese.",
    "breadcrumb": "Foreign guests",
    "formPlan": "room",
    "formHeading": "Plan Your Stay in Gurgaon",
    "guides": [
      [
        "business-trip-gurgaon-foreign-visitors-where-to-stay",
        "Business trip to Gurgaon: a guide for foreign visitors"
      ],
      [
        "business-trip-gurgaon-foreign-visitors-where-to-stay-ja",
        "グルガオン出張ガイド（日本語）"
      ],
      [
        "business-trip-gurgaon-foreign-visitors-where-to-stay-ko",
        "구르가온 출장 가이드 (한국어)"
      ],
      [
        "boutique-villa-room-gurgaon-long-stay-ja",
        "ブティックヴィラの個室（日本語）"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "A Stay for Foreign Guests",
      "sub": "in Gurgaon"
    },
    "stat": {
      "number": "5",
      "label": "ensuite suites"
    },
    "heroPhoto": "sitting-area",
    "intro": {
      "eyebrow": "For visitors from Japan, Korea and around the world",
      "title": "A Quiet, Well-Run Home <br /> for Your Time in India",
      "paragraphs": [
        "Arriving in Gurgaon from abroad for a project, an assignment or a visit, you want a place that is clean, safe, quiet and easy to deal with. Catarina by Sandane Homes is a serviced 5 BHK villa in a gated community in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with five ensuite suites.",
        "We take care of the things that matter to visitors from overseas. Your stay is registered through Form C, as Indian law requires for foreign guests, so please bring your passport and visa. Daily housekeeping, 300 Mbps Wi-Fi and 100% power backup are included, and the kitchen is fully equipped if you prefer to cook your own food.",
        "Our team can help Japanese guests in Japanese. Korean guests and visitors from every country are welcome, and our team replies in English. Guides in Japanese and Korean are linked below.",
        "Book one room by the night, the week or the month, or the whole villa for your family or team. Companies get a GST invoice, and for longer stays our team can wash, iron or dry clean your clothes."
      ]
    },
    "occasions": [
      [
        "FaBriefcase",
        "Business visitors",
        "A calm base for a work trip.",
        "/catarina/company-visit-stay-gurgaon"
      ],
      [
        "FaHome",
        "Expat families",
        "The whole villa by the month.",
        "/catarina/long-term-villa-stay-gurgaon"
      ],
      [
        "FaBed",
        "One suite",
        "A private ensuite room.",
        "/catarina/boutique-suite-gurugram"
      ],
      [
        "FaMoon",
        "Two weeks",
        "A 15-day stay.",
        "/catarina/15-day-stay-gurgaon"
      ],
      [
        "FaLaptop",
        "Long stays",
        "By the week or the month.",
        "/catarina/long-stay-room-furnished-villa-gurgaon"
      ],
      [
        "FaUsers",
        "Project teams",
        "Five suites under one roof.",
        "/catarina/project-team-accommodation-gurgaon"
      ]
    ],
    "photos": [
      "sitting-area",
      "bedroom-suite",
      "ensuite-bathroom",
      "island-kitchen",
      "living-room",
      "rooftop-lawn"
    ],
    "highlights": [
      [
        "FaHome",
        "Daily housekeeping"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaBolt",
        "100% power backup"
      ],
      [
        "FaCar",
        "Parking for six cars"
      ],
      [
        "FaBed",
        "Five ensuite suites"
      ],
      [
        "FaUtensils",
        "Fully equipped island kitchen"
      ],
      [
        "FaHome",
        "Private lift to every floor"
      ],
      [
        "FaBriefcase",
        "GST invoice for companies"
      ]
    ],
    "faqs": [
      {
        "question": "Do you accept foreign guests?",
        "answer": "Yes. Guests from every country are welcome."
      },
      {
        "question": "Do you register foreign guests through Form C?",
        "answer": "Yes. We register every foreign guest's stay through Form C, as Indian law requires. Please bring your passport and visa."
      },
      {
        "question": "Can your team speak Japanese?",
        "answer": "Yes. Our team can help Japanese guests in Japanese."
      },
      {
        "question": "Can your team speak Korean?",
        "answer": "Our team replies to Korean guests in English. Korean guests are very welcome."
      },
      {
        "question": "Can I cook my own food?",
        "answer": "Yes. Guests share a fully equipped island kitchen. Breakfast is not included."
      },
      {
        "question": "Is the area safe and quiet?",
        "answer": "Catarina is in a gated community in Sushant Lok 3 (Sector 57), near Golf Course Road, and the house has only five suites."
      },
      {
        "question": "Is laundry available on a longer stay?",
        "answer": "Yes. For longer stays our team can wash, iron or dry clean your clothes. They will tell you the prices."
      },
      {
        "question": "Can my company pay and get a GST invoice?",
        "answer": "Yes. Companies get a GST invoice."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the dates, the number of rooms or guests and the length of stay. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
  {
    "slug": "terrace-bonfire-villa-gurgaon",
    "path": "/catarina/terrace-bonfire-villa-gurgaon",
    "metaTitle": "Villa with Terrace & Bonfire in Gurgaon | Rooftop Lawn Stay",
    "metaDescription": "A villa in Gurgaon with a rooftop terrace lawn where a bonfire is allowed on winter evenings: stay at Catarina, Sushant Lok 3, or host up to 20 guests. BYOB, no corkage.",
    "breadcrumb": "Terrace & bonfire",
    "formPlan": "staycation",
    "formHeading": "Plan a Terrace Evening",
    "guides": [
      [
        "winter-house-party-gurgaon-bonfire-guide",
        "Winter staycation and bonfire guide"
      ],
      [
        "catarina-by-sandane-homes-5-bhk-villa-sushant-lok-3-gurgaon",
        "Catarina by Sandane Homes: the guide"
      ],
      [
        "sushant-lok-3-sector-57-gurugram-area-guide",
        "Sushant Lok 3 (Sector 57): area guide"
      ],
      [
        "catarina-whole-villa-or-single-room-which-to-book",
        "Whole villa or a single room?"
      ]
    ],
    "h1": {
      "top": "Catarina by Sandane Homes",
      "main": "A Villa with a Terrace",
      "sub": "and a Bonfire in Gurgaon"
    },
    "stat": {
      "number": "20",
      "label": "guests"
    },
    "heroPhoto": "rooftop-lawn",
    "intro": {
      "eyebrow": "Winter evenings under the open sky",
      "title": "A Rooftop Lawn for <br /> Long Winter Evenings",
      "paragraphs": [
        "Catarina by Sandane Homes is a 5 BHK villa in Sushant Lok 3 (Sector 57), Gurgaon, near Golf Course Road, with a rooftop lawn and pergola at the top of the house. On winter evenings a bonfire is allowed there.",
        "Stay the night in one of the five ensuite suites and spend the evening on the terrace, or book the whole villa for family, friends or your team, up to 20 guests.",
        "Drinks are bring-your-own with no corkage, the island kitchen is yours to use, and food can be ordered in. Music and timings are confirmed when you book. Tell us what you need for the bonfire when you enquire.",
        "Daily housekeeping, 300 Mbps Wi-Fi, 100% power backup and parking are included for staying guests."
      ]
    },
    "occasions": [
      [
        "FaFire",
        "Bonfire parties",
        "Winter evenings for up to 20.",
        "/catarina/winter-party-villa-gurgaon"
      ],
      [
        "FaUtensils",
        "Team evenings",
        "A private corporate evening.",
        "/catarina/corporate-event-venue-gurgaon"
      ],
      [
        "FaHome",
        "Families",
        "The whole villa for a weekend.",
        "/catarina/family-staycation-gurgaon"
      ],
      [
        "FaHeart",
        "Couples",
        "A suite and a quiet terrace.",
        "/catarina/staycation-gurgaon"
      ],
      [
        "FaSun",
        "Rooftop parties",
        "The lawn and pergola.",
        "/catarina/rooftop-party-venue-gurgaon"
      ],
      [
        "FaBed",
        "One room",
        "Stay the night in a suite.",
        "/catarina/room-in-villa-gurgaon"
      ]
    ],
    "photos": [
      "rooftop-lawn",
      "courtyard",
      "living-room",
      "bar-lounge",
      "bedroom-suite",
      "dining"
    ],
    "highlights": [
      [
        "FaSun",
        "Rooftop lawn and pergola"
      ],
      [
        "FaFire",
        "Bonfire allowed in winter"
      ],
      [
        "FaUsers",
        "Up to 20 guests"
      ],
      [
        "FaCocktail",
        "BYOB, no corkage"
      ],
      [
        "FaBed",
        "Five ensuite suites"
      ],
      [
        "FaUtensils",
        "Fully equipped island kitchen"
      ],
      [
        "FaWifi",
        "300 Mbps Wi-Fi"
      ],
      [
        "FaCar",
        "Parking for six cars"
      ]
    ],
    "faqs": [
      {
        "question": "Is a bonfire allowed at Catarina?",
        "answer": "Yes, on the rooftop lawn on winter evenings. Tell us when you enquire."
      },
      {
        "question": "Do you provide heaters?",
        "answer": "Please ask us when you enquire."
      },
      {
        "question": "How many guests can come?",
        "answer": "Up to 20."
      },
      {
        "question": "Can we bring our own drinks?",
        "answer": "Yes. Drinks are bring-your-own with no corkage."
      },
      {
        "question": "Can we stay the night?",
        "answer": "Yes. Book one of the five ensuite suites, or the whole villa."
      },
      {
        "question": "What are the music and timing rules?",
        "answer": "They are confirmed when you book."
      },
      {
        "question": "How much does it cost?",
        "answer": "We do not publish prices. The rate depends on the dates, the number of rooms or guests and the length of stay. WhatsApp +91 88262 69690 for a quote."
      }
    ]
  },
];


export const getCatarinaPage = (slug) => catarinaPages.find((p) => p.slug === slug) || null;
