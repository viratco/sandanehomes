// Catarina planning tools: the 2027 long weekends planner and the group cost splitter.
// Rendered by src/components/pages/CatarinaLongWeekends.jsx and CatarinaCostSplitter.jsx; generate-seo.js
// reads PLANNER_PAGES_SEO for titles, structured data and the Catarina sitemap.
// Plain data only (generate-seo imports it with plain Node).
//
// Holiday dates: Government of India, DoPT Office Memorandum F.No. 12/2/2023-JCA dated 16 July 2026,
// holidays for central government offices in Delhi / New Delhi (Annexure I gazetted, Annexure II
// restricted), as reproduced on govtstaff.com. Weekdays checked by hand. Id-ul-Fitr, Id-ul-Zuha and
// Muharram can move with the moon. Haryana's own list and private companies' lists differ.
// No prices anywhere: the splitter only divides amounts the visitor types in.

const BASE_URL = 'https://www.sandanehomes.com';

export const LONG_WEEKENDS_PATH = '/catarina/long-weekends-2027';
export const COST_SPLITTER_PATH = '/catarina/party-cost-splitter';
export const HOLIDAY_SOURCE = 'Government of India, Department of Personnel & Training, Office Memorandum of 16 July 2026 (holidays for central government offices in Delhi and New Delhi, 2027)';

// [date, name, 'gazetted' | 'restricted', moon?]
export const HOLIDAYS_2027 = [
  ['2027-01-01', 'New Year\'s Day', 'restricted'],
  ['2027-01-14', 'Makar Sankranti', 'restricted'],
  ['2027-01-26', 'Republic Day', 'gazetted'],
  ['2027-03-10', 'Id-ul-Fitr', 'gazetted', true],
  ['2027-03-22', 'Holika Dahan', 'restricted'],
  ['2027-03-23', 'Holi', 'gazetted'],
  ['2027-03-26', 'Good Friday', 'gazetted'],
  ['2027-04-15', 'Ram Navami', 'gazetted'],
  ['2027-04-19', 'Mahavir Jayanti', 'gazetted'],
  ['2027-05-17', 'Id-ul-Zuha (Bakrid)', 'gazetted', true],
  ['2027-05-20', 'Buddha Purnima', 'gazetted'],
  ['2027-06-16', 'Muharram', 'gazetted', true],
  ['2027-08-15', 'Independence Day and Milad-un-Nabi', 'gazetted'],
  ['2027-08-17', 'Raksha Bandhan', 'restricted'],
  ['2027-08-25', 'Janmashtami', 'gazetted'],
  ['2027-09-04', 'Ganesh Chaturthi', 'restricted'],
  ['2027-10-02', 'Gandhi Jayanti', 'gazetted'],
  ['2027-10-09', 'Dussehra', 'gazetted'],
  ['2027-10-18', 'Karva Chauth', 'restricted'],
  ['2027-10-29', 'Diwali', 'gazetted'],
  ['2027-10-30', 'Govardhan Puja', 'restricted'],
  ['2027-10-31', 'Bhai Dooj', 'restricted'],
  ['2027-11-14', 'Guru Nanak Jayanti', 'gazetted'],
  ['2027-12-24', 'Christmas Eve', 'restricted'],
  ['2027-12-25', 'Christmas Day', 'gazetted'],
];

