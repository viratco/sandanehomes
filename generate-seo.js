import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { blogPosts } from './src/data/blogPosts.js';
import { landingPages } from './src/data/landingPages.js';
import { koreanStayPages, koreanStayRoutes, stayPath } from './src/data/koreanStays.js';
import { CATARINA_SLUG, CATARINA_PATH, CATARINA_PHOTOS, CATARINA_SHOOT, CATARINA_GUIDES, CATARINA_FACTS, CATARINA_GLANCE, CATARINA_FORM_ANCHOR, CATARINA_WHATSAPP, catarinaHouseSchema, catarinaPhoto } from './src/data/catarina.js';
import { catarinaPages } from './src/data/catarinaPages.js';
import { INVITE_PAGES_SEO, INVITE_MAKER_PATH } from './src/data/catarinaInvite.js';
import { PLANNER_PAGES_SEO, LONG_WEEKENDS_PATH, COST_SPLITTER_PATH, LONG_WEEKENDS_2027, LONG_WEEKENDS_FAQS, HOLIDAYS_2027, HOLIDAY_SOURCE, longDate, dayMonth, weekdayOf, daysBetween, holidayName } from './src/data/catarinaPlanners.js';
import { HOTELS, GREATER_NOIDA_HOTELS, HOTELS_HUB, HOTELS_HUB_PATH, hotelSchemas, hotelsHubSchemas, hotelOgImage } from './src/data/hotels.js';
import { gurugramResidences, gurugramHubFaqs, gurugramItemListSchema, gurugramHomeSpecSchema, gurugramResidenceSchema, GURUGRAM_HUB_PATH } from './src/data/gurugramResidences.js';
import { SANDANE_ORGANIZATION_SCHEMA, RESIDENCE_HOME_SPEC, SANDANE_PARENT_ORGANIZATION, RESIDENCES_REF, ORG_ID, RESIDENCES_ID } from './src/utils/schemaHelper.js';
import { PROPERTY_REDIRECTS, getBlogRedirect } from './src/data/blogRedirects.js';
import { residenceSearchPages, indexedResidenceSearchPages } from './src/data/residenceSearchPages.js';
import { HR_TOOL_PAGES } from './src/data/hrToolPages.js';
import { residenceSearchSchemas } from './src/utils/residenceSearchSchemas.js';
import { GREATER_NOIDA_LINKS, isUnderGreaterNoidaHub, greaterNoidaBreadcrumb } from './src/data/greaterNoidaResidences.js';
import { RESIDENCES_FAQS, JAPANESE_GURGAON_FAQS, KOREAN_GURGAON_FAQS, faqPageSchema, reviewedWebPageSchema } from './src/data/residencesAnswers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// The base URL of the production site
const BASE_URL = 'https://www.sandanehomes.com';

const SEO_MAP = {
  '/': {
    title: 'Sandane Homes | Boutique Hotels & Expat Serviced Apartments',
    description: 'Boutique hotels in Greater Noida for short stays, and entire furnished 3–5 BHK homes and villas in Gurugram and Greater Noida, leased to companies for expat staff and families.',
    // The Organization block is added to every page (see finalSchemas below).
    schemas: []
  },
  '/partner-with-us': {
    title: 'Partner With Us | Monetize Your Apartments & Buildings — Sandane Homes',
    description: 'Partner your apartments, flats, or entire residential buildings with Sandane Homes. High guaranteed monthly revenue, 100% property maintenance, and corporate MNC guest management in Greater Noida, Noida & Gurugram.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Sandane Homes Property Partnership & Management Program",
        "serviceType": "Property Monetization & Corporate Master Leasing",
        "provider": {
          "@type": "Organization",
          "name": "Sandane Homes",
          "url": "https://www.sandanehomes.com"
        },
        "description": "Monetize standalone apartments, luxury flats, or full residential buildings across Greater Noida, Noida Expressway, Yamuna Expressway, and Gurugram with Sandane Homes.",
        "areaServed": ["Greater Noida", "Noida", "Gurugram", "Yamuna Expressway", "Delhi NCR"]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "How does the guaranteed fixed lease model work?", "acceptedAnswer": { "@type": "Answer", "text": "Sandane Homes signs a multi-year master lease contract with you (3 to 9 years). We deposit a guaranteed fixed monthly rent directly into your bank account on the 1st of every month without fail, regardless of whether your property is occupied or vacant." } },
          { "@type": "Question", "name": "What profile of tenants will be staying in my property?", "acceptedAnswer": { "@type": "Answer", "text": "Your property is leased exclusively to verified corporate professionals, Japanese & Korean expatriate managers, and visiting technical specialists on official assignments in Greater Noida, Noida, and Gurugram." } },
          { "@type": "Question", "name": "Who pays for daily housekeeping, maintenance, and repairs?", "acceptedAnswer": { "@type": "Answer", "text": "Sandane Homes assumes 100% of operational responsibility. Our in-house hospitality team provides daily 5-star housekeeping and handles plumbing, electrical, and appliance repairs at zero additional expense to you." } },
          { "@type": "Question", "name": "Can I partner an entire residential building or tower?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! We specialize in acquiring full standalone residential towers and builder blocks (10 to 50+ units) across Greater Noida, Noida, Yamuna Expressway, and Gurugram." } }
        ]
      }
    ]
  },
  '/partner': {
    title: 'Partner With Us | Monetize Your Apartments & Buildings — Sandane Homes',
    description: 'Partner your apartments, flats, or entire residential buildings with Sandane Homes. High guaranteed monthly revenue, 100% property maintenance, and corporate MNC guest management in Greater Noida, Noida & Gurugram.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Sandane Homes Property Partnership & Management Program",
        "serviceType": "Property Monetization & Corporate Master Leasing",
        "provider": { "@type": "Organization", "name": "Sandane Homes", "url": "https://www.sandanehomes.com" }
      }
    ]
  },
  '/partner/gurugram-home-owners': {
    title: 'Gurugram Home Owners Partnership | Monetize Your Apartment — Sandane Homes',
    description: 'Gurugram apartment & flat owners: earn guaranteed monthly rent or high profit-sharing with zero hassle. Sandane Homes manages your flat as a premium corporate expat residence.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/partner-with-us/gurugram-home-owners': {
    title: 'Gurugram Home Owners Partnership | Monetize Your Apartment — Sandane Homes',
    description: 'Gurugram apartment & flat owners: earn guaranteed monthly rent or high profit-sharing with zero hassle. Sandane Homes manages your flat as a premium corporate expat residence.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/partner/gurugram-building-owners': {
    title: 'Gurugram Building & Tower Master Lease | Sandane Homes Partnership',
    description: 'Master-lease your residential building or builder block in Gurugram to Sandane Homes. Single master check, 3-9 year contracts, zero vacancy risk, full corporate hotel conversion.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/partner-with-us/gurugram-building-owners': {
    title: 'Gurugram Building & Tower Master Lease | Sandane Homes Partnership',
    description: 'Master-lease your residential building or builder block in Gurugram to Sandane Homes. Single master check, 3-9 year contracts, zero vacancy risk, full corporate hotel conversion.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/partner/building-owners': {
    title: 'Building Owners Master Lease & Hotel Brand Management | Sandane Homes',
    description: 'Master-lease your standalone building, residential tower, or guest house (10-60+ units) in Gurugram, Greater Noida & Delhi NCR to Sandane Homes. Single master check, 3-9 year contracts, zero vacancy risk.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/partner-with-us/building-owners': {
    title: 'Building Owners Master Lease & Hotel Brand Management | Sandane Homes',
    description: 'Master-lease your standalone building, residential tower, or guest house (10-60+ units) in Gurugram, Greater Noida & Delhi NCR to Sandane Homes. Single master check, 3-9 year contracts, zero vacancy risk.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/partner/greater-noida-building-owners': {
    title: 'Greater Noida Building & Guest House Master Lease | Sandane Homes',
    description: 'Master-lease your standalone building, tower, or guest house in Greater Noida, Pari Chowk, Knowledge Park & Yamuna Expressway to Sandane Homes. Single master check, 3-9 year contracts, zero vacancy risk.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/partner-with-us/greater-noida-building-owners': {
    title: 'Greater Noida Building & Guest House Master Lease | Sandane Homes',
    description: 'Master-lease your standalone building, tower, or guest house in Greater Noida, Pari Chowk, Knowledge Park & Yamuna Expressway to Sandane Homes. Single master check, 3-9 year contracts, zero vacancy risk.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/partner/apply': {
    title: 'Property Partner Application Form | Revenue Share & Corporate Subleasing — Sandane Homes',
    description: 'Monetize your 1 BHK, 2 BHK, 3 BHK, 4 BHK, 5 BHK, or 5 BHK+ flat, floor or building with Sandane Homes. Compare Revenue Partnership vs Corporate Subleasing. Submit your property details today.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/partner-form': {
    title: 'Property Partner Application Form | Sandane Homes',
    description: 'Submit your apartment or property details for Sandane Homes Revenue Partnership or Corporate Subleasing.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/property-partner': {
    title: 'Property Partner Application Form | Sandane Homes',
    description: 'Submit your apartment or property details for Sandane Homes Revenue Partnership or Corporate Subleasing.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg'
  },
  '/residences': {
    title: 'Residences by Sandane Homes | Furnished 3–5 BHK Homes & Villas for Expats',
    description: 'Entire furnished 3–5 BHK homes and villas in Gurugram and Greater Noida, leased monthly to companies for expat staff. Korean & Japanese meals, housekeeping, GST invoice.',
    schemas: [{ "@context": "https://schema.org", "@type": "ApartmentComplex", "name": "Residences by Sandane Homes", "url": "https://www.sandanehomes.com/residences", "telephone": "+919711722273", "email": "residences@sandanehomes.com", "address": { "@type": "PostalAddress", "streetAddress": "Sector 27 / DLF Phase 4", "addressLocality": "Gurugram", "addressRegion": "Haryana", "postalCode": "122002", "addressCountry": "IN" }, "areaServed": ["Gurugram", "Gurgaon", "DLF Cyber City", "Golf Course Road", "Sushant Lok", "Delhi NCR", "Noida", "Greater Noida"], "parentOrganization": { "@type": "Organization", "name": "Sandane Homes", "url": "https://www.sandanehomes.com" }, "containsPlace": [RESIDENCE_HOME_SPEC], "amenityFeature": [{ "@type": "LocationFeatureSpecification", "name": "Fully Furnished Kitchen", "value": true }, { "@type": "LocationFeatureSpecification", "name": "Daily Housekeeping", "value": true }, { "@type": "LocationFeatureSpecification", "name": "High-Speed WiFi", "value": true }, { "@type": "LocationFeatureSpecification", "name": "B2B Corporate Invoicing", "value": true }] }, gurugramItemListSchema(BASE_URL)]
  },
  '/faqs': {
    title: 'FAQs | Sandane Homes Serviced Apartments Greater Noida',
    description: 'Answers to your most common questions about staying at Sandane Homes — from services and amenities to booking and corporate housing options.',
  },
  '/serviced-apartments-greater-noida': {
    title: 'Serviced Apartments in Greater Noida | Entire Homes for Expats',
    description: 'Entire furnished 3–5 BHK homes and villas in Jaypee Greens, Ansal Golf Links and Godrej Golf Links for company expats. Housekeeping, Korean & Japanese meals, GST invoice.',
  },
  '/residences/relocation': {
    title: 'Sandane Homes Relocation Services | Corporate & Expat Relocation Greater Noida',
    description: 'Turnkey corporate relocation support in Greater Noida for Japanese, Korean, Chinese & MNC expats. Fully furnished luxury apartments, B2B GST invoicing, 300 Mbps WiFi & concierge.',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
    schemas: [{
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Sandane Homes Relocation Services",
      "serviceType": "Corporate & Expat Relocation",
      "provider": {
        "@type": "Organization",
        "name": "Residences by Sandane Homes",
        "url": "https://www.sandanehomes.com/residences"
      },
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Greater Noida, Uttar Pradesh, India"
      },
      "description": "Comprehensive corporate relocation services for international expats and executives moving to Greater Noida. Includes turnkey furnished apartments, airport pickup, 300 Mbps WiFi, and B2B GST master billing."
    }]
  },
  '/korean-expat-housing-delhi-ncr': {
    title: 'Korean Expat Housing in Delhi NCR | Furnished Homes | Residences by Sandane Homes',
    description: 'Furnished 3–5 BHK homes and villas for Korean expats in Greater Noida, Noida and Gurugram. Company lease, monthly GST invoice, daily housekeeping, KakaoTalk support. 한국인 주재원 아파트.',
    lang: 'ko',
    hreflang: ['en', 'ko', 'x-default'],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ApartmentComplex",
        "name": "Sandane Homes — Korean Expat Housing Delhi NCR",
        "description": "Furnished 3–5 BHK homes and villas for Korean expats in Greater Noida and Delhi NCR.",
        "url": "https://www.sandanehomes.com/korean-expat-housing-delhi-ncr",
        "telephone": "+919711722273",
        "address": { "@type": "PostalAddress", "addressLocality": "Greater Noida", "addressRegion": "Uttar Pradesh", "addressCountry": "IN" },
        "amenityFeature": [
          { "@type": "LocationFeatureSpecification", "name": "Daily Housekeeping", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "High-Speed WiFi", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "Fully Furnished Kitchen", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "24/7 Security", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "Power Backup", "value": true }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "Is Greater Noida safe for Korean families?", "acceptedAnswer": { "@type": "Answer", "text": "Absolutely. Greater Noida is one of the safest cities in Delhi NCR. Our properties are located inside gated premium societies such as Jaypee Greens, Ansal Golf Links, and Godrej Golf Link — all of which have 24/7 CCTV surveillance, security guards at every gate, and intercom systems. These societies are known for their quiet, disciplined environments with very low crime rates, making them ideal for Korean families." } },
          { "@type": "Question", "name": "Are there Korean grocery stores or restaurants near the apartments?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. There is a well-stocked Korean mart in the Greater Noida / Noida corridor with Korean staples: ramyeon, kimchi, gochujang, doenjang, and packaged goods. Several Korean and Asian restaurants have also opened in the Sector 18 Noida area and near the India Expo Mart, offering authentic Korean BBQ and comfort food." } },
          { "@type": "Question", "name": "Can corporate HR teams book in bulk for a group of Korean employees?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. We offer dedicated corporate housing packages for Korean multinationals and their HR teams: direct company invoicing, multiple simultaneous move-ins, airport pickup coordination, and a dedicated account manager." } }
        ]
      }
    ]
  },
  '/japanese-expat-housing-delhi-ncr': {
    title: 'Japanese Expat Housing Greater Noida | Furnished Homes | 日本人向け住宅',
    description: 'Furnished 3–5 BHK homes and villas in Greater Noida for Japanese expats. Company lease, monthly GST invoice, daily housekeeping, LINE support. 日本人向けサービスアパートメント.',
    lang: 'ja',
    hreflang: ['en', 'ja', 'x-default'],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ApartmentComplex",
        "name": "Sandane Homes — Japanese Expat Housing Greater Noida",
        "description": "Furnished 3–5 BHK homes and villas for Japanese expats in Greater Noida.",
        "url": "https://www.sandanehomes.com/japanese-expat-housing-delhi-ncr",
        "telephone": "+919711722273",
        "address": { "@type": "PostalAddress", "addressLocality": "Greater Noida", "addressRegion": "Uttar Pradesh", "addressCountry": "IN" },
        "amenityFeature": [
          { "@type": "LocationFeatureSpecification", "name": "Daily Housekeeping", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "High-Speed WiFi", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "Fully Furnished Kitchen", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "24/7 Security", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "Power Backup", "value": true }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "Is Greater Noida safe for Japanese expatriates?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, absolutely. Greater Noida is widely considered one of the most secure and well-planned cities in the Delhi NCR region. Our serviced apartments are situated within highly secure, premium gated communities like Jaypee Greens, Ansal Golf Links, and Godrej Golf Link, featuring 24/7 CCTV monitoring and professional security staff." } },
          { "@type": "Question", "name": "Do you provide corporate billing directly to our company?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, we specialize in corporate housing and provide seamless corporate billing. We can invoice your Indian subsidiary directly, with clear, itemized GST invoices." } },
          { "@type": "Question", "name": "Is it easy to access Japanese food and groceries?", "acceptedAnswer": { "@type": "Answer", "text": "There are several Asian marts in the vicinity that stock Japanese staples like soy sauce, miso, and rice, and premium grocery delivery services bring imported Japanese goods to your door. Nearby Noida Sector 18 and Delhi host excellent authentic Japanese restaurants." } },
        ]
      }
    ]
  },
  '/chinese-expat-housing-greater-noida': {
    title: 'Chinese Expat Housing Greater Noida | Serviced Apartments Near India Expo Mart | 大诺伊达中国外籍人士住房',
    description: 'Premium serviced apartments in Greater Noida for Chinese expats and business delegations. Near India Expo Mart. WeChat assistance, full kitchen, company lease and GST invoice. 大诺伊达中国外籍人士高级服务公寓。',
    ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
    lang: 'zh',
    hreflang: ['en', 'zh', 'zh-CN', 'x-default'],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ApartmentComplex",
        "name": "Sandane Homes — Chinese Expat Housing Greater Noida",
        "description": "Premium fully furnished serviced apartments for Chinese expats in Greater Noida. Near India Expo Mart, Yamuna Expressway industrial zones, and Greater Noida business hubs.",
        "url": "https://www.sandanehomes.com/chinese-expat-housing-greater-noida",
        "telephone": "+919711722273",
        "address": { "@type": "PostalAddress", "addressLocality": "Greater Noida", "addressRegion": "Uttar Pradesh", "addressCountry": "IN" },
        "amenityFeature": [
          { "@type": "LocationFeatureSpecification", "name": "Daily Housekeeping", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "High-Speed WiFi", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "Fully Furnished Kitchen with Gas Stove", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "24/7 Security", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "Power Backup", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "WeChat Support", "value": true }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sandanehomes.com/" },
          { "@type": "ListItem", "position": 2, "name": "Chinese Expat Housing Greater Noida", "item": "https://www.sandanehomes.com/chinese-expat-housing-greater-noida" }
        ]
      }
    ]
  }
};

