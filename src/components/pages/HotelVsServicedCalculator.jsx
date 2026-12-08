import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import HrPageShell from './HrPageShell';
import { getHrToolPage, HR_CALCULATOR_PATH, HR_QUOTE_PATH, HR_POLICY_PATH } from '../../data/hrToolPages';

// Hotel vs serviced home cost calculator. The visitor enters every figure, including the
// serviced home quote: we don't publish prices, so nothing here is pre-filled with ours.
const FIELDS = {
  hotel: [
    ['people', 'People travelling', '1'],
    ['nights', 'Nights', '1'],
    ['rate', 'Hotel rate per room per night (₹)', ''],
    ['perRoom', 'People per hotel room', '1'],
    ['tax', 'Taxes on the hotel rate (%)', '0'],
    ['allowance', 'Meals & incidentals per person per day in a hotel (₹)', ''],
  ],
  home: [
    ['homes', 'Homes needed', '1'],
    ['quote', 'Serviced home quote per home per month (₹)', ''],
    ['homeFood', 'Groceries & meals per person per day at home (₹)', ''],
  ],
};

const INITIAL = Object.fromEntries([...FIELDS.hotel, ...FIELDS.home].map(([k, , v]) => [k, v]));
const num = (v) => { const n = parseFloat(String(v).replace(/,/g, '')); return Number.isFinite(n) && n > 0 ? n : 0; };
const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export default function HotelVsServicedCalculator() {
  const page = getHrToolPage(HR_CALCULATOR_PATH);
  const [v, setV] = useState(INITIAL);
  const set = (key) => (e) => setV((s) => ({ ...s, [key]: e.target.value }));

  const people = Math.max(1, Math.round(num(v.people)) || 1);
  const nights = num(v.nights);
  const rooms = Math.ceil(people / Math.max(1, Math.round(num(v.perRoom)) || 1));
  const hotelRooms = rooms * num(v.rate) * nights * (1 + num(v.tax) / 100);
  const hotelMeals = people * num(v.allowance) * nights;
  const hotelTotal = hotelRooms + hotelMeals;
  const homes = Math.max(1, Math.round(num(v.homes)) || 1);
  const homeStay = homes * num(v.quote) * (nights / 30);
  const homeMeals = people * num(v.homeFood) * nights;
  const homeTotal = homeStay + homeMeals;
  const hasHotel = num(v.rate) > 0 && nights > 0;
  const hasHome = num(v.quote) > 0 && nights > 0;
  const saving = hotelTotal - homeTotal;

  const field = ([key, label]) => (
    <div className="hrt-field" key={key}>
      <label htmlFor={`c-${key}`}>{label}</label>
      <input id={`c-${key}`} type="number" inputMode="decimal" min="0" value={v[key]} onChange={set(key)} />
    </div>
  );

  return (
    <HrPageShell
      page={page}
      eyebrow="Free tool for HR & travel teams"
      h1="Hotel vs Serviced Apartment Cost Calculator"
      lead="For stays of weeks or months, a hotel bill adds up fast. Enter your hotel rate and a serviced home quote, and see what each would cost your company for the same people and nights."
      waText="Hello, I'd like a serviced home quote to compare with our hotel costs."
      related={[
        { text: 'Request a corporate housing quote', href: HR_QUOTE_PATH },
        { text: 'Employee accommodation policy template', href: HR_POLICY_PATH },
        { text: 'Long stay serviced apartments in Gurgaon', href: '/long-stay-serviced-apartments-gurgaon' },
        { text: 'Corporate guest house in Gurgaon', href: '/corporate-guest-house-gurgaon' },
        { text: 'Company lease apartments', href: '/company-lease-apartments-delhi-ncr' },
      ]}
    >
      <div className="hrt-wrap">
        <div className="hrt-grid">
          <div className="hrt-card">
            <h2>Your stay</h2>
            <p>Use your own figures. Nothing is sent anywhere; the sums run in your browser.</p>
            <div className="hrt-form">
              <h3 className="hrt-legend" style={{ fontSize: 15, margin: '4px 0 0' }}>Hotel</h3>
              <div className="hrt-row">{FIELDS.hotel.map(field)}</div>
              <h3 className="hrt-legend" style={{ fontSize: 15, margin: '10px 0 0' }}>Serviced home</h3>
              <div className="hrt-row">{FIELDS.home.map(field)}</div>
              <p className="hrt-note">
                No quote yet? <Link to={HR_QUOTE_PATH}>Request one</Link> and enter it here. A 3–5 BHK home can house several colleagues, each with their own bedroom.
              </p>
            </div>
          </div>

          <aside className="hrt-aside">
            <div className="hrt-card" aria-live="polite">
              <h3>Result for {people} {people === 1 ? 'person' : 'people'}, {nights || 0} {nights === 1 ? 'night' : 'nights'}</h3>
              <div className="hrt-calc-out">
                <div className="hrt-stat"><span>Hotel: {rooms} {rooms === 1 ? 'room' : 'rooms'}{num(v.tax) > 0 ? ' incl. tax' : ''}</span><strong>{hasHotel ? inr(hotelRooms) : '—'}</strong></div>
                {hotelMeals > 0 && <div className="hrt-stat"><span>Hotel meals & incidentals</span><strong>{inr(hotelMeals)}</strong></div>}
                <div className="hrt-stat"><span>Hotel total</span><strong>{hasHotel ? inr(hotelTotal) : '—'}</strong></div>
                <div className="hrt-stat"><span>Serviced home: {homes} {homes === 1 ? 'home' : 'homes'}</span><strong>{hasHome ? inr(homeStay) : '—'}</strong></div>
                {homeMeals > 0 && <div className="hrt-stat"><span>Groceries & meals at home</span><strong>{inr(homeMeals)}</strong></div>}
                <div className="hrt-stat"><span>Serviced home total</span><strong>{hasHome ? inr(homeTotal) : '—'}</strong></div>
                {hasHotel && hasHome && (
                  <div className="hrt-stat hrt-stat-main">
                    <span>{saving >= 0 ? 'The serviced home saves' : 'The hotel saves'}</span>
                    <strong>{inr(Math.abs(saving))}{hotelTotal > 0 ? ` (${Math.round((Math.abs(saving) / Math.max(hotelTotal, homeTotal)) * 100)}%)` : ''}</strong>
                  </div>
                )}
              </div>
              {hasHotel && !hasHome && (
                <p className="hrt-calc-msg">
                  Your hotel bill works out to <b>{inr((hotelTotal / nights) * 30)}</b> for every 30 nights. That is the figure a serviced home quote has to beat. <Link to={HR_QUOTE_PATH}>Get a quote to compare</Link>.
                </p>
              )}
              {!hasHotel && <p className="hrt-calc-msg">Enter a hotel rate and the number of nights to see the comparison.</p>}
            </div>
            <div className="hrt-card">
              <h3>Beyond the price</h3>
              <ul>
                <li>An entire home: separate bedrooms, a living room and a full kitchen</li>
                <li>Room for a family, or several colleagues in one home</li>
                <li>One company lease and one GST invoice each month</li>
                <li>Housekeeping and maintenance for the whole stay</li>
              </ul>
              <div style={{ marginTop: 18 }}>
                <Link className="rsp-btn rsp-btn-gold" to={HR_QUOTE_PATH} style={{ fontSize: 14.5, padding: '12px 22px' }}>
                  Request a quote <FaArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </HrPageShell>
  );
}