// Breaks built on a Saturday–Sunday week. `leave`: the working days to take off.
// `holidays`: the holiday dates inside the break. `ideas`: what the break suits at Catarina.
export const LONG_WEEKENDS_2027 = [
  { id: 'new-year', name: 'New Year weekend', from: '2027-01-01', to: '2027-01-03', leave: [], holidays: ['2027-01-01'], ideas: 'A New Year staycation or a lazy first-of-the-year lunch with family.', note: 'New Year\'s Day is a restricted holiday: no leave needed if your office gives it.' },
  { id: 'sankranti', name: 'Lohri & Makar Sankranti', from: '2027-01-14', to: '2027-01-17', leave: ['2027-01-15'], holidays: ['2027-01-14'], ideas: 'A Lohri night with the family on 13 January, then a long weekend to follow.', note: 'Makar Sankranti is a restricted holiday.' },
  { id: 'republic-day', name: 'Republic Day', from: '2027-01-23', to: '2027-01-26', leave: ['2027-01-25'], holidays: ['2027-01-26'], ideas: 'Four days in January: a winter staycation, or friends in from out of town.' },
  { id: 'holi-easter', name: 'Holi & Good Friday', from: '2027-03-20', to: '2027-03-28', leave: ['2027-03-22', '2027-03-24', '2027-03-25'], holidays: ['2027-03-23', '2027-03-26'], ideas: 'The longest break of spring: a family get-together, or a group of friends for the whole week.', note: 'Holika Dahan (22 March) is a restricted holiday, so this can be two days of leave. Shorter options: Saturday 20 to Tuesday 23 March with one day off, or Good Friday to Sunday with none.', big: true },
  { id: 'ram-navami', name: 'Ram Navami & Mahavir Jayanti', from: '2027-04-15', to: '2027-04-19', leave: ['2027-04-16'], holidays: ['2027-04-15', '2027-04-19'], ideas: 'Five days for one day of leave: the best deal of the year.', best: true },
  { id: 'bakrid-buddha', name: 'Bakrid & Buddha Purnima', from: '2027-05-15', to: '2027-05-23', leave: ['2027-05-18', '2027-05-19', '2027-05-21'], holidays: ['2027-05-17', '2027-05-20'], ideas: 'A summer week at home: the kids are on holiday, and everyone can stay in one house.', note: 'Bakrid can move with the moon. Shorter option: Saturday 15 to Monday 17 May with no leave.', big: true },
  { id: 'independence-day', name: 'Independence Day & Raksha Bandhan', from: '2027-08-14', to: '2027-08-17', leave: ['2027-08-16'], holidays: ['2027-08-15', '2027-08-17'], ideas: 'Rakhi with the whole family under one roof.', note: 'Independence Day falls on a Sunday. Raksha Bandhan is a restricted holiday; without it, take Monday and Tuesday off.' },
  { id: 'diwali', name: 'Diwali', from: '2027-10-29', to: '2027-10-31', leave: [], holidays: ['2027-10-29', '2027-10-30', '2027-10-31'], ideas: 'Diwali night, Govardhan Puja and Bhai Dooj with the family together. Book early: these dates go first.', note: 'Govardhan Puja and Bhai Dooj are restricted holidays, and fall on the weekend. To make it nine days, take Monday 25 to Thursday 28 October off.' },
  { id: 'christmas', name: 'Christmas', from: '2027-12-24', to: '2027-12-26', leave: [], holidays: ['2027-12-24', '2027-12-25'], ideas: 'A Christmas party or a family Christmas lunch.', note: 'Christmas Day is a Saturday. Christmas Eve is a restricted holiday; without it, take Friday off.' },
  { id: 'new-years-eve', name: 'New Year\'s Eve 2027', from: '2027-12-31', to: '2028-01-02', leave: ['2027-12-31'], holidays: [], ideas: 'A New Year\'s Eve party at the villa, with everyone staying over.', note: '1 January 2028 is a Saturday, so one day off on Friday 31 December gives three days.' },
];

export const LONG_WEEKENDS_FAQS = [
  { q: 'What are the long weekends in January 2027?', a: 'Three. New Year\'s Day is a Friday, so 1 to 3 January is a three-day weekend if your office gives the day off. Makar Sankranti is Thursday 14 January: take Friday 15 off for four days, 14 to 17 January. Republic Day is Tuesday 26 January: take Monday 25 off for four days, 23 to 26 January.' },
  { q: 'How many long weekends are there in 2027?', a: 'Using the central government holiday list for Delhi, 2027 has ten long weekends: three that need no leave if your office gives the restricted holidays (New Year, Diwali and Christmas), five that need one day of leave, and two nine-day breaks: Holi with Good Friday in March, and Bakrid with Buddha Purnima in May.' },
  { q: 'Which is the best long weekend of 2027?', a: 'Ram Navami (Thursday 15 April) and Mahavir Jayanti (Monday 19 April): take Friday 16 April off and you get five days, Thursday to Monday, for one day of leave.' },
  { q: 'Which 2027 holidays fall on a weekend?', a: 'Independence Day (Sunday 15 August), Ganesh Chaturthi (Saturday 4 September), Gandhi Jayanti (Saturday 2 October), Dussehra (Saturday 9 October), Guru Nanak Jayanti (Sunday 14 November) and Christmas Day (Saturday 25 December).' },
  { q: 'When are Holi and Diwali in 2027?', a: 'Holi is on Tuesday 23 March 2027, with Holika Dahan on Monday 22 March. Diwali is on Friday 29 October 2027, followed by Govardhan Puja on Saturday 30 October and Bhai Dooj on Sunday 31 October.' },
  { q: 'Are these dates right for my office in Gurugram?', a: 'They are the central government dates for Delhi and New Delhi. Haryana, and most private companies in Gurugram, publish their own lists, so check yours, especially for restricted holidays and for Id-ul-Fitr, Bakrid and Muharram, which can move with the moon.' },
  { q: 'Where can we stay in Gurugram for a long weekend?', a: 'Catarina by Sandane Homes is a private 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, for up to 20 guests. It can be booked by the night for a staycation, by the day for a party, or by the month. Send your dates through the form on this page or on WhatsApp at +91 88262 69690 for availability and a quote.' },
];