// The hotels and the Greater Noida hotels hub page: built from src/data/hotels.js, the same
// data the pages render, so titles, descriptions and schema always match the page.
HOTELS.forEach((h) => {
  SEO_MAP[h.path] = { title: h.metaTitle, description: h.metaDescription, ogImage: hotelOgImage(h), schemas: hotelSchemas(h) };
});
SEO_MAP[HOTELS_HUB_PATH] = { title: HOTELS_HUB.metaTitle, description: HOTELS_HUB.metaDescription, ogImage: hotelOgImage(GREATER_NOIDA_HOTELS[0]), schemas: hotelsHubSchemas() };


// ── Pages for HR teams: quote form, policy template, cost calculator ──
HR_TOOL_PAGES.forEach((page) => {
  SEO_MAP[page.path] = { title: page.title, description: page.description, ogImage: 'https://www.sandanehomes.com/residences-og.jpg', schemas: page.schemas };
});

// ── Gurugram Neighbourhood Hub Pages ──
SEO_MAP['/gurugram-corporate-housing'] = {
  title: 'Corporate Housing in Gurgaon | Furnished Homes for Companies',
  description: 'Corporate housing in Gurgaon: entire furnished 3–5 BHK homes leased to companies by the month, housekeeping and utilities included, with a monthly GST invoice.',
  ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "ApartmentComplex",
      "name": "Residences by Sandane Homes — Gurugram Corporate Housing",
      "containsPlace": [gurugramHomeSpecSchema],
      "url": "https://www.sandanehomes.com/gurugram-corporate-housing",
      "telephone": "+919711722273",
      "address": { "@type": "PostalAddress", "addressLocality": "Gurugram", "addressRegion": "Haryana", "addressCountry": "IN" },
      "areaServed": ["Gurugram", "Gurgaon", "DLF Phase 4", "Golf Course Road", "Sushant Lok", "Cyber City", "DLF Cyber City"],
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "Daily Housekeeping", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "High-Speed WiFi", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Modular Kitchen", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "B2B Corporate Billing", "value": true }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sandanehomes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Gurugram Corporate Housing", "item": "https://www.sandanehomes.com/gurugram-corporate-housing" }
      ]
    }
  ]
};

SEO_MAP['/gurugram/dlf-phase-4'] = {
  title: 'Serviced Apartments in DLF Phase 4 Gurgaon | Entire Homes for Expats | Residences by Sandane Homes',
  description: 'Entire furnished homes, not hotel rooms: serviced apartments in DLF Phase 4, Sector 27 Gurgaon for company expats on long stays. Daily housekeeping, 300 Mbps WiFi & direct B2B corporate billing. Near DLF Cyber City & Golf Course Road.',
  ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "ApartmentComplex",
      "name": "Sandane Homes — DLF Phase 4 Gurgaon Serviced Apartments",
      "description": "Fully furnished luxury serviced apartments in DLF Phase 4 (Sector 27-28) Gurgaon.",
      "url": "https://www.sandanehomes.com/gurugram/dlf-phase-4",
      "telephone": "+919711722273",
      "address": { "@type": "PostalAddress", "streetAddress": "DLF Phase 4", "addressLocality": "Gurugram", "addressRegion": "Haryana", "addressCountry": "IN" }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sandanehomes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Gurugram Corporate Housing", "item": "https://www.sandanehomes.com/gurugram-corporate-housing" },
        { "@type": "ListItem", "position": 3, "name": "DLF Phase 4 Gurgaon", "item": "https://www.sandanehomes.com/gurugram/dlf-phase-4" }
      ]
    }
  ]
};

SEO_MAP['/gurugram/golf-course-road'] = {
  title: 'Service Apartments near Golf Course Road, Gurgaon | Long Stay',
  description: 'Long-stay service apartments near Golf Course Road, Gurgaon: 4 BHK floors in Sector 27 and a 3 BHK at Hines Elevate, Sector 58, with housekeeping, Wi-Fi and utilities.',
  ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "ApartmentComplex",
      "name": "Residences by Sandane Homes — Serviced Apartments near Golf Course Road, Gurgaon",
      "description": "Furnished serviced homes for stays of a month or more near Golf Course Road, Gurgaon: 4 BHK private floors in Sector 27 and a 3 BHK at Conscient Hines Elevate, Sector 58, on Golf Course Extension Road.",
      "url": "https://www.sandanehomes.com/gurugram/golf-course-road",
      "telephone": "+919711722273",
      "address": { "@type": "PostalAddress", "streetAddress": "Sector 27 and Sector 58", "addressLocality": "Gurugram", "addressRegion": "Haryana", "addressCountry": "IN" }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sandanehomes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Gurugram Corporate Housing", "item": "https://www.sandanehomes.com/gurugram-corporate-housing" },
        { "@type": "ListItem", "position": 3, "name": "Golf Course Road Gurgaon", "item": "https://www.sandanehomes.com/gurugram/golf-course-road" }
      ]
    }
  ]
};

