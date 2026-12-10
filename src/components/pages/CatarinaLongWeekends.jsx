import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendarPlus } from 'react-icons/fa';
import SEO from '../SEO';
import Header from '../Header';
import Footer from '../Footer';
import CatarinaBookingForm, { CATARINA_FORM_ID } from '../CatarinaBookingForm';
import './CatarinaTools.css';
import { CATARINA_PATH, catarinaPhoto } from '../../data/catarina';
import {
  LONG_WEEKENDS_PATH, COST_SPLITTER_PATH, HOLIDAYS_2027, LONG_WEEKENDS_2027, LONG_WEEKENDS_FAQS, PLANNER_PAGES_SEO,
  HOLIDAY_SOURCE, longDate, dayMonth, weekdayOf, daysBetween, holidayName, breakCalendarUrl,
} from '../../data/catarinaPlanners';

// Long weekends 2027: every break built on a weekend, the leave to take, and a one-tap enquiry
// that fills the Catarina form with the break's dates. Dates: src/data/catarinaPlanners.js.
const BASE_URL = 'https://www.sandanehomes.com';
const SEO_TEXT = PLANNER_PAGES_SEO[LONG_WEEKENDS_PATH];

const FILTERS = [
  ['all', 'All 10'],
  ['none', 'No leave needed'],
  ['one', 'One day of leave'],
  ['big', '9-day breaks'],
];
const matches = (w, f) => (f === 'all') || (f === 'none' && w.leave.length === 0) || (f === 'one' && w.leave.length === 1) || (f === 'big' && w.big);

