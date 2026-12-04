import React from 'react';
import { Link } from 'react-router-dom';
import {
  GREATER_NOIDA_HOTELS, HOTELS_HUB_PATH, HOTEL_PHONE, HOTEL_WHATSAPP, HOTEL_AREA,
  hotelBySlug, hotelServices, hotelFaqs, hotelPhone,
} from '../data/hotels';
import { CATARINA_PATH } from '../data/catarina';

// Text sections shared by the hotel pages: about and location, quick facts, FAQs,
// guides and links to the other hotels. Everything renders into the prerendered HTML,
// FAQ answers included, so search engines and AI answers can read it.

const css = `
.hd { font-family: 'Montserrat', sans-serif; color: #222; }
.hd-wrap { max-width: 1100px; margin: 0 auto; padding: 0 40px; }
.hd-about { padding: 90px 0 40px; }
.hd-eyebrow { color: #C5A572; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; font-weight: 600; font-family: 'Playfair Display', serif; margin: 0 0 14px; }
.hd h2 { font-family: 'Playfair Display', serif; font-weight: 400; font-size: clamp(30px, 3.6vw, 42px); line-height: 1.2; color: #111; margin: 0 0 24px; }
.hd-about-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 56px; align-items: start; }
.hd-about p { font-size: 16px; line-height: 1.8; color: #444; margin: 0 0 18px; }
.hd-facts { border: 1px solid #ece6dc; background: #faf8f4; padding: 28px 30px; }
.hd-facts h3 { font-family: 'Playfair Display', serif; font-weight: 400; font-size: 22px; margin: 0 0 16px; color: #111; }
.hd-facts dl { margin: 0; }
.hd-facts dt { font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #8B7355; font-weight: 600; margin-top: 14px; }
.hd-facts dt:first-child { margin-top: 0; }
.hd-facts dd { margin: 4px 0 0; font-size: 15px; line-height: 1.6; color: #333; }
.hd-facts a { color: #8B7355; }
.hd-faq { padding: 60px 0; }
.hd-faq details { border-bottom: 1px solid #e6e0d6; padding: 18px 0; }
.hd-faq summary { cursor: pointer; font-size: 17px; font-weight: 600; color: #111; list-style: none; display: flex; justify-content: space-between; gap: 20px; }
.hd-faq summary::-webkit-details-marker { display: none; }
.hd-faq summary::after { content: '+'; color: #C5A572; font-size: 22px; line-height: 1; }
.hd-faq details[open] summary::after { content: '–'; }
.hd-faq details p { margin: 12px 0 0; font-size: 15px; line-height: 1.75; color: #555; }
.hd-guides { padding: 20px 0 60px; }
.hd-guides ul { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 12px 40px; }
.hd-guides a { color: #111; text-decoration: none; border-bottom: 1px solid #C5A572; line-height: 1.6; font-size: 15px; }
.hd-more { background: #faf8f4; padding: 80px 0; }
.hd-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 20px; margin-top: 10px; }
.hd-card { display: block; background: #fff; border: 1px solid #ece6dc; text-decoration: none; color: inherit; transition: border-color .2s; }
.hd-card:hover { border-color: #C5A572; }
.hd-card img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; }
.hd-card div { padding: 16px 18px 20px; }
.hd-card strong { display: block; font-family: 'Playfair Display', serif; font-weight: 400; font-size: 20px; color: #111; margin-bottom: 6px; }
.hd-card span { font-size: 14px; line-height: 1.55; color: #555; }
.hd-links { margin-top: 28px; font-size: 15px; line-height: 1.8; color: #444; }
.hd-links a { color: #8B7355; }
@media (max-width: 900px) {
  .hd-about-grid { grid-template-columns: 1fr; gap: 32px; }
  .hd-guides ul { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .hd-wrap { padding: 0 16px; }
  .hd-about { padding: 60px 0 24px; }
  .hd-more { padding: 56px 0; }
}
`;

