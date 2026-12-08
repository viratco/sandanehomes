// Gurgaon pages for Residences by Sandane Homes, grouped by what people search for.
// Single source for the "Find a Home in Gurgaon" links (AreaResidenceLinks) on the hub,
// the home pages, the area guides and the Gurgaon keyword pages.
// Keep the lines factual: our Gurgaon homes are the four in gurugramResidences.js;
// travel times come only from that file.

export const GURUGRAM_LINK_GROUPS = [
  {
    title: 'Our homes in Gurgaon',
    links: [
      ['/elevate-hines-sector-58-gurgaon', 'Conscient Hines Elevate', 'Sector 58 · 3 BHK in a gated high-rise on Golf Course Extension Road'],
      ['/green-meadows-sector-27-gurgaon', 'Green Meadows', 'Sector 27 · private 4 BHK floor near HUDA City Centre metro'],
      ['/sushant-lok-block-a-sector-27-gurgaon', 'Sushant Lok Block A', 'Sector 27 · private 4 BHK floor in Sushant Lok 1'],
      ['/catarina-villa-sushant-lok-3-gurgaon', 'Catarina villa', 'Sushant Lok 3 · 5 BHK villa with garden, lift and terrace'],
    ],
  },
  {
    title: 'By what you need',
    links: [
      ['/long-stay-serviced-apartments-gurgaon', 'Long stay serviced apartments', 'From one month to multi-year postings'],
      ['/fully-furnished-house-for-rent-gurgaon', 'Fully furnished house for rent', 'A 5 BHK villa or a private 4 BHK floor'],
      ['/3-bhk-4-bhk-fully-furnished-flat-for-rent-gurgaon', '3 BHK & 4 BHK furnished flats', 'Entire homes, rented by the month'],
      ['/furnished-independent-floor-for-rent-gurgaon', 'Furnished independent floors', 'Two private 4 BHK floors in Sector 27'],
      ['/family-serviced-apartments-gurgaon', 'Serviced apartments for families', 'A bedroom for each child, a full kitchen'],
      ['/corporate-guest-house-gurgaon', 'Corporate guest house', 'Entire homes for visiting company teams'],
      ['/company-lease-apartments-delhi-ncr', 'Company lease apartments', 'One lease, one monthly GST invoice'],
      ['/catarina/villa-booking-gurugram', 'Book a villa in Gurugram', 'Catarina: for a day, a night or a month'],
    ],
  },
  {
    title: 'Near where you work',
    links: [
      ['/serviced-apartments-dlf-cyber-city-gurgaon', 'Near DLF Cyber City', 'Our Sector 27 homes are about 10–12 minutes by car'],
      ['/serviced-apartments-golf-course-road-gurgaon', 'Golf Course Extension Road', 'Our Sector 58 home at Elevate'],
      ['/serviced-homes-cyber-city-golf-course-road-gurgaon', 'Cyber City & Golf Course Road', 'Which home suits which office area'],
      ['/serviced-homes-near-imt-manesar', 'IMT Manesar', 'For plant and factory staff'],
      ['/gurugram/sushant-lok', 'Sushant Lok 1', 'Area guide for our Sector 27 homes'],
      ['/gurugram/golf-course-road', 'Golf Course Road', 'Area guide'],
      ['/gurugram/dlf-phase-4', 'DLF Phase 4', 'Area guide, next to Sector 27'],
    ],
  },
  {
    title: 'For companies & expats',
    links: [
      ['/gurugram-corporate-housing', 'Corporate & expat housing', 'For companies housing staff in Gurgaon'],
      ['/gurugram/japanese-expat-housing', 'Japanese expat housing', 'Japanese-speaking support'],
      ['/gurugram/korean-expat-housing', 'Korean expat housing', 'Reach us on KakaoTalk or WhatsApp'],
      ['/expat-employee-housing-guide-gurgaon', 'HR guide: housing expat employees', 'Step by step for HR and admin teams'],
      ['/temporary-housing-relocating-employees-gurgaon', 'Temporary housing for relocation', 'A furnished home for the first months'],
      ['/employee-accommodation-gurgaon', 'Employee accommodation', 'Homes for staff, trainees and visiting teams'],
      ['/how-it-works-for-hr', 'How it works for HR teams', 'From enquiry to move-in'],
      ['/corporate-housing-quote', 'Request a corporate quote', 'Homes that fit, and a quote for your company'],
      ['/employee-accommodation-policy-template', 'Accommodation policy template', 'Free to copy for HR teams'],
      ['/hotel-vs-serviced-apartment-cost-calculator', 'Hotel vs serviced home calculator', 'Compare costs for your own figures'],
      ['/about-residences-by-sandane-homes', 'Quick facts', 'Locations, stays and what is included'],
    ],
  },
];

export const GURUGRAM_LINKS = GURUGRAM_LINK_GROUPS.flatMap((g) => g.links);