SEO_MAP['/gurugram/sushant-lok'] = {
  title: 'Serviced Apartments in Sushant Lok 1, Gurgaon | Entire Homes for Expats | Residences by Sandane Homes',
  description: 'Entire furnished homes, not hotel rooms: serviced apartments in Sushant Lok 1 (Sector 27-28) Gurgaon, a safe, quiet enclave steps from Galleria Market & MG Road Metro. For company expats on long stays, and Catarina, our 5 BHK villa in Sushant Lok 3, for parties and staycations by the day or night.',
  ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "ApartmentComplex",
      "name": "Sandane Homes — Sushant Lok Gurgaon Serviced Apartments",
      "description": "Luxury serviced apartments in Sushant Lok 1 (Sector 27-28) Gurgaon.",
      "url": "https://www.sandanehomes.com/gurugram/sushant-lok",
      "telephone": "+919711722273",
      "address": { "@type": "PostalAddress", "streetAddress": "Sushant Lok 1, Sector 27-28", "addressLocality": "Gurugram", "addressRegion": "Haryana", "addressCountry": "IN" }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sandanehomes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Gurugram Corporate Housing", "item": "https://www.sandanehomes.com/gurugram-corporate-housing" },
        { "@type": "ListItem", "position": 3, "name": "Sushant Lok Gurgaon", "item": "https://www.sandanehomes.com/gurugram/sushant-lok" }
      ]
    }
  ]
};

SEO_MAP['/gurugram/japanese-expat-housing'] = {
  title: 'Japanese Service Apartments in Gurgaon | 日本人向けサービスアパートメント',
  description: 'Furnished 3–5 BHK homes and villas for Japanese expats in Gurugram (Gurgaon), near DLF Cyber City. Company lease, monthly GST invoice, LINE support. 日本人駐在員向け住宅.',
  ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
  lang: 'ja',
  hreflang: ['en', 'ja', 'x-default'],
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "ApartmentComplex",
      "name": "Sandane Homes — Japanese Expat Housing Gurugram (Gurgaon)",
      "description": "Furnished 3–5 BHK homes and villas for Japanese expats in Gurugram.",
      "url": "https://www.sandanehomes.com/gurugram/japanese-expat-housing",
      "telephone": "+919711722273",
      "address": { "@type": "PostalAddress", "addressLocality": "Gurugram", "addressRegion": "Haryana", "addressCountry": "IN" },
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "Daily Housekeeping", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Japanese Breakfast Options", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "B2B Corporate Billing", "value": true }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sandanehomes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Gurugram Corporate Housing", "item": "https://www.sandanehomes.com/gurugram-corporate-housing" },
        { "@type": "ListItem", "position": 3, "name": "Japanese Expat Housing Gurugram", "item": "https://www.sandanehomes.com/gurugram/japanese-expat-housing" }
      ]
    }
  ]
};

SEO_MAP['/gurugram/korean-expat-housing'] = {
  title: 'Korean Expat Housing in Gurgaon | 한국인 주재원 아파트 & Korean Meals',
  description: 'Furnished 3–5 BHK homes and villas for Korean expats in Gurugram (Gurgaon). Company lease, monthly GST invoice, KakaoTalk support. 한국인 주재원 숙소.',
  ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
  lang: 'ko',
  hreflang: ['en', 'ko', 'x-default'],
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "ApartmentComplex",
      "name": "Sandane Homes — Korean Expat Housing Gurugram (Gurgaon)",
      "description": "Furnished 3–5 BHK homes and villas for Korean expats in Gurugram.",
      "url": "https://www.sandanehomes.com/gurugram/korean-expat-housing",
      "telephone": "+919711722273",
      "address": { "@type": "PostalAddress", "addressLocality": "Gurugram", "addressRegion": "Haryana", "addressCountry": "IN" },
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "Daily Housekeeping", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Korean Amenities", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "B2B Corporate Billing", "value": true }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sandanehomes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Gurugram Corporate Housing", "item": "https://www.sandanehomes.com/gurugram-corporate-housing" },
        { "@type": "ListItem", "position": 3, "name": "Korean Expat Housing Gurugram", "item": "https://www.sandanehomes.com/gurugram/korean-expat-housing" }
      ]
    }
  ]
};

// ── Blog: SEO_MAP entries are generated from src/content/blogPosts.js ──
// Adding a post there automatically produces a static, crawlable page here
// plus a sitemap.xml entry below — no manual edits needed per post.
SEO_MAP[GURUGRAM_HUB_PATH] = {
  title: 'Serviced Apartments in Gurgaon for Expats | 3–5 BHK Homes',
  description: 'Serviced apartments in Gurgaon for expats and corporate housing: entire furnished 3–5 BHK homes by the month, housekeeping and utilities included, GST invoice.',
  ogImage: 'https://www.sandanehomes.com/residences-og.jpg',
  schemas: [
    gurugramItemListSchema(BASE_URL),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": gurugramHubFaqs.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "Residences by Sandane Homes", "item": `${BASE_URL}/residences` },
        { "@type": "ListItem", "position": 3, "name": "Gurgaon", "item": `${BASE_URL}${GURUGRAM_HUB_PATH}` }
      ]
    }
  ]
};

SEO_MAP['/blog'] = {
  title: 'The Sandane Journal | Relocation Guides & Corporate Living',
  description: 'Practical guides on expat relocation, neighbourhood life, and premium serviced residences — from the team at Sandane Homes.',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "Sandane Homes Journal",
      "url": `${BASE_URL}/blog`,
      "blogPost": blogPosts.map((p) => {
        const rawDate = new Date(p.publishDate || p.date);
        const validDate = isNaN(rawDate.getTime()) ? new Date() : rawDate;
        return {
          "@type": "BlogPosting",
          "headline": p.title,
          "url": `${BASE_URL}/blog/${p.slug}`,
          "datePublished": validDate.toISOString(),
        };
      }),
    },
  ],
};

const DEFAULT_OG_IMAGE = `${BASE_URL}/residences-og.jpg`;

blogPosts.forEach((post) => {
  const ogImage = post.coverImage
    ? (post.coverImage.startsWith('http') ? post.coverImage : `${BASE_URL}${post.coverImage}`)
    : DEFAULT_OG_IMAGE;
  const rawDate = new Date(post.publishDate || post.date);
  const now = new Date();
  const validDate = (rawDate > now || isNaN(rawDate.getTime())) ? now : rawDate;
  const isoDate = validDate.toISOString();
  const pageTitle = post.metaTitle || `${post.title} | Sandane Homes Journal`;
  const pageDescription = post.metaDescription || post.excerpt;

  const isCatarinaPost = Boolean(
    (post.tags && post.tags.includes('Catarina by Sandane Homes')) ||
    (typeof post.content === 'string' && post.content.includes('/catarina'))
  );

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "description": pageDescription,
      "image": ogImage,
      "datePublished": isoDate,
      "dateModified": isoDate,
      ...(post.tags && post.tags.length > 0 && { "keywords": post.tags.join(', ') }),
      ...(isCatarinaPost && {
        "about": { "@id": `${BASE_URL}${CATARINA_PATH}#villa` },
        "spatialCoverage": {
          "@type": "Place",
          "name": "Sushant Lok 3, Sector 57, Gurugram, Haryana, India",
          "address": { "@type": "PostalAddress", "addressLocality": "Gurugram", "addressRegion": "Haryana", "addressCountry": "IN" },
        },
      }),
      "author": { "@type": "Organization", "name": post.author || "Sandane Homes" },
      "publisher": {
        "@type": "Organization",
        "name": "Sandane Homes",
        "logo": { "@type": "ImageObject", "url": `${BASE_URL}/logo.png` },
      },
      "mainEntityOfPage": { "@type": "WebPage", "@id": `${BASE_URL}/blog/${post.slug}` },
      "url": `${BASE_URL}/blog/${post.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${BASE_URL}/blog` },
        { "@type": "ListItem", "position": 3, "name": post.title, "item": `${BASE_URL}/blog/${post.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Sandane Homes",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Sector 27 / DLF Phase 4",
        "addressLocality": "Gurugram",
        "addressRegion": "Haryana",
        "postalCode": "122002",
        "addressCountry": "IN"
      },
      "telephone": "+91 97117 22273",
      "url": `${BASE_URL}`,
      "parentOrganization": {
        "@type": "Organization",
        "name": "Sandane Homes",
        "url": `${BASE_URL}`
      },
      "areaServed": [
        "Gurugram",
        "Gurgaon",
        "DLF Cyber City",
        "Golf Course Road",
        "Sushant Lok",
        "Delhi NCR",
        "Noida",
        "Greater Noida"
      ]
    }
  ];

  if (post.faqs && post.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": post.faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    });
  }

  SEO_MAP[`/blog/${post.slug}`] = {
    title: pageTitle,
    description: pageDescription,
    ogImage,
    schemas,
    lang: post.lang || 'en',
    hreflang: [...new Set([post.lang || 'en', 'en'])],
    ...(post.noindex && { noindex: true }),
    // Posts with a `translations` map ({ ja: 'other-slug' }) get real hreflang alternates
    // pointing at each language version, with x-default on the English one.
    ...(post.translations && {
      hreflangLinks: [
        [post.lang || 'en', post.slug],
        ...Object.entries(post.translations),
      ].flatMap(([lang, slug]) => [
        { lang, href: `${BASE_URL}/blog/${slug}` },
        ...(lang === 'en' ? [{ lang: 'x-default', href: `${BASE_URL}/blog/${slug}` }] : []),
      ]),
    }),
  };
});

// ── Landing Pages: Generate dynamic SEO_MAP entries from src/data/landingPages.js ──
landingPages.forEach((page) => {
  const schemas = [];
  const operatedResidence = gurugramResidences.find((r) => r.slug === page.slug);
  
  const isGurgaon = page.location && (page.location.includes('Gurgaon') || page.location.includes('Gurugram'));
  // Standard Apartment Complex Schema with Rich Snippet Ratings & Geo Coordinates
  schemas.push({
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    "name": page.h1,
    "description": page.metaDescription,
    "url": `${BASE_URL}/${page.slug}`,
    "telephone": "+919711722273",
    "address": {
      "@type": "PostalAddress",
      ...(operatedResidence && { "streetAddress": operatedResidence.streetAddress }),
      "addressLocality": isGurgaon ? "Gurugram" : "Greater Noida",
      "addressRegion": isGurgaon ? "Haryana" : "Uttar Pradesh",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": isGurgaon ? "28.4595" : "28.4744",
      "longitude": isGurgaon ? "77.0266" : "77.5040"
    },
    ...(operatedResidence && { "containsPlace": [gurugramResidenceSchema(operatedResidence, BASE_URL)] })
  });

  // Dynamic FAQ page schema if present
  if (page.faqs && page.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": page.faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    });
  }

  if (operatedResidence) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "Residences by Sandane Homes", "item": `${BASE_URL}/residences` },
        { "@type": "ListItem", "position": 3, "name": "Gurgaon", "item": `${BASE_URL}${GURUGRAM_HUB_PATH}` },
        { "@type": "ListItem", "position": 4, "name": page.h1, "item": `${BASE_URL}/${page.slug}` }
      ]
    });
  }

  // Greater Noida & Noida pages sit under the Greater Noida hub (src/data/greaterNoidaResidences.js).
  if (!operatedResidence && isUnderGreaterNoidaHub(`/${page.slug}`)) {
    const name = GREATER_NOIDA_LINKS.find(([p]) => p === `/${page.slug}`)[1];
    schemas.push(greaterNoidaBreadcrumb(`/${page.slug}`, name, BASE_URL));
  }

  // Catarina is a villa, not an apartment: describe the house itself (photos, amenities, size).
  if (page.slug === CATARINA_SLUG) schemas.unshift(catarinaHouseSchema(BASE_URL));

  SEO_MAP[`/${page.slug}`] = {
    title: page.metaTitle,
    description: page.metaDescription,
    ogImage: page.ogImage ? `${BASE_URL}${page.ogImage}` : `${BASE_URL}/residences-og.jpg`,
    schemas
  };
});

// ── Catarina party invites: the maker (indexed) and the page guests open (noindex) ──
Object.entries(INVITE_PAGES_SEO).forEach(([route, page]) => {
  SEO_MAP[route] = {
    title: page.title,
    description: page.description,
    ogImage: `${BASE_URL}${catarinaPhoto(page.photo).src}`,
    schemas: page.schemas,
    ...(page.noindex && { noindex: true }),
  };
});

// ── Catarina planning tools: long weekends 2027 and the party cost splitter ──
Object.entries(PLANNER_PAGES_SEO).forEach(([route, page]) => {
  SEO_MAP[route] = {
    title: page.title,
    description: page.description,
    ogImage: `${BASE_URL}${catarinaPhoto(page.photo).src}`,
    schemas: page.schemas,
  };
});

// ── Catarina keyword pages: parties, staycations, events & shoots (src/data/catarinaPages.js) ──
catarinaPages.forEach((page) => {
  const url = `${BASE_URL}${page.path}`;
  SEO_MAP[page.path] = {
    title: page.metaTitle,
    description: page.metaDescription,
    ogImage: `${BASE_URL}${catarinaPhoto(page.heroPhoto).src}`,
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        about: { "@id": `${BASE_URL}${CATARINA_PATH}#villa` },
        mainEntity: { "@id": `${BASE_URL}${CATARINA_PATH}#villa` },
        primaryImageOfPage: `${BASE_URL}${catarinaPhoto(page.heroPhoto).src}`,
      },
      // The villa itself on every Catarina page (same @id), so each page carries the full facts:
      // size, bedrooms, guest limit, photos and the booking action.
      catarinaHouseSchema(BASE_URL),
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Gurgaon", item: `${BASE_URL}${GURUGRAM_HUB_PATH}` },
          { "@type": "ListItem", position: 3, name: "Catarina by Sandane Homes", item: `${BASE_URL}${CATARINA_PATH}` },
          { "@type": "ListItem", position: 4, name: page.breadcrumb, item: url },
        ],
      },
    ],
  };
});

