import ScrollToTop from './components/ScrollToTop';
import './MobileStyles.css';
import { Routes, Route } from 'react-router-dom';
import { lazyPage } from './lazyPage';
import { catarinaPages } from './data/catarinaPages';
import { BlogListPage, BlogPostPage } from './blogPages';
import { koreanStayRoutes } from './data/koreanStays';
import { residenceSearchPages } from './data/residenceSearchPages';
import WhatsAppButton from './components/WhatsAppButton';
import OwnerClickTracker from './components/OwnerClickTracker';
import { Analytics } from '@vercel/analytics/react';

// Every page loads in its own chunk (see src/lazyPage.jsx).
const Home = lazyPage(() => import('./components/pages/Home'));
const Residences = lazyPage(() => import('./components/pages/Residences'));
const SandaneHomes = lazyPage(() => import('./components/pages/SandaneHomes'));
const Amara = lazyPage(() => import('./components/pages/Amara'));
const Amaaltash = lazyPage(() => import('./components/pages/Amaaltash'));
const Catarina = lazyPage(() => import('./components/pages/Catarina'));
const CatarinaTopicPage = lazyPage(() => import('./components/pages/CatarinaTopicPage'));
const CatarinaInviteMaker = lazyPage(() => import('./components/pages/CatarinaInviteMaker'));
const CatarinaInvite = lazyPage(() => import('./components/pages/CatarinaInvite'));
const CatarinaLongWeekends = lazyPage(() => import('./components/pages/CatarinaLongWeekends'));
const CatarinaCostSplitter = lazyPage(() => import('./components/pages/CatarinaCostSplitter'));
const PineTales = lazyPage(() => import('./components/pages/PineTales'));
const Glam = lazyPage(() => import('./components/pages/Glam'));
const CocoHouse = lazyPage(() => import('./components/pages/CocoHouse'));
const HotelsHub = lazyPage(() => import('./components/pages/HotelsHub'));
const FaqPage = lazyPage(() => import('./components/pages/FaqPage'));
const ServicedApartmentsGreaterNoida = lazyPage(() => import('./components/pages/ServicedApartmentsGreaterNoida'));
const KoreanExpatHousing = lazyPage(() => import('./components/pages/KoreanExpatHousing'));
const JapaneseExpatHousing = lazyPage(() => import('./components/pages/JapaneseExpatHousing'));
const ChineseExpatHousing = lazyPage(() => import('./components/pages/ChineseExpatHousing'));
const NotFound = lazyPage(() => import('./components/pages/NotFound'));
const LandingPage = lazyPage(() => import('./components/pages/LandingPage'));
const Relocation = lazyPage(() => import('./components/pages/Relocation'));
const CorporateHousingQuote = lazyPage(() => import('./components/pages/CorporateHousingQuote'));
const AccommodationPolicyTemplate = lazyPage(() => import('./components/pages/AccommodationPolicyTemplate'));
const HotelVsServicedCalculator = lazyPage(() => import('./components/pages/HotelVsServicedCalculator'));
const PartnershipPage = lazyPage(() => import('./components/pages/PartnershipPage'));
const PartnerApplicationPage = lazyPage(() => import('./components/pages/PartnerApplicationPage'));
const GurugramHomeOwnersPartner = lazyPage(() => import('./components/pages/GurugramHomeOwnersPartner'));
const GurugramBuildingOwnersPartner = lazyPage(() => import('./components/pages/GurugramBuildingOwnersPartner'));
const BuildingOwnersPartner = lazyPage(() => import('./components/pages/BuildingOwnersPartner'));
const GreaterNoidaBuildingOwnersPartner = lazyPage(() => import('./components/pages/GreaterNoidaBuildingOwnersPartner'));
const GurgaonCorporateHousing = lazyPage(() => import('./components/pages/GurgaonCorporateHousing'));
const GurugramDLFPhase4 = lazyPage(() => import('./components/pages/GurugramDLFPhase4'));
const GurugramGolfCourseRoad = lazyPage(() => import('./components/pages/GurugramGolfCourseRoad'));
const GurugramSushantLok = lazyPage(() => import('./components/pages/GurugramSushantLok'));
const GurugramJapaneseExpatHousing = lazyPage(() => import('./components/pages/GurugramJapaneseExpatHousing'));
const GurugramKoreanExpatHousing = lazyPage(() => import('./components/pages/GurugramKoreanExpatHousing'));
const GurugramResidences = lazyPage(() => import('./components/pages/GurugramResidences'));
const KoreanStayPage = lazyPage(() => import('./components/pages/KoreanStayPage'));
const ResidenceSearchPage = lazyPage(() => import('./components/pages/ResidenceSearchPage'));