export default function CatarinaLongWeekends() {
  const [filter, setFilter] = useState('all');
  const [picked, setPicked] = useState(null);

  const plan = (w) => {
    setPicked(w);
    // Wait for the form to remount with the new dates before scrolling to it.
    setTimeout(() => document.getElementById(CATARINA_FORM_ID)?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  const shown = LONG_WEEKENDS_2027.filter((w) => matches(w, filter));

  return (
    <div className="ctl">
      <SEO
        title={SEO_TEXT.title}
        description={SEO_TEXT.description}
        canonical={`${BASE_URL}${LONG_WEEKENDS_PATH}`}
        ogImage={`${BASE_URL}${catarinaPhoto(SEO_TEXT.photo).src}`}
        schema={SEO_TEXT.schemas}
      />
      <Header showTopBar={false} />

      <header className="ctl-hero">
        <nav className="ctl-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to={CATARINA_PATH}>Catarina</Link> / Long weekends 2027
        </nav>
        <span className="ctl-eyebrow">Plan your 2027</span>
        <h1>Long Weekends 2027</h1>
        <p className="ctl-lead">
          All ten long weekends of 2027, with the exact days of leave to take. Pick one, and check Catarina, our private 5 BHK villa in Sushant Lok 3, Gurugram, for a staycation, a family get-together or a party.
        </p>
        <div className="ctl-stats">
          <div className="ctl-stat"><b>10</b><span>long weekends</span></div>
          <div className="ctl-stat"><b>2</b><span>nine-day breaks</span></div>
          <div className="ctl-stat"><b>5 for 1</b><span>days off for one leave, in April</span></div>
          <div className="ctl-stat"><b>Fri</b><span>Diwali, 29 October</span></div>
        </div>
      </header>

      <section className="ctl-sec" aria-labelledby="lw-list">
        <h2 id="lw-list">Every long weekend in 2027</h2>
        <div className="ctl-filter" role="group" aria-label="Filter long weekends">
          {FILTERS.map(([key, text]) => (
            <button key={key} type="button" className="ctl-chip" aria-pressed={filter === key} onClick={() => setFilter(key)}>{text}</button>
          ))}
        </div>
        <ol className="ctl-list">
          {shown.map((w) => {
            const days = daysBetween(w.from, w.to);
            return (
              <li key={w.id} id={w.id} className={`ctl-card${picked?.id === w.id ? ' is-picked' : ''}`}>
                <div className="ctl-days"><b>{days}</b><span>days off</span></div>
                <div>
                  <h3>
                    {w.name}
                    {w.leave.length === 0 && <span className="ctl-tag green">No leave</span>}
                    {w.best && <span className="ctl-tag">Best value</span>}
                    {w.big && <span className="ctl-tag">9 days</span>}
                  </h3>
                  <p className="ctl-when">{longDate(w.from)} to {longDate(w.to)}{w.to.startsWith('2028') ? ' 2028' : ''}</p>
                  <p>
                    {w.holidays.length > 0 && <>Holidays: {w.holidays.map((d) => `${holidayName(d)} (${weekdayOf(d)} ${dayMonth(d)})`).join(', ')}. </>}
                    {w.leave.length > 0
                      ? <>Take leave on <strong>{w.leave.map(longDate).join(', ')}</strong>.</>
                      : <strong>No leave needed.</strong>}
                  </p>
                  <p>{w.ideas}</p>
                  {w.note && <p className="ctl-small">{w.note}</p>}
                  <div className="ctl-btns">
                    <button type="button" className="ctl-btn ctl-btn-green" onClick={() => plan(w)}>
                      Check Catarina for these dates <FaArrowRight aria-hidden="true" />
                    </button>
                    <a className="ctl-btn ctl-btn-line" href={breakCalendarUrl(w)} target="_blank" rel="noopener noreferrer">
                      <FaCalendarPlus aria-hidden="true" /> Save to calendar
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <CatarinaBookingForm
        key={picked ? picked.id : 'none'}
        defaultPlan="staycation"
        heading={picked ? `Check Catarina for ${picked.name}` : 'Check Catarina for Your Long Weekend'}
        defaultDate={picked ? picked.from : ''}
        defaultEndDate={picked ? picked.to : ''}
        defaultMessage={picked ? `Long weekend: ${picked.name}, ${dayMonth(picked.from)} to ${dayMonth(picked.to)}` : ''}
      />

      <section className="ctl-sec" aria-labelledby="lw-holidays" style={{ paddingTop: 60 }}>
        <h2 id="lw-holidays">Holiday list 2027</h2>
        <p>
          Gazetted holidays are compulsory for central government offices; restricted holidays are optional (employees pick two). Private companies in Gurugram set their own lists, so check yours.
        </p>
        <div className="ctl-table-wrap">
          <table className="ctl-table">
            <thead><tr><th scope="col">Date</th><th scope="col">Day</th><th scope="col">Holiday</th><th scope="col">Type</th></tr></thead>
            <tbody>
              {HOLIDAYS_2027.map(([d, name, kind, moon]) => (
                <tr key={d}>
                  <td>{dayMonth(d)}</td>
                  <td>{weekdayOf(d)}</td>
                  <td>{name}{moon ? ' *' : ''}</td>
                  <td>{kind === 'gazetted' ? 'Gazetted' : 'Restricted'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ctl-small" style={{ marginTop: 12 }}>
          * Can move with the moon. Source: {HOLIDAY_SOURCE}. Only the holidays used on this page, and the main restricted holidays, are listed.
        </p>
      </section>

      <section className="ctl-sec ctl-faq" aria-labelledby="lw-faq">
        <h2 id="lw-faq">Questions</h2>
        {LONG_WEEKENDS_FAQS.map((f) => (
          <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </section>

      <section className="ctl-sec" aria-labelledby="lw-more">
        <h2 id="lw-more">Plan the rest</h2>
        <div className="ctl-links">
          <Link to="/catarina/staycation-gurgaon">A staycation in Gurgaon <FaArrowRight size={12} color="#8B7355" /></Link>
          <Link to="/catarina/family-get-together-venue-gurgaon">A family get-together <FaArrowRight size={12} color="#8B7355" /></Link>
          <Link to="/catarina/group-stay-gurgaon">A group stay for friends <FaArrowRight size={12} color="#8B7355" /></Link>
          <Link to={COST_SPLITTER_PATH}>Split the cost per person <FaArrowRight size={12} color="#8B7355" /></Link>
          <Link to="/catarina/party-invite-maker">Make a WhatsApp invite <FaArrowRight size={12} color="#8B7355" /></Link>
          <Link to={CATARINA_PATH}>See the villa <FaArrowRight size={12} color="#8B7355" /></Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