// ── Markdown copies of the Catarina pages, for AI assistants and agents ──
// Each Catarina page also exists as plain Markdown at the same address plus ".md"
// (e.g. /catarina/party-villa-gurgaon.md), linked from the page's <head> with
// rel="alternate" type="text/markdown" and listed in llms.txt. Built from the same data as the
// pages, so the facts never drift. vercel.json marks *.md noindex so Google keeps ranking the
// HTML page.
const mdLink = (to, label) => `[${label}](${BASE_URL}${to})`;
const mdFacts = (rows) => ['| | |', '|---|---|', ...rows.map(([k, v]) => `| ${k} | ${k === 'Book' ? `WhatsApp ${CATARINA_WHATSAPP} (https://wa.me/918826269690) or the booking form at ${BASE_URL}${CATARINA_PATH}#${CATARINA_FORM_ANCHOR}` : v} |`)].join('\n');
const mdFaqs = (faqs) => faqs.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n');
const mdBook = [
  '## How to book',
  '',
  `- WhatsApp: ${CATARINA_WHATSAPP} (https://wa.me/918826269690)`,
  `- Booking form: ${BASE_URL}${CATARINA_PATH}#${CATARINA_FORM_ANCHOR}`,
  '- Email: residences@sandanehomes.com',
  '- No payment is needed to enquire. Prices are quoted for your dates; none are published.',
].join('\n');
const stripHtml = (t) => t.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const catarinaTopicMarkdown = (page) => [
  `# ${page.h1.main} ${page.h1.sub}: Catarina by Sandane Homes`,
  '',
  `> ${page.metaDescription}`,
  '',
  `Web page: ${BASE_URL}${page.path}`,
  '',
  `## ${stripHtml(page.intro.title)}`,
  '',
  page.intro.paragraphs.join('\n\n'),
  '',
  '## Catarina at a glance',
  '',
  mdFacts(CATARINA_GLANCE),
  '',
  '## Perfect for',
  '',
  page.occasions.map(([, title, text, to]) => `- **${to ? mdLink(to, title) : title}**: ${text}`).join('\n'),
  '',
  '## What you get',
  '',
  page.highlights.map(([, text]) => `- ${text}`).join('\n'),
  '',
  '## Questions',
  '',
  mdFaqs(page.faqs),
  '',
  mdBook,
  '',
  '## More at Catarina',
  '',
  [`- ${mdLink(CATARINA_PATH, 'The villa, every room and long stays')}`,
    ...catarinaPages.filter((p) => p.slug !== page.slug).map((p) => `- ${mdLink(p.path, `${p.h1.main} ${p.h1.sub}`)}`)].join('\n'),
  '',
].join('\n');

const catarinaVillaMarkdown = () => {
  const lp = landingPages.find((p) => p.slug === CATARINA_SLUG);
  return [
    '# Catarina by Sandane Homes: a 5 BHK villa in Sushant Lok 3, Gurgaon',
    '',
    `> ${lp.metaDescription}`,
    '',
    `Web page: ${BASE_URL}${CATARINA_PATH}`,
    '',
    lp.intro,
    '',
    '## Key facts',
    '',
    mdFacts(CATARINA_FACTS),
    '',
    '## Book Catarina for',
    '',
    catarinaPages.map((p) => `- ${mdLink(p.path, `${p.h1.main} ${p.h1.sub}`)}`).join('\n'),
    '',
    '## Photos',
    '',
    CATARINA_PHOTOS.map((ph) => `- ${ph.title}: ${ph.desc} ${BASE_URL}${ph.src}`).join('\n'),
    '',
    '## Questions',
    '',
    mdFaqs(lp.faqs),
    '',
    mdBook,
    '',
    '## Guides',
    '',
    CATARINA_GUIDES.map(([slug, title]) => `- ${mdLink(`/blog/${slug}`, title)}`).join('\n'),
    '',
  ].join('\n');
};

// Long weekends 2027 as Markdown, so AI answers can quote the dates and the leave to take.
const longWeekendsMarkdown = () => [
  '# Long weekends 2027 in India: the full list and the leave to take',
  '',
  `> ${PLANNER_PAGES_SEO[LONG_WEEKENDS_PATH].description}`,
  '',
  `Web page: ${BASE_URL}${LONG_WEEKENDS_PATH}`,
  '',
  '## Every long weekend in 2027',
  '',
  LONG_WEEKENDS_2027.map((w) => [
    `### ${w.name}: ${longDate(w.from)} to ${longDate(w.to)} (${daysBetween(w.from, w.to)} days)`,
    '',
    w.holidays.length ? `Holidays: ${w.holidays.map((d) => `${holidayName(d)} (${weekdayOf(d)} ${dayMonth(d)})`).join(', ')}.` : 'No public holiday: one day of leave on Friday.',
    w.leave.length ? `Leave to take: ${w.leave.map(longDate).join(', ')}.` : 'No leave needed.',
    w.note || '',
  ].filter(Boolean).join('\n')).join('\n\n'),
  '',
  '## Holiday list 2027',
  '',
  ['| Date | Day | Holiday | Type |', '|---|---|---|---|',
    ...HOLIDAYS_2027.map(([d, name, kind, moon]) => `| ${dayMonth(d)} | ${weekdayOf(d)} | ${name}${moon ? ' (can move with the moon)' : ''} | ${kind === 'gazetted' ? 'Gazetted' : 'Restricted'} |`)].join('\n'),
  '',
  `Source: ${HOLIDAY_SOURCE}. Haryana and private companies publish their own lists.`,
  '',
  '## Questions',
  '',
  mdFaqs(LONG_WEEKENDS_FAQS.map((f) => ({ question: f.q, answer: f.a }))),
  '',
  mdBook,
  '',
].join('\n');

const CATARINA_MARKDOWN = [
  [CATARINA_PATH, catarinaVillaMarkdown],
  [LONG_WEEKENDS_PATH, longWeekendsMarkdown],
  ...catarinaPages.map((page) => [page.path, () => catarinaTopicMarkdown(page)]),
];
CATARINA_MARKDOWN.forEach(([route]) => { if (SEO_MAP[route]) SEO_MAP[route].markdownPath = `${route}.md`; });

// ── Residences pages for common searches (src/data/residenceSearchPages.js) ──
residenceSearchPages.forEach((page) => {
  SEO_MAP[`/${page.slug}`] = {
    title: page.metaTitle,
    description: page.metaDescription,
    ogImage: `${BASE_URL}/residences-og.jpg`,
    // Pages for areas we don't serve point Google at the page that does.
    ...(page.canonicalPath && { canonicalUrl: `${BASE_URL}${page.canonicalPath}` }),
    schemas: residenceSearchSchemas(page, BASE_URL),
  };
});


// ── Korean stays in Greater Noida: guest house and apartments (EN / KO) ──
koreanStayPages.forEach((page) => {
  page.langs.forEach((lang) => {
    const t = page.content[lang];
    const url = `${BASE_URL}${stayPath(page.slug, lang)}`;
    SEO_MAP[stayPath(page.slug, lang)] = {
      title: t.metaTitle,
      description: t.metaDescription,
      ogImage: `${BASE_URL}/residences-og.jpg`,
      lang,
      hreflangLinks: [
        ...page.langs.map((l) => ({ lang: l, href: `${BASE_URL}${stayPath(page.slug, l)}` })),
        { lang: 'x-default', href: `${BASE_URL}${stayPath(page.slug, 'en')}` },
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": t.breadcrumbHome, "item": `${BASE_URL}/` },
            { "@type": "ListItem", "position": 2, "name": t.h1, "item": url }
          ]
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": t.faqs.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
        }
      ]
    };
  });
});


const distPath = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distPath, 'index.html');

// Ensure dist and index.html exist
if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found. Make sure to run `vite build` first.');
  process.exit(1);
}

const originalHtml = fs.readFileSync(indexHtmlPath, 'utf8');

// Server-render each route's body (built by `vite build --ssr`) so crawlers that don't
// run JavaScript still see the page content. If the SSR bundle is missing, pages keep
// an empty #root and the client renders them as before.
let renderApp = null;
const ssrEntryPath = path.join(__dirname, 'dist-ssr', 'entry-server.js');
if (fs.existsSync(ssrEntryPath)) {
  const ssr = await import(ssrEntryPath);
  renderApp = ssr.render;
  if (ssr.preload) await ssr.preload(); // code-split pages (the blog) must be loaded before rendering
} else {
  console.warn('dist-ssr/entry-server.js not found; skipping body prerender.');
}
let prerenderedCount = 0;
const prerenderFailures = [];

// Answer-engine data shared with the pages (src/data/residencesAnswers.js): FAQ answers,
// the Daikin resident's review and a last-reviewed date, so the prerendered <head> carries
// the same structured data the pages render.
SEO_MAP['/residences'].schemas.push(
  faqPageSchema(RESIDENCES_FAQS),
  reviewedWebPageSchema(`${BASE_URL}/residences`, 'Residences by Sandane Homes'),
);
SEO_MAP['/gurugram/japanese-expat-housing'].schemas.push(
  faqPageSchema(JAPANESE_GURGAON_FAQS),
  reviewedWebPageSchema(`${BASE_URL}/gurugram/japanese-expat-housing`, 'Japanese Expat Housing in Gurgaon'),
);
SEO_MAP['/gurugram/korean-expat-housing'].schemas.push(
  faqPageSchema(KOREAN_GURGAON_FAQS),
  reviewedWebPageSchema(`${BASE_URL}/gurugram/korean-expat-housing`, 'Korean Expat Housing in Gurgaon'),
);

// The partner pages answer on two addresses each (/partner/... and /partner-with-us/...).
// The second address is only an alias: its canonical points at the main one (the same URL
// the page itself sets client-side) and it stays out of the sitemaps, so Google sees one page.
const ALIAS_CANONICALS = {
  '/partner': '/partner-with-us',
  '/partner-with-us/gurugram-home-owners': '/partner/gurugram-home-owners',
  '/partner-with-us/gurugram-building-owners': '/partner/gurugram-building-owners',
  '/partner-with-us/building-owners': '/partner/building-owners',
  '/partner-with-us/greater-noida-building-owners': '/partner/greater-noida-building-owners',
  '/partner-form': '/partner/apply',
  '/property-partner': '/partner/apply',
};
Object.entries(ALIAS_CANONICALS).forEach(([alias, main]) => {
  if (SEO_MAP[alias]) SEO_MAP[alias].canonicalUrl = `${BASE_URL}${main}`;
});