// The router is supplied by the caller: BrowserRouter in main.jsx, StaticRouter in
// entry-server.jsx (build-time prerender). The homepage preloader is mounted in main.jsx.
function App() {
  return (
    <>
      <ScrollToTop />
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/residences" element={<Residences />} />
          <Route path="/residences/relocation" element={<Relocation />} />
          <Route path="/corporate-housing-quote" element={<CorporateHousingQuote />} />
          <Route path="/employee-accommodation-policy-template" element={<AccommodationPolicyTemplate />} />
          <Route path="/hotel-vs-serviced-apartment-cost-calculator" element={<HotelVsServicedCalculator />} />
          <Route path="/residences/gurgaon" element={<GurugramResidences />} />
          <Route path="/partner-with-us" element={<PartnershipPage />} />
          <Route path="/partner" element={<PartnershipPage />} />
          <Route path="/partner/apply" element={<PartnerApplicationPage />} />
          <Route path="/partner-form" element={<PartnerApplicationPage />} />
          <Route path="/property-partner" element={<PartnerApplicationPage />} />
          <Route path="/partner/gurugram-home-owners" element={<GurugramHomeOwnersPartner />} />
          <Route path="/partner-with-us/gurugram-home-owners" element={<GurugramHomeOwnersPartner />} />
          <Route path="/partner/gurugram-building-owners" element={<GurugramBuildingOwnersPartner />} />
          <Route path="/partner-with-us/gurugram-building-owners" element={<GurugramBuildingOwnersPartner />} />
          <Route path="/partner/building-owners" element={<BuildingOwnersPartner />} />
          <Route path="/partner-with-us/building-owners" element={<BuildingOwnersPartner />} />
          <Route path="/partner/greater-noida-building-owners" element={<GreaterNoidaBuildingOwnersPartner />} />
          <Route path="/partner-with-us/greater-noida-building-owners" element={<GreaterNoidaBuildingOwnersPartner />} />
          <Route path="/sandane-homes" element={<SandaneHomes />} />
          <Route path="/amara" element={<Amara />} />
          <Route path="/amaaltash" element={<Amaaltash />} />
          <Route path="/pine-tales" element={<PineTales />} />
          <Route path="/glam" element={<Glam />} />
          <Route path="/coco-house" element={<CocoHouse />} />
          <Route path="/hotels-greater-noida" element={<HotelsHub />} />
          <Route path="/faqs" element={<FaqPage />} />
          <Route path="/serviced-apartments-greater-noida" element={<ServicedApartmentsGreaterNoida />} />
          <Route path="/korean-expat-housing-delhi-ncr" element={<KoreanExpatHousing />} />
          <Route path="/japanese-expat-housing-delhi-ncr" element={<JapaneseExpatHousing />} />
          <Route path="/chinese-expat-housing-greater-noida" element={<ChineseExpatHousing />} />
          <Route path="/blog" element={<BlogListPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/zh/:slug" element={<BlogPostPage />} />
          <Route path="/cn/:slug" element={<BlogPostPage />} />
          
          {/* SEO Landing Pages (Pages 3-15) */}
          <Route path="/serviced-apartments-ansal-golf-links" element={<LandingPage slug="serviced-apartments-ansal-golf-links" />} />
          <Route path="/serviced-apartments-godrej-golf-link" element={<LandingPage slug="serviced-apartments-godrej-golf-link" />} />
          <Route path="/furnished-apartments-greater-noida" element={<LandingPage slug="furnished-apartments-greater-noida" />} />
          <Route path="/corporate-housing-greater-noida" element={<LandingPage slug="corporate-housing-greater-noida" />} />
          <Route path="/long-stay-apartments-greater-noida" element={<LandingPage slug="long-stay-apartments-greater-noida" />} />
          <Route path="/apartments-near-india-expo-centre" element={<LandingPage slug="apartments-near-india-expo-centre" />} />
          <Route path="/japanese-expat-housing-greater-noida" element={<LandingPage slug="japanese-expat-housing-greater-noida" />} />
          <Route path="/expat-housing-delhi-ncr" element={<LandingPage slug="expat-housing-delhi-ncr" />} />
          <Route path="/corporate-accommodation-noida" element={<LandingPage slug="corporate-accommodation-noida" />} />
          <Route path="/relocation-housing-noida" element={<LandingPage slug="relocation-housing-noida" />} />
          <Route path="/accommodation-visiting-engineers-noida" element={<LandingPage slug="accommodation-visiting-engineers-noida" />} />
          <Route path="/luxury-villa-rental-greater-noida" element={<LandingPage slug="luxury-villa-rental-greater-noida" />} />
          <Route path="/serviced-apartments-jaypee-greens" element={<LandingPage slug="serviced-apartments-jaypee-greens" />} />

          {/* Gurugram Verified Portfolio Property Pages */}
          <Route path="/dlf-park-place-sector-54-gurgaon" element={<LandingPage slug="dlf-park-place-sector-54-gurgaon" />} />
          <Route path="/elevate-hines-sector-58-gurgaon" element={<LandingPage slug="elevate-hines-sector-58-gurgaon" />} />
          <Route path="/the-grand-arch-sector-58-gurgaon" element={<LandingPage slug="the-grand-arch-sector-58-gurgaon" />} />
          <Route path="/emaar-digi-homes-sector-62-gurgaon" element={<LandingPage slug="emaar-digi-homes-sector-62-gurgaon" />} />
          <Route path="/m3m-heights-sector-65-gurgaon" element={<LandingPage slug="m3m-heights-sector-65-gurgaon" />} />
          <Route path="/m3m-golfestate-sector-65-gurgaon" element={<LandingPage slug="m3m-golfestate-sector-65-gurgaon" />} />
          <Route path="/green-meadows-sector-27-gurgaon" element={<LandingPage slug="green-meadows-sector-27-gurgaon" />} />
          <Route path="/sushant-lok-block-a-sector-27-gurgaon" element={<LandingPage slug="sushant-lok-block-a-sector-27-gurgaon" />} />
          <Route path="/catarina-villa-sushant-lok-3-gurgaon" element={<Catarina />} />
          <Route path="/catarina/party-invite-maker" element={<CatarinaInviteMaker />} />
          <Route path="/catarina/invite" element={<CatarinaInvite />} />
          <Route path="/catarina/long-weekends-2027" element={<CatarinaLongWeekends />} />
          <Route path="/catarina/party-cost-splitter" element={<CatarinaCostSplitter />} />
          {catarinaPages.map((p) => (
            <Route key={p.slug} path={p.path} element={<CatarinaTopicPage slug={p.slug} />} />
          ))}
          <Route path="/dlf-phase-4-sector-27-gurgaon" element={<LandingPage slug="dlf-phase-4-sector-27-gurgaon" />} />
          <Route path="/green-avenue-sector-27-gurgaon" element={<LandingPage slug="green-avenue-sector-27-gurgaon" />} />

          {/* Gurugram Neighbourhood Hub Pages */}
          <Route path="/gurugram-corporate-housing" element={<GurgaonCorporateHousing />} />
          <Route path="/gurugram/dlf-phase-4" element={<GurugramDLFPhase4 />} />
          <Route path="/gurugram/golf-course-road" element={<GurugramGolfCourseRoad />} />
          <Route path="/gurugram/sushant-lok" element={<GurugramSushantLok />} />
          <Route path="/gurugram/japanese-expat-housing" element={<GurugramJapaneseExpatHousing />} />
          <Route path="/gurugram/korean-expat-housing" element={<GurugramKoreanExpatHousing />} />

          {/* The old per-company pages now 301 to the area pages (vercel.json). */}

          {/* Korean stays in Greater Noida: guest house, apartments (EN / KO) */}
          {koreanStayRoutes.map((r) => (
            <Route key={r.path} path={r.path} element={<KoreanStayPage slug={r.slug} lang={r.lang} />} />
          ))}

          {/* Residences pages for common searches (long stay, furnished house for rent, guest house, …) */}
          {residenceSearchPages.map((p) => (
            <Route key={p.slug} path={`/${p.slug}`} element={<ResidenceSearchPage slug={p.slug} />} />
          ))}
          {/* Any address without a page: "not found", kept out of Google */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <WhatsAppButton />
        <OwnerClickTracker />
      </div>
      <Analytics />
    </>
  );
}

export default App;
