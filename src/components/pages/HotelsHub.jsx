import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../SEO';
import Header from '../Header';
import Footer from '../Footer';
import { HotelCards, HotelFaqList, HotelDetailsStyles } from '../HotelDetails';
import {
  GREATER_NOIDA_HOTELS, HOTELS_HUB, hotelBySlug, HOTELS_HUB_PATH, HOTEL_LOCATION_LINE, HOTEL_PHONE, HOTEL_WHATSAPP, SITE,
  hotelsHubSchemas, hotelOgImage,
} from '../../data/hotels';
import { CATARINA_PATH } from '../../data/catarina';

// /hotels-greater-noida: one page that compares the five Greater Noida hotels and links to
// each, so "hotels in Greater Noida" searches have a single, strong page to land on.
const HotelsHub = () => (
  <div className="hd">
    <SEO
      title={HOTELS_HUB.metaTitle}
      description={HOTELS_HUB.metaDescription}
      canonical={`${SITE}${HOTELS_HUB_PATH}`}
      ogImage={hotelOgImage(GREATER_NOIDA_HOTELS[0])}
      schema={hotelsHubSchemas()}
    />
    <HotelDetailsStyles />
    <Header />

    <div className="hd-about" style={{ paddingTop: 'clamp(70px, 11vw, 140px)' }}>
      <div className="hd-wrap">
        <p className="hd-eyebrow">Ansal Golf Links-1 · Greater Noida</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontSize: 'clamp(36px, 5vw, 58px)', lineHeight: 1.15, margin: '0 0 22px', color: '#111' }}>
          Hotels in Greater Noida by Sandane Homes
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.8, color: '#444', maxWidth: 820 }}>
          Five boutique hotels, all {HOTEL_LOCATION_LINE}. Every stay includes breakfast, free parking,
          Wi-Fi, daily housekeeping and 24/7 room service. Pick the one that suits your trip below, or{' '}
          <a href={HOTEL_WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ color: '#8B7355' }}>WhatsApp {HOTEL_PHONE}</a>{' '}
          and we will suggest one.
        </p>
      </div>
    </div>

    <div className="hd-wrap" style={{ paddingBottom: 70 }}>
      <HotelCards />
    </div>

    <div className="hd-more">
      <div className="hd-wrap">
        <h2>Which Hotel Is Right for You?</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15, background: '#fff', minWidth: 560 }}>
            <thead>
              <tr>
                {['Hotel', 'Rooms', 'Good for'].map((h) => (
                  <th key={h} style={{ textAlign: 'left', padding: '14px 16px', borderBottom: '2px solid #C5A572', fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GREATER_NOIDA_HOTELS.map((h) => (
                <tr key={h.slug}>
                  <td style={{ padding: '14px 16px', borderBottom: '1px solid #ece6dc', verticalAlign: 'top' }}>
                    <Link to={h.path} style={{ color: '#111', fontWeight: 600 }}>{h.name}</Link>
                  </td>
                  <td style={{ padding: '14px 16px', borderBottom: '1px solid #ece6dc', color: '#444', verticalAlign: 'top' }}>{h.rooms.join(', ')}</td>
                  <td style={{ padding: '14px 16px', borderBottom: '1px solid #ece6dc', color: '#444', verticalAlign: 'top' }}>{h.goodFor.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div className="hd-faq">
      <div className="hd-wrap">
        <h2>Questions About Our Greater Noida Hotels</h2>
        <HotelFaqList faqs={HOTELS_HUB.faqs} />
        <p className="hd-links">
          Heading to the hills? Stay at <Link to={hotelBySlug('pine-tales').path}>Pine Tales by Sandane Homes</Link>.
          Staying a month or more? See <Link to="/residences">Residences by Sandane Homes</Link> for entire furnished
          homes. In Gurugram for a party or staycation? Book our <Link to={CATARINA_PATH}>Catarina villa</Link>.
        </p>
      </div>
    </div>

    <Footer />
  </div>
);

export default HotelsHub;