// Routes that should not be listed in the sitemaps: aliases and noindex pages.
const NOT_IN_SITEMAP = new Set([
  ...Object.keys(ALIAS_CANONICALS),
  ...Object.keys(SEO_MAP).filter((route) => SEO_MAP[route].noindex),
]);
const dropUnlistedUrls = (xml) =>
  xml.replace(/  <url>\n    <loc>([^<]*)<\/loc>[\s\S]*?<\/url>\n/g, (block, loc) =>
    NOT_IN_SITEMAP.has(loc.replace(BASE_URL, '') || '/') ? '' : block);

// ── Structured data: one copy of each block, in <head> ──
// Pages render their JSON-LD through <SEO> only on the server (see SEO.jsx). After a page
// is prerendered, its blocks are taken out of the body and merged with SEO_MAP's, page
// blocks first; an SEO_MAP block of a type the page already has is skipped. Then:
// - the single site Organization is added, and any other copy of it is dropped;
// - Residences is a service-area business: an ApartmentComplex block becomes a Service,
//   or, on a building page, a WebPage about that building (name and locality only);
// - nested Sandane Homes / Residences organisations become @id references.
const BUILDING_PLACE_NAMES = {
  'serviced-apartments-ansal-golf-links': 'Ansal Golf Links',
  'serviced-apartments-godrej-golf-link': 'Godrej Golf Links',
  'serviced-apartments-jaypee-greens': 'Jaypee Greens',
};
landingPages.forEach((p) => {
  if (p.location) BUILDING_PLACE_NAMES[p.slug] = String(p.h1).split(',')[0].trim();
});

const decodeEntities = (t) => t
  .replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

const extractBodySchemas = (html) => {
  const blocks = [];
  const body = html.replace(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g, (m, json) => {
    try { blocks.push(JSON.parse(json)); } catch {
      try { blocks.push(JSON.parse(decodeEntities(json))); } catch { /* not JSON: drop */ }
    }
    return '';
  });
  return { body, blocks };
};

const orgRefs = (node, depth = 0) => {
  if (Array.isArray(node)) return node.map((n) => orgRefs(n, depth + 1));
  if (!node || typeof node !== 'object') return node;
  if (depth > 0 && node['@type'] === 'Organization') {
    if (node.name === 'Sandane Homes' || node['@id'] === ORG_ID) return SANDANE_PARENT_ORGANIZATION;
    if (node.name === 'Residences by Sandane Homes' || node['@id'] === RESIDENCES_ID) return RESIDENCES_REF;
  }
  const out = {};
  for (const [k, v] of Object.entries(node)) out[k] = orgRefs(v, depth + 1);
  return out;
};

const normalizeBlock = (route, b) => {
  const type = b['@type'];
  if ((type === 'Organization' || type === 'LocalBusiness') && (b.name === 'Sandane Homes' || b['@id'] === ORG_ID)) return null;
  if (type === 'Organization' && (b.name === 'Residences by Sandane Homes' || b['@id'] === RESIDENCES_ID)) {
    const { address, geo, priceRange, logo, contactPoint, areaServed, telephone, email, description, ...rest } = b;
    return { ...rest, '@id': RESIDENCES_ID, parentOrganization: SANDANE_PARENT_ORGANIZATION };
  }
  if (type === 'ApartmentComplex') {
    const slug = route.slice(1);
    const locality = b.address?.addressLocality || 'Gurugram';
    const region = b.address?.addressRegion || (locality === 'Gurugram' ? 'Haryana' : 'Uttar Pradesh');
    // Catarina's page is about the villa described by its House block: point to it by @id.
    if (slug === CATARINA_SLUG) {
      return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: b.url || `${BASE_URL}${route}`,
        name: b.name,
        description: b.description,
        about: { '@id': `${BASE_URL}${CATARINA_PATH}#villa` },
        provider: RESIDENCES_REF,
      };
    }
    if (BUILDING_PLACE_NAMES[slug]) {
      return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: b.url || `${BASE_URL}${route}`,
        name: b.name,
        description: b.description,
        about: {
          '@type': 'Place',
          name: BUILDING_PLACE_NAMES[slug],
          address: { '@type': 'PostalAddress', addressLocality: locality, addressRegion: region, addressCountry: 'IN' },
        },
        provider: RESIDENCES_REF,
      };
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: b.name,
      description: b.description,
      url: b.url || `${BASE_URL}${route}`,
      serviceType: 'Furnished 3–5 BHK homes and villas for expat and corporate employees',
      areaServed: b.areaServed || [locality],
      provider: RESIDENCES_REF,
    };
  }
  return b;
};

const finalSchemas = (route, pageBlocks, mapBlocks) => {
  const pageTypes = new Set(pageBlocks.map((b) => b?.['@type']));
  const merged = [...pageBlocks, ...mapBlocks.filter((b) => !pageTypes.has(b?.['@type']))];
  const seen = new Set();
  const out = [SANDANE_ORGANIZATION_SCHEMA];
  seen.add(JSON.stringify(SANDANE_ORGANIZATION_SCHEMA));
  for (const raw of merged) {
    if (!raw || typeof raw !== 'object') continue;
    const n = normalizeBlock(route, raw);
    if (!n) continue;
    const block = { '@context': 'https://schema.org', ...orgRefs(n) };
    const key = JSON.stringify(block);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(block);
  }
  return out;
};

// ── Markdown copies of the Residences pages, for AI assistants and agents ──
// Same idea as the Catarina copies above: every Gurgaon Residences page also exists as plain
// Markdown at its address plus ".md", linked from <head> and listed in llms.txt. Built from the
// page data, so the facts match the HTML. vercel.json marks *.md noindex.
const RES_CONTACT_MD = [
  '## Contact',
  '',
  '- WhatsApp: +91 88262 69690 (https://wa.me/918826269690)',
  '- Phone: +91 97117 22273',
  '- Email: residences@sandanehomes.com',
  `- Corporate housing quote form: ${BASE_URL}/corporate-housing-quote`,
  '- LINE (Japanese): https://line.me/ti/p/hrUpm82UQu',
  '- No prices are published; quotes depend on the home, the dates and the services.',
].join('\n');
const RES_FACTS_MD = [
  '## Residences by Sandane Homes: key facts',
  '',
  '| | |',
  '|---|---|',
  '| What | Entire furnished 3–5 BHK homes and villas, not hotel rooms or shared flats |',
  '| Who for | Expat and corporate employees, families and project teams |',
  '| Minimum stay | 30 days, then month by month, up to multi-year postings |',
  '| Included | Furniture and kitchenware, daily housekeeping (linen changed twice a week), Wi-Fi, electricity, water, 100% power backup, maintenance and repairs |',
  '| Billing | Company lease, one monthly GST invoice to the company; no broker fees |',
  '| Languages | Help in Japanese, and a bilingual city guide on arrival |',
  '| Where | Gurugram (Gurgaon); on demand also Noida and Greater Noida |',
  '| Price | Not published; quoted for the home and dates |',
].join('\n');
const resHomeUrl = (h) => `${BASE_URL}/${h.slug}`;
const RES_HOMES_MD = [
  '## Our homes in Gurgaon',
  '',
  '| Home | Where | Type | Size | Nearest metro | To DLF Cyber City |',
  '|---|---|---|---|---|---|',
  ...gurugramResidences.filter((h) => h.slug !== CATARINA_SLUG).map((h) =>
    `| [${h.name}](${resHomeUrl(h)}) | ${h.sector}, ${h.neighbourhood} | ${h.configuration} | ${h.size || ''} | ${h.metro || ''} | ${h.cyberCity || ''} |`),
  `| [Catarina by Sandane Homes](${BASE_URL}${CATARINA_PATH}) | Sushant Lok 3, Sector 57 | 5 BHK villa, also single ensuite rooms | about 6,000 sq ft | | |`,
].join('\n');
const mdQa = (faqs) => faqs.map(({ q, a }) => `### ${q}\n\n${stripHtml(a)}`).join('\n\n');
// FAQs from the page's FAQPage schema: from SEO_MAP, or else from the finished HTML (some pages
// add their FAQ block while prerendering). The Markdown files are written after the HTML.
const faqsFromSeo = (route) => {
  let fp = (SEO_MAP[route]?.schemas || []).find((s) => s && s['@type'] === 'FAQPage');
  if (!fp) {
    try {
      const html = fs.readFileSync(path.join(distPath, route.substring(1), 'index.html'), 'utf8');
      for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
        const j = JSON.parse(m[1]);
        const found = (j['@graph'] || [j]).find((s) => s && s['@type'] === 'FAQPage');
        if (found) { fp = found; break; }
      }
    } catch { /* no HTML yet: no FAQs */ }
  }
  return fp ? fp.mainEntity.map((m) => ({ q: m.name, a: m.acceptedAnswer?.text || '' })) : [];
};
const resPage = ({ route, heading, intro = [], body = [], faqs = [], related = [] }) => [
  `# ${heading}`,
  '',
  `> ${SEO_MAP[route].description}`,
  '',
  `Web page: ${BASE_URL}${route}`,
  '',
  ...intro.flatMap((p) => [stripHtml(p), '']),
  ...body.flatMap((b) => [b, '']),
  RES_FACTS_MD,
  '',
  RES_HOMES_MD,
  '',
  ...(faqs.length ? ['## Questions', '', mdQa(faqs), ''] : []),
  RES_CONTACT_MD,
  '',
  ...(related.length ? ['## Related pages', '', related.map(([to, label]) => `- [${label}](${to.startsWith('http') ? to : BASE_URL + to})`).join('\n'), ''] : []),
].join('\n');

const RESIDENCES_MARKDOWN = [];
const addResMd = (route, build) => { if (SEO_MAP[route]) RESIDENCES_MARKDOWN.push([route, build]); };

// Keyword pages (src/data/residenceSearchPages.js): full text.
residenceSearchPages.filter((p) => !p.canonicalPath).forEach((page) => {
  addResMd(`/${page.slug}`, () => resPage({
    route: `/${page.slug}`,
    heading: page.h1,
    intro: [page.lead],
    body: page.sections.map((s) => [
      `## ${s.heading}`,
      '',
      ...(s.paragraphs || []).map(stripHtml).flatMap((x) => [x, '']),
      ...(s.points ? [s.points.map((x) => `- ${stripHtml(x)}`).join('\n')] : []),
    ].join('\n').trim()),
    faqs: (page.faqs || []).map((f) => ({ q: f.q || f.question, a: f.a || f.answer })),
    related: (page.related || []).map((r) => [r.href, r.text]),
  }));
});

// The Gurgaon homes hub.
addResMd(GURUGRAM_HUB_PATH, () => resPage({
  route: GURUGRAM_HUB_PATH,
  heading: 'Serviced apartments in Gurgaon for expats: homes by Residences by Sandane Homes',
  body: gurugramResidences.filter((h) => h.slug !== CATARINA_SLUG).map((h) => [
    `## ${h.name}, ${h.sector}`,
    '',
    `${h.propertyType}, ${h.configuration}${h.size ? `, ${h.size}` : ''}. ${h.neighbourhood}. Nearest metro: ${h.metro}. DLF Cyber City: ${h.cyberCity}. Best for: ${h.bestFor}.`,
    '',
    (h.highlights || []).map((x) => `- ${x}`).join('\n'),
    '',
    `Page: ${resHomeUrl(h)}`,
  ].join('\n')),
  faqs: gurugramHubFaqs,
  related: [['/gurugram-corporate-housing', 'Corporate housing in Gurgaon'], ['/gurugram/japanese-expat-housing', 'Japanese expat housing in Gurgaon'], ['/residences', 'Residences by Sandane Homes']],
}));