export const HotelCards = ({ exclude }) => (
  <div className="hd-cards">
    {GREATER_NOIDA_HOTELS.filter((h) => h.slug !== exclude).map((h) => (
      <Link key={h.slug} to={h.path} className="hd-card">
        <img src={h.photos[0].src} alt={h.photos[0].caption} loading="lazy" width="400" height="300" />
        <div>
          <strong>{h.shortName}</strong>
          <span>{h.cardLine}</span>
        </div>
      </Link>
    ))}
  </div>
);

export const HotelFaqList = ({ faqs }) => (
  <div>
    {faqs.map((f) => (
      <details key={f.question}>
        <summary>{f.question}</summary>
        <p>{f.answer}</p>
      </details>
    ))}
  </div>
);

export const HotelDetailsStyles = () => <style>{css}</style>;

const HotelDetails = ({ slug }) => {
  const hotel = hotelBySlug(slug);
  if (!hotel) return null;

  return (
    <section className="hd">
      <HotelDetailsStyles />

      <div className="hd-about">
        <div className="hd-wrap hd-about-grid">
          <div>
            <p className="hd-eyebrow">{hotel.elsewhere ? 'Boutique stay in the hills' : `Hotel in ${HOTEL_AREA}, Greater Noida`}</p>
            <h2>About {hotel.name}</h2>
            {hotel.intro.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </div>
          <aside className="hd-facts">
            <h3>{hotel.shortName} at a glance</h3>
            <dl>
              <dt>Location</dt>
              <dd>
                {hotel.elsewhere
                  ? 'In the hills, with views of snow-capped peaks. WhatsApp us for the exact location and directions.'
                  : `${HOTEL_AREA} township, Greater Noida, Uttar Pradesh. Near Pari Chowk, Knowledge Park and India Expo Mart.`}
              </dd>
              <dt>Rooms</dt>
              <dd>{hotel.rooms.join(' · ')}</dd>
              <dt>Included</dt>
              <dd>{hotelServices(hotel).join(' · ')}</dd>
              <dt>Good for</dt>
              <dd>{hotel.goodFor.join(' · ')}</dd>
              <dt>Book</dt>
              <dd>
                {hotel.phone ? (
                  <>
                    Online with Book Now, or call{' '}
                    <a href={`tel:${hotel.phone.replace(/\s/g, '')}`}>{hotel.phone}</a>. WhatsApp{' '}
                    <a href={HOTEL_WHATSAPP} target="_blank" rel="noopener noreferrer">{HOTEL_PHONE}</a>.
                  </>
                ) : (
                  <>
                    Online with Book Now, or call or <a href={HOTEL_WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a>{' '}
                    <a href={`tel:${HOTEL_PHONE.replace(/\s/g, '')}`}>{HOTEL_PHONE}</a>.
                  </>
                )}
              </dd>
            </dl>
          </aside>
        </div>
      </div>

      <div className="hd-faq">
        <div className="hd-wrap">
          <p className="hd-eyebrow">Good to know</p>
          <h2>{hotel.shortName}: Questions Guests Ask</h2>
          <HotelFaqList faqs={hotelFaqs(hotel)} />
        </div>
      </div>

      {hotel.guides.length > 0 && (
        <div className="hd-guides">
          <div className="hd-wrap">
            <h2>Guides for Staying at {hotel.shortName}</h2>
            <ul>
              {hotel.guides.map(([s, title]) => (
                <li key={s}><Link to={`/blog/${s}`}>{title}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="hd-more">
        <div className="hd-wrap">
          <p className="hd-eyebrow">{hotel.elsewhere ? 'Also by Sandane Homes' : 'Same township, same team'}</p>
          <h2>{hotel.elsewhere ? 'Our Hotels in Greater Noida' : 'More Sandane Homes Hotels in Greater Noida'}</h2>
          <HotelCards exclude={hotel.slug} />
          <p className="hd-links">
            Compare them on our <Link to={HOTELS_HUB_PATH}>hotels in Greater Noida</Link> page. Staying a month or more?
            See <Link to="/residences">Residences by Sandane Homes</Link> for entire furnished homes. Planning a party or
            staycation in Gurugram? Book our <Link to={CATARINA_PATH}>Catarina villa</Link>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HotelDetails;
