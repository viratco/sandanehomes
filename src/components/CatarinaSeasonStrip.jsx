import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATARINA_FORM_ANCHOR } from '../data/catarina';

// A countdown strip at the top of the Catarina pages while the party season is on:
// Christmas and New Year's Eve (1–31 December), Lohri (1–13 January), the Republic Day long
// weekend (to 23 January), Valentine's Day (to 14 February) and Holi (to 23 March, 2027 only).
// Hidden the rest of the year. It is prerendered with the build date (__BUILD_DATE__, vite.config.js) so the page
// doesn't jump when it loads, then updates to today's date in the browser.
/* global __BUILD_DATE__ */
const CSS = `
.css-strip { background: linear-gradient(90deg, #0F1F1A, #1A3C34); color: #E8DDC9; font-family: 'Montserrat', sans-serif; }
.css-inner { max-width: 1200px; margin: 0 auto; padding: 12px 20px; display: flex; align-items: center; justify-content: center; gap: 14px 22px; flex-wrap: wrap; text-align: center; }
.css-count { display: inline-flex; align-items: baseline; gap: 6px; font-family: 'Playfair Display', serif; color: #E2C48F; font-size: 26px; font-weight: 700; }
.css-count small { font-family: 'Montserrat', sans-serif; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #C9B998; font-weight: 600; }
.css-text { font-size: 14.5px; line-height: 1.5; max-width: 720px; }
.css-text a { color: #E2C48F; font-weight: 600; }
.css-btn { background: #C5A572; color: #1A3C34; border: none; border-radius: 30px; padding: 11px 20px; font: inherit; font-weight: 700; font-size: 14px; cursor: pointer; white-space: nowrap; }
@media (max-width: 640px) {
  .css-inner { flex-wrap: nowrap; justify-content: space-between; padding: 10px 16px; }
  .css-text { display: none; }
  .css-count { font-size: 22px; text-align: left; }
  .css-count small { font-size: 10.5px; letter-spacing: 1px; }
  .css-btn { padding: 9px 14px; font-size: 13px; }
}
`;

const daysUntil = (now, month, day) => {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(now.getFullYear(), month, day);
  return Math.round((target - start) / 86400000);
};
const inDays = (n) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`);

const seasonFor = (now) => {
  const m = now.getMonth();
  const d = now.getDate();
  if (m === 11 && d <= 24) {
    const xmas = daysUntil(now, 11, 25);
    const nye = daysUntil(now, 11, 31);
    return {
      days: nye, unit: 'days to New Year\'s Eve',
      text: <>Christmas is {inDays(xmas)} and New Year&apos;s Eve {inDays(nye)}. New Year dates at Catarina are already being asked for. <Link to="/catarina/christmas-party-villa-gurgaon">Christmas</Link> · <Link to="/catarina/new-year-party-villa-gurgaon">New Year&apos;s Eve</Link> · <Link to="/catarina/christmas-new-year-staycation-gurgaon">Holiday staycation</Link></>,
    };
  }
  if (m === 11) {
    const nye = daysUntil(now, 11, 31);
    return {
      days: nye, unit: nye === 1 ? 'day to New Year\'s Eve' : 'days to New Year\'s Eve', today: 'New Year\'s Eve is tonight',
      text: <>New Year&apos;s Eve is {inDays(nye)}. Planning a party for up to 20 guests? Check if Catarina is free. <Link to="/catarina/new-year-party-villa-gurgaon">New Year&apos;s Eve at Catarina</Link> · <Link to="/catarina/new-year-party-for-couples-gurgaon">For couples</Link> · <Link to="/catarina/last-minute-new-year-party-venue-gurgaon">Left it late?</Link></>,
    };
  }
  if (m === 0 && d <= 13) {
    const lohri = daysUntil(now, 0, 13);
    return {
      days: lohri, unit: lohri === 1 ? 'day to Lohri' : 'days to Lohri', today: 'Lohri is today',
      text: <>Lohri is {inDays(lohri)}. Celebrate with family and friends at a private villa in Gurugram. <Link to="/catarina/lohri-party-venue-gurgaon">Lohri at Catarina</Link> · <Link to="/catarina/long-weekends-2027">Long weekends 2027</Link></>,
    };
  }
  // Republic Day 2027 falls on a Tuesday: Saturday 23 to Tuesday 26 January with one day of leave.
  if (now.getFullYear() === 2027 && m === 0 && d <= 23) {
    const start = daysUntil(now, 0, 23);
    return {
      days: start, unit: start === 1 ? 'day to the Republic Day long weekend' : 'days to the Republic Day long weekend', today: 'The long weekend starts today',
      text: <>Republic Day is a Tuesday: take Monday off for four days, 23 to 26 January. Spend it at a private villa in Gurugram. <Link to="/catarina/republic-day-long-weekend-staycation-gurgaon">Republic Day weekend at Catarina</Link> · <Link to="/blog/republic-day-2027-long-weekend-things-to-do-gurgaon">Things to do</Link> · <Link to="/catarina/long-weekends-2027">All long weekends of 2027</Link></>,
    };
  }
  // Valentine's Day 2027 is a Sunday.
  if (now.getFullYear() === 2027 && (m === 0 || (m === 1 && d <= 14))) {
    const val = daysUntil(now, 1, 14);
    return {
      days: val, unit: val === 1 ? 'day to Valentine\'s Day' : 'days to Valentine\'s Day', today: 'Valentine\'s Day is today',
      text: <>Valentine&apos;s Day is a Sunday this year, {inDays(val)}. A suite for two by the night, or the whole villa for a group of couples. <Link to="/catarina/valentines-day-gurgaon">Valentine&apos;s at Catarina</Link> · <Link to="/blog/valentines-day-2027-gurgaon-ideas">Ideas for the weekend</Link></>,
    };
  }
  // Holi 2027: Holika Dahan Monday 22 March, Holi Tuesday 23 March; Good Friday 26 March.
  if (now.getFullYear() === 2027 && (m === 1 || (m === 2 && d <= 23))) {
    const holi = daysUntil(now, 2, 23);
    return {
      days: holi, unit: holi === 1 ? 'day to Holi' : 'days to Holi', today: 'Holi is today',
      text: <>Holi is Tuesday 23 March, {inDays(holi)}: three days of leave give you nine days off, 20 to 28 March. <Link to="/catarina/holi-long-weekend-staycation-gurgaon">Holi long weekend at Catarina</Link> · <Link to="/blog/holi-2027-date-long-weekend-gurgaon">Holi 2027 guide</Link></>,
    };
  }
  return null;
};

export default function CatarinaSeasonStrip() {
  const [season, setSeason] = useState(() => seasonFor(new Date(`${__BUILD_DATE__}T12:00:00`)));
  useEffect(() => { setSeason(seasonFor(new Date())); }, []);
  if (!season) return null;

  const toForm = () => document.getElementById(CATARINA_FORM_ANCHOR)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <aside className="css-strip" aria-label="Party season at Catarina">
      <style>{CSS}</style>
      <div className="css-inner">
        <span className="css-count">{season.days > 0 ? <>{season.days}<small>{season.unit}</small></> : <small>{season.today}</small>}</span>
        <span className="css-text">{season.text}</span>
        <button type="button" className="css-btn" onClick={toForm}>Check your date</button>
      </div>
    </aside>
  );
}