// Each home we run in Gurgaon (src/data/landingPages.js + gurugramResidences.js).
gurugramResidences.filter((h) => h.slug !== CATARINA_SLUG).forEach((h) => {
  const lp = landingPages.find((p) => p.slug === h.slug);
  if (!lp) return;
  addResMd(`/${h.slug}`, () => resPage({
    route: `/${h.slug}`,
    heading: lp.h1,
    intro: [lp.intro],
    body: [
      ['## This home', '', '| | |', '|---|---|',
        `| Building | ${h.name}, ${h.sector}, ${h.neighbourhood} |`,
        `| Type | ${h.propertyType}, ${h.configuration} |`,
        ...(h.size ? [`| Size | ${h.size} |`] : []),
        `| Nearest metro | ${h.metro} |`,
        `| DLF Cyber City | ${h.cyberCity} |`,
        `| Best for | ${h.bestFor} |`].join('\n'),
      ...(lp.inclusions?.length ? [['## What is included', '', lp.inclusions.map((x) => `- ${stripHtml(x)}`).join('\n')].join('\n')] : []),
    ],
    faqs: (lp.faqs || []).map((f) => ({ q: f.question, a: f.answer })),
    related: [[GURUGRAM_HUB_PATH, 'All our homes in Gurgaon'], ...(lp.related || []).map((r) => [r.link, r.text])],
  }));
});

// Hub and audience pages: their FAQs come from the page's own FAQPage schema.
[
  ['/residences', 'Residences by Sandane Homes: furnished homes for expat and corporate employees'],
  ['/gurugram-corporate-housing', 'Corporate housing in Gurgaon'],
  ['/gurugram/japanese-expat-housing', 'Japanese expat housing in Gurgaon (日本人駐在員向け住宅)'],
  ['/gurugram/korean-expat-housing', 'Korean expat housing in Gurgaon'],
].forEach(([route, heading]) => addResMd(route, () => resPage({ route, heading, faqs: faqsFromSeo(route) })));

RESIDENCES_MARKDOWN.forEach(([route]) => { SEO_MAP[route].markdownPath = `${route}.md`; });

Object.keys(SEO_MAP).forEach((route) => {
  const seo = SEO_MAP[route];
  const canonical = seo.canonicalUrl || `${BASE_URL}${route === '/' ? '' : route}`;
  const ogImage = seo.ogImage || `${BASE_URL}/residences-og.jpg`;

  // Start with the original HTML
  let newHtml = originalHtml;

  // 1. Replace <title>
  newHtml = newHtml.replace(/<title>.*?<\/title>/i, `<title>${seo.title}</title>`);

  // 2. Replace <meta name="description">
  if (newHtml.includes('<meta name="description"')) {
    newHtml = newHtml.replace(/<meta name="description" content=".*?"\s*\/?>/i, `<meta name="description" content="${seo.description}" />`);
  } else {
    newHtml = newHtml.replace('</title>', `</title>\n    <meta name="description" content="${seo.description}" />`);
  }

  // 3. Strip ALL existing OG tags, canonical, twitter tags from the base HTML
  //    so they don't appear twice (with homepage values first, page-specific second).
  newHtml = newHtml
    .replace(/<meta property="og:[^"]*" content="[^"]*"\s*\/?>\n?/gi, '')
    .replace(/<meta name="twitter:[^"]*" content="[^"]*"\s*\/?>\n?/gi, '')
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>\n?/gi, '');

  // 3b. Keep noindex pages out of Google's index (links on them are still followed)
  if (seo.noindex) {
    newHtml = newHtml.replace(/<meta name="robots" content="[^"]*"\s*\/?>/i, '<meta name="robots" content="noindex, follow" />');
  }

  // 4. Set the html lang attribute for language-targeted pages
  if (seo.lang) {
    newHtml = newHtml.replace(/<html lang=".*?"/i, `<html lang="${seo.lang}"`);
  }

  // hreflang alternate links (all variants point to the same URL — one page serves both languages)
  const hreflangTags = (seo.hreflangLinks || (seo.hreflang || []).map((l) => ({ lang: l, href: canonical })))
    .map(({ lang, href }) => `<link rel="alternate" hreflang="${lang}" href="${href}" />`)
    .join('\n    ');

  // Static JSON-LD so non-JS crawlers (ChatGPT, Perplexity, etc.) see the schemas
  // JSON-LD is filled in after the body is rendered (see finalSchemas).
  const schemaTags = '<!--JSONLD-->';

  // 5. Inject canonical, OG, and Twitter tags before </head>
  const tagsToInject = `
    <link rel="canonical" href="${canonical}" />
    ${hreflangTags}
    ${seo.markdownPath ? `<link rel="alternate" type="text/markdown" href="${BASE_URL}${seo.markdownPath}" title="Markdown version for AI assistants" />` : ''}
    <meta property="og:title" content="${seo.title}" />
    <meta property="og:description" content="${seo.description}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Sandane Homes" />
    <meta property="og:image" content="${ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${seo.title}" />
    <meta name="twitter:description" content="${seo.description}" />
    <meta name="twitter:image" content="${ogImage}" />
    ${schemaTags}
  `;

  newHtml = newHtml.replace('</head>', `${tagsToInject}\n  </head>`);

  // 6. Prerender the page body. data-prerendered tells main.jsx which path this markup
  //    belongs to, so it only hydrates when the URL matches.
  let pageSchemaBlocks = [];
  if (renderApp) {
    try {
      // React 19 emits Helmet's <title>/<meta>/<link> inline in renderToString output.
      // The <head> above already has the correct ones, so drop the body copies.
      const rendered = renderApp(route)
        .replace(/<title>[\s\S]*?<\/title>/g, '')
        .replace(/<(meta|link)\b[^>]*\/?>/g, '');
      const { body: appHtml, blocks } = extractBodySchemas(rendered);
      pageSchemaBlocks = blocks;
      newHtml = newHtml.replace('<div id="root"></div>', `<div id="root" data-prerendered="${route}">${appHtml}</div>`);
      prerenderedCount++;
    } catch (err) {
      prerenderFailures.push(`${route}: ${err.message}`);
    }
  }

  // One copy of each JSON-LD block, in <head>.
  const jsonLd = finalSchemas(route, pageSchemaBlocks, seo.schemas || [])
    .map((x) => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');
  newHtml = newHtml.replace('<!--JSONLD-->', jsonLd);

  // Determine where to save the file
  if (route === '/') {
    // Overwrite the root index.html
    fs.writeFileSync(indexHtmlPath, newHtml, 'utf8');
    console.log(`Generated SEO tags for / (root)`);
  } else {
    // Create a subfolder for the route and save as index.html
    const routePath = path.join(distPath, route.substring(1)); // remove leading slash
    if (!fs.existsSync(routePath)) {
      fs.mkdirSync(routePath, { recursive: true });
    }
    fs.writeFileSync(path.join(routePath, 'index.html'), newHtml, 'utf8');
    console.log(`Generated SEO tags for ${route}`);
  }
});

// Write the Markdown copies of the Catarina pages (see CATARINA_MARKDOWN above).
CATARINA_MARKDOWN.forEach(([route, build]) => {
  const file = path.join(distPath, `${route.substring(1)}.md`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, build(), 'utf8');
});
console.log(`Wrote ${CATARINA_MARKDOWN.length} Catarina Markdown pages.`);
RESIDENCES_MARKDOWN.forEach(([route, build]) => {
  const file = path.join(distPath, `${route.substring(1)}.md`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, build(), 'utf8');
});
console.log(`Wrote ${RESIDENCES_MARKDOWN.length} Residences Markdown pages.`);

if (renderApp) {
  console.log(`Prerendered page HTML for ${prerenderedCount} routes.`);
  if (prerenderFailures.length) {
    console.warn(`Prerender failed for ${prerenderFailures.length} routes (they fall back to client rendering):`);
    prerenderFailures.forEach((f) => console.warn(`  ${f}`));
  }
}

