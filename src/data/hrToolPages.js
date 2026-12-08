// Pages for HR, admin and procurement teams: a corporate quote request form, a free
// employee accommodation policy template and a hotel vs serviced home cost calculator.
// One source for the page text, the FAQs and the SEO (generate-seo.js reads this file).
// Keep every claim to what the site already states: company lease, one monthly GST invoice,
// 30-day minimum then month by month, entire furnished 3–5 BHK homes and villas, we find,
// lease, furnish and manage homes on demand, no prices on the website.

const BASE_URL = 'https://www.sandanehomes.com';

export const HR_QUOTE_PATH = '/corporate-housing-quote';
export const HR_POLICY_PATH = '/employee-accommodation-policy-template';
export const HR_CALCULATOR_PATH = '/hotel-vs-serviced-apartment-cost-calculator';

export const HR_QUOTE_FAQS = [
  { q: 'What do we get back after sending the form?', a: 'A shortlist of furnished 3–5 BHK homes and villas that fit your dates, people and office location, what is included in each, and a monthly quote addressed to your company.' },
  { q: 'Who signs the lease?', a: 'Your company. The employee is the occupant and never signs a lease, pays rent or pays a deposit.' },
  { q: 'How is it billed?', a: 'One GST invoice to your company every month.' },
  { q: 'What is the minimum stay?', a: '30 days. After that the lease runs month by month for as long as the posting lasts, and the home can pass to the next employee when postings rotate.' },
  { q: 'Our procurement team needs to register you as a vendor. Can you help?', a: 'Yes. Mention it in the notes on the form, and tell us what your procurement team needs from us. We will send it along with the quote.' },
  { q: 'We are a relocation or destination services company. Can we use this form for a client?', a: 'Yes. Pick "Relocation partner" as your role and put your client\'s requirement in the form. We work with whoever is arranging the move.' },
  { q: 'Which areas do you cover?', a: 'Gurugram (Gurgaon) first, as well as Noida and Greater Noida. We don\'t own the homes: we find, lease, furnish and manage them on demand, so we look for homes near wherever your employees will work.' },
  { q: 'Why is there no price on the website?', a: 'The monthly amount depends on the home, the dates and the services, so we quote once we know who is arriving, when, and where they will work.' },
];

export const HR_POLICY_FAQS = [
  { q: 'What should an employee accommodation policy cover?', a: 'Who is eligible, what size of home each employee gets, how long the company pays for, who books and approves it, what the company pays for and what the employee pays for, the rules for guests and conduct, and how the home is handed back.' },
  { q: 'Can we change this template?', a: 'Yes. It is free to copy, edit and use inside your company. The parts in brackets are for you to fill in.' },
  { q: 'Does the template cover tax?', a: 'No. How company-provided accommodation is treated for tax depends on your company and the employee, so check with your tax adviser and add your own clause.' },
  { q: 'Where does a serviced home fit in the policy?', a: 'A serviced home leased to the company (an entire furnished home, cleaned and maintained by the provider) works for both temporary accommodation in the first weeks and for longer postings, with one lease and one monthly invoice to the company.' },
  { q: 'Can you supply homes that match our policy?', a: 'Yes, in Gurugram, Noida and Greater Noida. Send us the policy entitlement (for example a 3 BHK for a family of four) with the dates and office location, and we will share homes that fit.' },
];

export const HR_CALCULATOR_FAQS = [
  { q: 'What does the calculator compare?', a: 'What a hotel stay costs your company for the number of people and nights you enter, against the monthly quote you have for a serviced home. You enter all the numbers, so the result is only as good as the figures you put in.' },
  { q: 'Why don\'t you fill in your own prices?', a: 'We don\'t publish prices. The monthly amount depends on the home, the dates and the services, so request a quote and enter it here to compare.' },
  { q: 'When does a serviced home usually make sense?', a: 'When the stay runs to weeks or months, when several colleagues are travelling together, or when an employee is moving with family and needs a kitchen, separate bedrooms and room to live.' },
  { q: 'Does the hotel figure include taxes?', a: 'Only if you add them. Enter the tax percentage that applies to your hotel rate, or enter a rate that already includes tax and leave the tax at 0.' },
  { q: 'How is the serviced home cost worked out?', a: 'Your monthly quote is spread over 30 days and multiplied by the nights you entered. One home can house several colleagues, so enter how many homes you need, not how many people.' },
];

const breadcrumb = (path, name) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Residences', item: `${BASE_URL}/residences` },
    { '@type': 'ListItem', position: 3, name, item: `${BASE_URL}${path}` },
  ],
});

const faqPage = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const provider = { '@type': 'Organization', name: 'Residences by Sandane Homes', url: `${BASE_URL}/residences` };

export const HR_TOOL_PAGES = [
  {
    path: HR_QUOTE_PATH,
    crumb: 'Corporate housing quote',
    title: 'Corporate Housing Quote for Gurgaon & Delhi NCR | Residences by Sandane Homes',
    description: 'Request a quote for furnished 3–5 BHK homes and villas for your employees in Gurgaon, Noida or Greater Noida. Company lease, one monthly GST invoice, 30-day minimum.',
    faqs: HR_QUOTE_FAQS,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Corporate housing for relocating employees',
        serviceType: 'Corporate housing',
        provider,
        areaServed: ['Gurugram', 'Gurgaon', 'Noida', 'Greater Noida'],
        audience: { '@type': 'BusinessAudience', audienceType: 'HR, admin and procurement teams' },
        description: 'Entire furnished 3–5 BHK homes and villas leased to the company, with housekeeping and maintenance, one monthly GST invoice and a 30-day minimum stay.',
        potentialAction: { '@type': 'QuoteAction', target: `${BASE_URL}${HR_QUOTE_PATH}` },
      },
      faqPage(HR_QUOTE_FAQS),
      breadcrumb(HR_QUOTE_PATH, 'Corporate housing quote'),
    ],
  },
  {
    path: HR_POLICY_PATH,
    crumb: 'Accommodation policy template',
    title: 'Employee Accommodation Policy Template (Free) for HR Teams | Sandane Homes',
    description: 'A free employee and expat accommodation policy template for HR teams in India: eligibility, home size by family, duration, booking, costs, guests and handover. Copy or print it.',
    faqs: HR_POLICY_FAQS,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Employee Accommodation Policy Template for HR Teams',
        description: 'A free template for an employee and expat accommodation policy, with blanks for each company to fill in.',
        author: provider,
        publisher: provider,
        mainEntityOfPage: `${BASE_URL}${HR_POLICY_PATH}`,
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
        isAccessibleForFree: true,
      },
      faqPage(HR_POLICY_FAQS),
      breadcrumb(HR_POLICY_PATH, 'Accommodation policy template'),
    ],
  },
  {
    path: HR_CALCULATOR_PATH,
    crumb: 'Hotel vs serviced home calculator',
    title: 'Hotel vs Serviced Apartment Cost Calculator for Company Stays | Sandane Homes',
    description: 'Compare what a hotel stay costs your company with a serviced home quote, for any number of people and nights. Free calculator for HR and travel teams in Gurgaon and Delhi NCR.',
    faqs: HR_CALCULATOR_FAQS,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Hotel vs serviced apartment cost calculator',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        url: `${BASE_URL}${HR_CALCULATOR_PATH}`,
        provider,
      },
      faqPage(HR_CALCULATOR_FAQS),
      breadcrumb(HR_CALCULATOR_PATH, 'Hotel vs serviced home calculator'),
    ],
  },
];

export const getHrToolPage = (path) => HR_TOOL_PAGES.find((p) => p.path === path);