export const COST_SPLITTER_FAQS = [
  { q: 'How do we split the cost of a villa party?', a: 'Add up everything (the villa, food, drinks, decor, cabs), divide by the number of people paying, and round up a little so the organiser is never short. This tool does it for you and writes the WhatsApp message to send the group.' },
  { q: 'Can kids or day-only guests pay less?', a: 'Yes. Mark them as paying a half share, and the tool works out a full share and a half share that add up to the total.' },
  { q: 'Does the tool send our numbers anywhere?', a: 'No. Everything is worked out in your browser. Nothing you type is sent to us or saved.' },
  { q: 'How much does Catarina cost for a group?', a: 'We do not publish prices: the rate depends on the date, whether you stay overnight and the number of guests. Ask for a quote on WhatsApp at +91 88262 69690 or through the form on this page, then put it into the splitter.' },
  { q: 'How many people can share Catarina?', a: 'Up to 20 guests. The villa has five ensuite bedrooms for those staying over.' },
];

const breadcrumb = (name, path) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Catarina', item: `${BASE_URL}/catarina-villa-sushant-lok-3-gurgaon` },
    { '@type': 'ListItem', position: 3, name, item: `${BASE_URL}${path}` },
  ],
});
const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const PLANNER_PAGES_SEO = {
  [LONG_WEEKENDS_PATH]: {
    title: 'Long Weekends 2027 List (India): Holidays & Leave Planner',
    description: 'All 10 long weekends of 2027, with the leave to take: two 9-day breaks (Holi and Bakrid), five days for one leave at Ram Navami, and Diwali on a Friday. Plan a staycation in Gurugram.',
    photo: 'rooftop-lawn',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Long weekends 2027: the full list and the leave to take',
        about: 'Long weekends and public holidays in India in 2027',
        datePublished: '2026-12-10',
        dateModified: '2026-12-10',
        author: { '@type': 'Organization', name: 'Sandane Homes', url: BASE_URL },
        publisher: { '@type': 'Organization', name: 'Sandane Homes', url: BASE_URL },
        mainEntityOfPage: `${BASE_URL}${LONG_WEEKENDS_PATH}`,
        isBasedOn: HOLIDAY_SOURCE,
      },
      faqSchema(LONG_WEEKENDS_FAQS),
      breadcrumb('Long weekends 2027', LONG_WEEKENDS_PATH),
    ],
  },
  [COST_SPLITTER_PATH]: {
    title: 'Party Cost Splitter: Split a Villa Booking Per Person | Catarina, Gurugram',
    description: 'Split the cost of a villa party, staycation or bachelor trip per person, with half shares for kids or day guests, and send the group a ready WhatsApp message. Free, nothing stored.',
    photo: 'bar-lounge',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Party cost splitter',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        url: `${BASE_URL}${COST_SPLITTER_PATH}`,
        provider: { '@type': 'Organization', name: 'Sandane Homes', url: BASE_URL },
      },
      faqSchema(COST_SPLITTER_FAQS),
      breadcrumb('Party cost splitter', COST_SPLITTER_PATH),
    ],
  },
};

// Date helpers that never depend on the visitor's time zone.
const parts = (iso) => iso.split('-').map(Number);
const utc = (iso) => { const [y, m, d] = parts(iso); return new Date(Date.UTC(y, m - 1, d)); };
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const weekdayOf = (iso) => WEEKDAYS[utc(iso).getUTCDay()];
export const dayMonth = (iso) => { const [, m, d] = parts(iso); return `${d} ${MONTHS[m - 1]}`; };
export const longDate = (iso) => `${weekdayOf(iso)} ${dayMonth(iso)}`;
export const daysBetween = (from, to) => Math.round((utc(to) - utc(from)) / 86400000) + 1;
export const holidayName = (iso) => (HOLIDAYS_2027.find(([d]) => d === iso) || [])[1] || '';
export const holidayKind = (iso) => (HOLIDAYS_2027.find(([d]) => d === iso) || [])[2] || '';
// Google Calendar all-day reminder for the break (end date is exclusive).
export const breakCalendarUrl = (w) => {
  const end = utc(w.to); end.setUTCDate(end.getUTCDate() + 1);
  const fmt = (dt) => dt.toISOString().slice(0, 10).replace(/-/g, '');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Long weekend: ${w.name}`,
    dates: `${w.from.replace(/-/g, '')}/${fmt(end)}`,
    details: `${daysBetween(w.from, w.to)} days off${w.leave.length ? `; take leave on ${w.leave.map(longDate).join(', ')}` : ', no leave needed'}. Plan it: ${BASE_URL}${LONG_WEEKENDS_PATH}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};