// ── Keep sitemap.xml in sync with high priority blog posts and landing pages automatically ──
const highPrioritySlugs = [
  // Gurugram residences we operate + their hub
  GURUGRAM_HUB_PATH.substring(1),
  ...gurugramResidences.map((r) => r.slug),
  'gurugram-property-owners-managed-leasing',
  'gurugram-apartment-rental-income-comparison',
  'serviced-apartments-greater-noida-japanese-expats',
  'serviced-apartments-greater-noida-korean-expats',
  'up-japan-city-noida-international-airport-yeida-expat-housing',
  'japan-city-yamuna-expressway-corporate-accommodation-japanese-engineers',
  'up-japan-township-noida-airport-expat-villas-serviced-residences',
  'japan-city-noida-international-airport-japanese-expat-housing-ja',
  'japanese-corporate-relocation-housing-greater-noida-yeida-guide',
  'automotive-supply-chain-japanese-engineers-housing-greater-noida',
  'yamuna-expressway-industrial-park-expat-housing-sandane-homes',
  'japanese-speaking-support-expat-serviced-apartments-noida-gurgaon',
  'sekisui-dljm-corporate-housing-greater-noida-yeida',
  'seiko-advance-industrial-coating-expats-noida-greater-noida',
  'mobase-india-corporate-serviced-apartments-greater-noida',
  'iljin-electronics-ascent-k-corporate-residences-greater-noida',
  'india-steel-summit-sumitomo-corporate-housing-greater-noida',
  'hitachi-high-tech-corporate-housing-noida-greater-noida-yeida',
  'lg-electronics-techzone-corporate-serviced-apartments-greater-noida',
  'spark-minda-automotive-joint-venture-corporate-housing-greater-noida',
  'escorts-kubota-japanese-expats-corporate-housing-greater-noida-yeida',
  'japanese-city-noida-international-airport-yeida-corporate-housing',
  'coco-house-premier-boutique-hotel-near-india-expo-mart',
  'amaaltash-by-sandane-homes-serene-executive-boutique-hotel',
  'the-glam-by-sandane-homes-luxury-boutique-suites-noida-airport',
  'coco-house-korean-boutique-hotel-expo-mart-guide',
  'amaaltash-by-sandane-homes-korean-boutique-hotel-guide',
  'the-glam-by-sandane-homes-korean-luxury-hotel-guide',
  'coco-house-japanese-boutique-hotel-expo-mart-guide',
  'amaaltash-by-sandane-homes-japanese-boutique-hotel-guide',
  'the-glam-by-sandane-homes-japanese-luxury-suites-guide',
  'coco-house-chinese-boutique-hotel-expo-mart-guide',
  'amaaltash-by-sandane-homes-chinese-boutique-hotel-guide',
  'the-glam-by-sandane-homes-chinese-luxury-hotel-guide',
  'residences-by-sandane-homes-ultimate-expat-serviced-apartments-guide-greater-noida',
  'residences-by-sandane-homes-corporate-relocation-housing-noida-expressway',
  'residences-by-sandane-homes-korean-expat-housing-ansal-golf-links-guide',
  'residences-by-sandane-homes-korean-long-stay-serviced-apartments-noida',
  'residences-by-sandane-homes-japanese-expat-serviced-apartments-greater-noida',
  'residences-by-sandane-homes-japanese-relocation-long-stay-guide-noida',
  'residences-by-sandane-homes-chinese-expat-serviced-apartments-greater-noida',
  'residences-by-sandane-homes-chinese-corporate-long-stay-housing-noida',
  'residences-by-sandane-homes-luxury-villas-japanese-korean-expats-greater-noida',
  'residences-by-sandane-homes-korean-luxury-villas-guide',
  'residences-by-sandane-homes-japanese-luxury-villas-guide',
  'residences-by-sandane-homes-chinese-luxury-villas-guide',
  'residences-by-sandane-homes-3bhk-luxury-serviced-apartments-japanese-korean-expats',
  'residences-by-sandane-homes-korean-3bhk-serviced-apartments-guide',
  'residences-by-sandane-homes-japanese-3bhk-serviced-apartments-guide',
  'residences-by-sandane-homes-chinese-3bhk-serviced-apartments-guide',
  'residences-by-sandane-homes-2bhk-luxury-serviced-apartments-japanese-korean-expats',
  'residences-by-sandane-homes-korean-2bhk-serviced-apartments-guide',
  'residences-by-sandane-homes-japanese-2bhk-serviced-apartments-guide',
  'residences-by-sandane-homes-chinese-2bhk-serviced-apartments-guide',
  'residences-by-sandane-homes-1bhk-luxury-serviced-apartments-japanese-korean-expats',
  'residences-by-sandane-homes-korean-1bhk-serviced-apartments-guide',
  'residences-by-sandane-homes-japanese-1bhk-serviced-apartments-guide',
  'residences-by-sandane-homes-chinese-1bhk-serviced-apartments-guide',
  'coco-house-auto-guide-749892',
  'amaaltash-by-sandane-homes-auto-guide-749892',
  'the-glam-by-sandane-homes-auto-guide-749892',
  'residences-by-sandane-homes-auto-guide-749892',
  'coco-house-auto-guide-798702',
  'amaaltash-by-sandane-homes-auto-guide-798702',
  'the-glam-by-sandane-homes-auto-guide-798702',
  'residences-by-sandane-homes-auto-guide-798702',
  'residences-by-sandane-homes-japanese-expat-housing-guide-noida',
  'coco-house-japanese-business-trip-hotel-india-expo-mart',
  'residences-by-sandane-homes-korean-expat-housing-greater-noida',
  'amaaltash-by-sandane-homes-korean-executive-hotel-rooms',
  'residences-by-sandane-homes-chinese-expat-serviced-apartments',
  'the-glam-by-sandane-homes-chinese-executive-boutique-stay',
  'coco-house-auto-guide-128805',
  'amaaltash-by-sandane-homes-auto-guide-128805',
  'the-glam-by-sandane-homes-auto-guide-128805',
  'residences-by-sandane-homes-auto-guide-128805',
  'coco-house-auto-guide-091160',
  'amaaltash-by-sandane-homes-auto-guide-091160',
  'the-glam-by-sandane-homes-auto-guide-091160',
  'residences-by-sandane-homes-auto-guide-091160',
  'coco-house-auto-guide-119507',
  'amaaltash-by-sandane-homes-auto-guide-119507',
  'the-glam-by-sandane-homes-auto-guide-119507',
  'residences-by-sandane-homes-auto-guide-119507',
  'the-glam-by-sandane-homes-luxury-boutique-stay-ansal-golf-links',
  'amara-inn-by-sandane-homes-corporate-extended-stay-hotel-greater-noida',
  'saffron-inn-by-sandane-homes-peaceful-hotel-near-india-expo-mart',
  'sandane-homes-complete-hotel-portfolio-guide-greater-noida',
  'coco-house-hotel-near-auto-expo-2026-greater-noida',
  'coco-house-corporate-hotel-stay-knowledge-park-greater-noida',
  'coco-house-vs-5-star-hotels-india-expo-mart-stay',
  'coco-house-early-check-in-late-check-out-expo-mart-exhibitors',
  'coco-house-long-stay-hotel-rooms-surajpur-industrial-area',
  'residences-by-sandane-homes-luxury-3bhk-family-serviced-apartments-greater-noida',
  'residences-by-sandane-homes-relocation-guide-corporate-expats-noida',
  'coco-house-boutique-stay-creative-agencies-media-crews-expo-mart',
  'coco-house-group-booking-discounted-rates-trade-fairs-greater-noida',
  'amaaltash-by-sandane-homes-ihe-2026-exhibitor-hotel-booking-guide',
  'amaaltash-by-sandane-homes-group-stay-hospitality-delegates-ihe-expo-mart',
  'amaaltash-by-sandane-homes-executive-hotel-rooms-kitchenette-ihe-2026',
  'amaaltash-by-sandane-homes-vs-5-star-hotels-ihe-2026-expo-mart',
  'amaaltash-by-sandane-homes-early-check-in-gst-billing-ihe-2026',
  'residences-by-sandane-homes-korean-expat-housing-greater-noida',
  'residences-by-sandane-homes-japanese-expat-housing-greater-noida',
  'residences-by-sandane-homes-serviced-apartments-near-india-expo-mart',
  'residences-by-sandane-homes-luxury-villas-ansal-golf-links-greater-noida',
  'residences-by-sandane-homes-long-stay-extended-stay-apartments-noida-expressway',
  'residences-by-sandane-homes-vs-5-star-hotels-corporate-stays-greater-noida',
  'amaaltash-sandane-homes-boutique-hotel-ansal-golf-links-greater-noida',
  'the-glam-sandane-homes-boutique-hotel-ansal-golf-links-greater-noida',
  'residences-by-sandane-homes-luxury-serviced-apartments-greater-noida',
  'residences-by-sandane-homes-expat-housing-ansal-golf-links-greater-noida',
  'residences-by-sandane-homes-corporate-serviced-apartments-long-stay',
  'residences-by-sandane-homes-furnished-2bhk-3bhk-apartments-near-pari-chowk',
  'residences-by-sandane-homes-relocation-housing-surajpur-yamuna-expressway',
  'coco-house-sandane-homes-boutique-hotel-near-india-expo-mart',
  'coco-house-sandane-homes-group-accommodation-for-trade-exhibitors',
  'coco-house-sandane-homes-hotel-near-pari-chowk-greater-noida',
  'coco-house-sandane-homes-budget-luxury-hotel-knowledge-park',
  'coco-house-sandane-homes-long-stay-corporate-guest-house',
  'sandane-homes-luxury-suites-greater-noida-ansal-golf-links',
  'amaaltash-hotel-near-surajpur-industrial-area-greater-noida',
  'the-glam-luxury-stay-near-noida-international-airport-corridor',
  'amara-inn-hotel-near-yamuna-expressway-industrial-hub',
  'coco-house-corporate-team-housing-greater-noida',
  'hotels-near-auto-expo-2026-india-expo-mart-greater-noida',
  'hotels-near-noida-expo-centre-sector-62-greater-noida-corridor',
  'best-boutique-hotels-in-greater-noida-with-kitchenette-wifi',
  'serviced-apartments-vs-hotels-near-india-expo-mart-greater-noida',
  'hotels-near-galgotias-university-sharda-university-knowledge-park',
  'sandane-homes-luxury-hotel-near-india-expo-mart-gate-1',
  'amaaltash-hotel-near-knowledge-park-2-expo-mart-greater-noida',
  'the-glam-boutique-hotel-near-pari-chowk-expo-mart',
  'amara-inn-corporate-hotel-extended-stay-expo-mart',
  'coco-house-group-booking-hotel-single-gst-expo-mart',
  'hotels-near-ihgf-delhi-fair-2026-india-expo-mart',
  'hotels-near-elecrama-2026-india-expo-mart-greater-noida',
  'hotels-near-renewable-energy-india-expo-rei-2026',
  'hotels-near-cphi-pmec-india-2026-greater-noida',
  'hotels-5-minutes-from-india-expo-mart-greater-noida',
  'sandane-homes-luxury-hotel-near-ihe-2026-greater-noida',
  'amaaltash-hotel-near-ihe-2026-india-expo-mart-greater-noida',
  'the-glam-boutique-hotel-near-ihe-2026-greater-noida',
  'amara-inn-hotel-near-ihe-2026-india-expo-mart-greater-noida',
  'coco-house-hotel-near-ihe-2026-india-expo-mart-greater-noida',
  'coco-house-premier-boutique-hotel-homestay-near-india-expo-mart',
  'amaaltash-by-sandane-homes-luxury-boutique-hotel-homestay-ansal-golf-links',
  'the-glam-by-sandane-homes-contemporary-boutique-hotel-noida-airport-corridor',
  'amara-inn-by-sandane-homes-executive-boutique-hotel-near-expo-mart',
  'saffron-inn-by-sandane-homes-warm-boutique-hotel-homestay-greater-noida',
  'pine-tales-by-sandane-homes-scenic-nature-boutique-hotel-retreat',
  'sandane-homes-hotel-luxury-boutique-suites-kitchenette-expo-mart',
  'residences-by-sandane-homes-korean-expat-relocation-guide-greater-noida',
  'residences-by-sandane-homes-korean-family-luxury-gated-villas',
  'residences-by-sandane-homes-chinese-enterprise-corporate-housing-guide',
  'residences-by-sandane-homes-chinese-expat-family-villas-guide',
  'residences-by-sandane-homes-expat-relocation-housing-guide-greater-noida',
  'coco-house-exhibition-booth-crew-group-hotel-stay-expo-mart',
  'amaaltash-by-sandane-homes-boutique-hotel-surajpur-industrial-corridor',
  'residences-by-sandane-homes-japanese-korean-expat-family-villas',
  'the-glam-by-sandane-homes-luxury-boutique-hotel-suites-pari-chowk',
  'amara-inn-by-sandane-homes-corporate-hotel-visiting-engineers-noida',
  'sandane-homes-hotel-flagship-luxury-boutique-hotel-suites',
  'hotels-near-ihe-2026-india-international-hospitality-expo',
  'extended-stay-hotel-greater-noida-amara-inn',
  'boutique-hotel-greater-noida-the-glam',
  'group-booking-hotel-near-india-expo-mart',
  'hotels-near-india-expo-mart-greater-noida',
  'amaaltash-hotel-near-india-expo-mart-greater-noida',
  'saffron-inn-hotel-near-india-expo-mart-greater-noida',
  'coco-house-hotel-near-india-expo-mart-greater-noida',
  'glam-hotel-near-india-expo-mart-greater-noida',
  'amara-inn-hotel-near-india-expo-mart-greater-noida',
  'the-glam-luxury-hotel-near-india-expo-mart-greater-noida',
  'the-glam-boutique-hotel-near-pari-chowk-greater-noida',
  'amara-inn-corporate-hotel-near-india-expo-mart-greater-noida',
  'amara-inn-hotel-near-pari-chowk-metro-station-greater-noida',
  'coco-house-boutique-hotel-near-india-expo-mart-greater-noida',
  'coco-house-hotel-near-pari-chowk-greater-noida',
  'best-corporate-hotels-greater-noida',
  'hotels-near-knowledge-park-greater-noida',
  'hotels-near-pari-chowk-greater-noida',
  'business-hotels-greater-noida-for-trade-fair-teams',
  'serviced-apartments-greater-noida',
  'korean-expat-housing-delhi-ncr',
  'japanese-expat-housing-delhi-ncr',
  'chinese-expat-housing-greater-noida',
  'gurugram-corporate-housing',
  'gurugram/dlf-phase-4',
  'gurugram/golf-course-road',
  'gurugram/sushant-lok',
  'gurugram/japanese-expat-housing',
  'gurugram/korean-expat-housing',
  'earn-revenue-from-your-house-floor-building',
  'partner-with-sandane-homes-property-monetization-guide',
  'homestay-club-with-sandane-homes',
  'earn-with-your-floor-building-master-lease',
  'earn-with-your-property-sandane-homes',
  'residences'
];

// Photos of a page, for Google Images (only Catarina has stable public photo URLs so far).
const sitemapImages = (slug) => (slug === CATARINA_SLUG
  ? [...CATARINA_SHOOT, ...CATARINA_PHOTOS].map((p) => `    <image:image>\n      <image:loc>${BASE_URL}${p.src}</image:loc>\n    </image:image>\n`).join('')
  : '');

const catarinaPagesXml = (currentDate) => catarinaPages.map((page) =>
  `  <url>\n    <loc>${BASE_URL}${page.path}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n`
  + page.photos.map((k) => `    <image:image>\n      <image:loc>${BASE_URL}${catarinaPhoto(k).src}</image:loc>\n    </image:image>\n`).join('')
  + `  </url>\n`).join('')
  + [LONG_WEEKENDS_PATH, COST_SPLITTER_PATH].map((route) =>
    `  <url>\n    <loc>${BASE_URL}${route}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`).join('');

function buildSitemapXml() {
  const currentDate = new Date().toISOString().split('T')[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

  // 1. Homepage & Flagship Portals (Priority 1.0)
  xml += `  <url>\n    <loc>${BASE_URL}/</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n`;
  xml += `  <url>\n    <loc>${BASE_URL}/residences</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n`;
  xml += `  <url>\n    <loc>${BASE_URL}${GURUGRAM_HUB_PATH}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n`;
  xml += `  <url>\n    <loc>${BASE_URL}/gurugram-corporate-housing</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.95</priority>\n  </url>\n`;

  // 2. Gurugram Portfolio Property Landing Pages (High Priority 0.95 - 0.9)
  landingPages.forEach((page) => {
    const isGurgaon = /gurgaon|gurugram/.test(page.slug);
    if (isGurgaon) {
      xml += `  <url>\n    <loc>${BASE_URL}/${page.slug}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.95</priority>\n${sitemapImages(page.slug)}  </url>\n`;
    }
  });

  // 2a. Catarina keyword pages (parties, staycations, events & shoots)
  xml += catarinaPagesXml(currentDate);

  // 2b. Residences pages for common searches
  indexedResidenceSearchPages.forEach((page) => {
    xml += `  <url>\n    <loc>${BASE_URL}/${page.slug}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.95</priority>\n  </url>\n`;
  });

  // 3. Gurugram Neighbourhood Hubs & Partner Pages (Priority 0.9)
  const gurugramHubs = [
    '/gurugram/dlf-phase-4',
    '/gurugram/golf-course-road',
    '/gurugram/sushant-lok',
    '/gurugram/japanese-expat-housing',
    '/gurugram/korean-expat-housing',
    '/partner/gurugram-home-owners',
    '/partner-with-us/gurugram-home-owners',
    '/partner/gurugram-building-owners',
    '/partner-with-us/gurugram-building-owners',
    '/partner/building-owners',
    '/partner-with-us/building-owners',
    '/partner/greater-noida-building-owners',
    '/partner-with-us/greater-noida-building-owners',
    '/residences/relocation',
    ...HR_TOOL_PAGES.map((p) => p.path)
  ];
  gurugramHubs.forEach((route) => {
    xml += `  <url>\n    <loc>${BASE_URL}${route}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;
  });

  // 5. Remaining Landing Pages (Greater Noida & Noida Serviced Residences)
  landingPages.forEach((page) => {
    const isGurgaon = /gurgaon|gurugram/.test(page.slug);
    if (!isGurgaon) {
      const isHighPriority = highPrioritySlugs.includes(page.slug);
      const priority = isHighPriority ? '0.85' : '0.8';
      xml += `  <url>\n    <loc>${BASE_URL}/${page.slug}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
    }
  });

  // 7. General Main Pages
  const otherMainPages = [
    '/partner-with-us', '/partner', '/partner/apply', '/partner-form',
    '/korean-expat-housing-delhi-ncr',
    '/japanese-expat-housing-delhi-ncr',
    '/chinese-expat-housing-greater-noida',
    '/serviced-apartments-greater-noida',
    '/blog', '/faqs',
    ...koreanStayRoutes.map((r) => r.path)
  ];
  otherMainPages.forEach((route) => {
    xml += `  <url>\n    <loc>${BASE_URL}${route}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
  });

  // 7b. Hotels: hub and the six hotel pages, with their photos for Google Images
  [{ path: HOTELS_HUB_PATH, photos: GREATER_NOIDA_HOTELS.map((h) => h.photos[0]) }, ...HOTELS].forEach((h) => {
    xml += `  <url>\n    <loc>${BASE_URL}${h.path}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n`
      + h.photos.map((p) => `    <image:image>\n      <image:loc>${BASE_URL}${p.src}</image:loc>\n    </image:image>\n`).join('')
      + `  </url>\n`;
  });

  // 8. Blog Posts
  blogPosts.forEach((post) => {
    const isCatarina = (post.tags || []).includes('Catarina by Sandane Homes') || (typeof post.content === 'string' && post.content.includes('/catarina'));
    const isHighPriority = highPrioritySlugs.includes(post.slug) || isCatarina || /gurgaon|gurugram|catarina|daikin/.test(post.slug);
    const priority = isHighPriority ? '0.85' : '0.75';
    const rawDate = new Date(post.date);
    const now = new Date();
    const validDate = (rawDate > now || isNaN(rawDate.getTime())) ? now : rawDate;
    const postDate = validDate.toISOString().split('T')[0];
    xml += `  <url>\n    <loc>${BASE_URL}/blog/${post.slug}</loc>\n    <lastmod>${postDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
  });

  xml += `</urlset>\n`;
  return xml;
}

// ── Dedicated Sitemap for Google Search Console: Residences by Sandane Homes ──
function buildResidencesSitemapXml() {
  const currentDate = new Date().toISOString().split('T')[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

  // Core Flagship Portals
  const corePages = [
    { url: '/residences', priority: '1.0', freq: 'daily' },
    { url: GURUGRAM_HUB_PATH, priority: '1.0', freq: 'daily' },
    { url: '/gurugram-corporate-housing', priority: '0.95', freq: 'daily' },
    { url: '/residences/relocation', priority: '0.9', freq: 'weekly' },
    ...HR_TOOL_PAGES.map((p) => ({ url: p.path, priority: '0.9', freq: 'weekly' })),
    { url: '/gurugram/dlf-phase-4', priority: '0.9', freq: 'weekly' },
    { url: '/gurugram/golf-course-road', priority: '0.9', freq: 'weekly' },
    { url: '/gurugram/sushant-lok', priority: '0.9', freq: 'weekly' },
    { url: '/gurugram/japanese-expat-housing', priority: '0.9', freq: 'weekly' },
    { url: '/gurugram/korean-expat-housing', priority: '0.9', freq: 'weekly' },
    { url: '/partner/gurugram-home-owners', priority: '0.9', freq: 'weekly' },
    { url: '/partner-with-us/gurugram-home-owners', priority: '0.9', freq: 'weekly' },
    { url: '/partner/gurugram-building-owners', priority: '0.9', freq: 'weekly' },
    { url: '/partner-with-us/gurugram-building-owners', priority: '0.9', freq: 'weekly' },
    { url: '/partner/building-owners', priority: '0.95', freq: 'weekly' },
    { url: '/partner-with-us/building-owners', priority: '0.95', freq: 'weekly' },
    { url: '/partner/greater-noida-building-owners', priority: '0.9', freq: 'weekly' },
    { url: '/partner-with-us/greater-noida-building-owners', priority: '0.9', freq: 'weekly' }
  ];

  corePages.forEach((p) => {
    xml += `  <url>\n    <loc>${BASE_URL}${p.url}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>${p.freq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>\n`;
  });

  // All Gurugram Serviced Apartment Landing Pages
  landingPages.forEach((page) => {
    const isGurgaon = /gurgaon|gurugram/.test(page.slug);
    if (isGurgaon) {
      xml += `  <url>\n    <loc>${BASE_URL}/${page.slug}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.95</priority>\n${sitemapImages(page.slug)}  </url>\n`;
    }
  });

  // Catarina keyword pages
  xml += catarinaPagesXml(currentDate);

  // Residences pages for common searches
  indexedResidenceSearchPages.forEach((page) => {
    xml += `  <url>\n    <loc>${BASE_URL}/${page.slug}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.95</priority>\n  </url>\n`;
  });

  // Premier Gated Golf Residences & Expat Communities
  const otherResidencesPages = [
    '/serviced-apartments-ansal-golf-links',
    '/serviced-apartments-jaypee-greens',
    '/serviced-apartments-godrej-golf-link',
    '/japanese-expat-housing-delhi-ncr',
    '/korean-expat-housing-delhi-ncr'
  ];
  otherResidencesPages.forEach((route) => {
    xml += `  <url>\n    <loc>${BASE_URL}${route}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
  });

  // Gurugram & Expat Corporate Housing Blogs
  blogPosts.forEach((post) => {
    const isGurgaonOrCorporate = /gurgaon|gurugram|catarina|daikin|expat|corporate-housing|serviced-apartment|cyber-city/.test(post.slug);
    if (isGurgaonOrCorporate) {
      const rawDate = new Date(post.date);
      const now = new Date();
      const validDate = (rawDate > now || isNaN(rawDate.getTime())) ? now : rawDate;
      const postDate = validDate.toISOString().split('T')[0];
      xml += `  <url>\n    <loc>${BASE_URL}/blog/${post.slug}</loc>\n    <lastmod>${postDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
    }
  });

  xml += `</urlset>\n`;
  return xml;
}

// Generate Main Sitemap
const finalSitemapXml = dropUnlistedUrls(buildSitemapXml());
fs.writeFileSync(path.join(distPath, 'sitemap.xml'), finalSitemapXml, 'utf8');

const publicSitemapPath = path.join(__dirname, 'public', 'sitemap.xml');
if (fs.existsSync(path.dirname(publicSitemapPath))) {
  fs.writeFileSync(publicSitemapPath, finalSitemapXml, 'utf8');
}

// Generate Dedicated Residences Sitemap
const finalResidencesSitemapXml = dropUnlistedUrls(buildResidencesSitemapXml());
fs.writeFileSync(path.join(distPath, 'sitemap-residences.xml'), finalResidencesSitemapXml, 'utf8');

const publicResidencesSitemapPath = path.join(__dirname, 'public', 'sitemap-residences.xml');
if (fs.existsSync(path.dirname(publicResidencesSitemapPath))) {
  fs.writeFileSync(publicResidencesSitemapPath, finalResidencesSitemapXml, 'utf8');
}

// ── Dedicated sitemap for Catarina by Sandane Homes (the villa, its booking pages and guides) ──
// Written to dist only (regenerated with today's date on every deploy) and listed in robots.txt.
function buildCatarinaSitemapXml() {
  const today = new Date().toISOString().split('T')[0];
  const img = (src) => `    <image:image>\n      <image:loc>${BASE_URL}${src}</image:loc>\n    </image:image>\n`;
  const url = (loc, priority, freq, images = []) =>
    `  <url>\n    <loc>${BASE_URL}${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n${images.map(img).join('')}  </url>\n`;
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;
  // The villa page: day, night and monthly bookings, every photo.
  xml += url(CATARINA_PATH, '1.0', 'daily', [...CATARINA_SHOOT, ...CATARINA_PHOTOS].map((p) => p.src));
  // Booking pages: parties, staycations (per night), events and shoots.
  catarinaPages.forEach((page) => { xml += url(page.path, '0.95', 'weekly', page.photos.map((k) => catarinaPhoto(k).src)); });
  // Free party invite maker for Catarina hosts.
  xml += url(INVITE_MAKER_PATH, '0.7', 'monthly', [catarinaPhoto('rooftop-lawn').src]);
  // Planning tools: long weekends 2027 (seasonal, high demand in Dec–Jan) and the cost splitter.
  xml += url(LONG_WEEKENDS_PATH, '0.9', 'weekly', [catarinaPhoto('rooftop-lawn').src]);
  xml += url(COST_SPLITTER_PATH, '0.7', 'monthly', [catarinaPhoto('bar-lounge').src]);
  // Guides about booking Catarina (English, Japanese, Korean).
  const guideSlugs = new Set([...CATARINA_GUIDES.map(([slug]) => slug), ...catarinaPages.flatMap((p) => (p.guides || []).map(([slug]) => slug))]);
  blogPosts.filter((post) => (guideSlugs.has(post.slug) || (post.tags || []).includes('Catarina by Sandane Homes') || (typeof post.content === 'string' && post.content.includes('/catarina'))) && !post.noindex).forEach((post) => {
    xml += url(`/blog/${post.slug}`, '0.85', 'weekly', post.coverImage && !post.coverImage.startsWith('http') ? [post.coverImage] : []);
  });
  return xml + `</urlset>\n`;
}
const catarinaSitemapXml = buildCatarinaSitemapXml();
fs.writeFileSync(path.join(distPath, 'sitemap-catarina.xml'), catarinaSitemapXml, 'utf8');

console.log(`Generated high-priority sitemap.xml, sitemap-residences.xml and sitemap-catarina.xml!`);
console.log('Post-build SEO generation complete!');
