import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaWhatsapp, FaCopy } from 'react-icons/fa';
import SEO from '../SEO';
import Header from '../Header';
import Footer from '../Footer';
import './CatarinaTools.css';
import { CATARINA_PATH, CATARINA_FORM_ANCHOR, CATARINA_MAX_GUESTS, catarinaPhoto } from '../../data/catarina';
import { COST_SPLITTER_PATH, LONG_WEEKENDS_PATH, COST_SPLITTER_FAQS, PLANNER_PAGES_SEO } from '../../data/catarinaPlanners';

// Party cost splitter: the group adds up its costs (the villa quote, food, decor, cabs) and gets a
// per-person share and a WhatsApp message to send. Only divides what the visitor types: no prices
// are shown or suggested, and nothing is sent anywhere.
const BASE_URL = 'https://www.sandanehomes.com';
const SEO_TEXT = PLANNER_PAGES_SEO[COST_SPLITTER_PATH];

const START_LINES = [
  { id: 1, label: 'Villa booking', amount: '' },
  { id: 2, label: 'Food & drinks', amount: '' },
  { id: 3, label: 'Cake & decor', amount: '' },
];
const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const toNumber = (v) => { const n = Number(String(v).replace(/[^\d.]/g, '')); return Number.isFinite(n) ? n : 0; };
const toCount = (v) => Math.max(0, Math.min(200, Math.floor(toNumber(v))));
const roundUp = (n, step) => (step > 1 ? Math.ceil(n / step) * step : Math.ceil(n));

export default function CatarinaCostSplitter() {
  const [title, setTitle] = useState('');
  const [lines, setLines] = useState(START_LINES);
  const [full, setFull] = useState('');
  const [half, setHalf] = useState('');
  const [round, setRound] = useState(true);
  const [payTo, setPayTo] = useState('');
  const [copied, setCopied] = useState(false);

  const setLine = (id, key) => (e) => { setLines((ls) => ls.map((l) => (l.id === id ? { ...l, [key]: e.target.value } : l))); setCopied(false); };
  const addLine = () => setLines((ls) => [...ls, { id: Math.max(0, ...ls.map((l) => l.id)) + 1, label: '', amount: '' }]);
  const removeLine = (id) => setLines((ls) => (ls.length > 1 ? ls.filter((l) => l.id !== id) : ls));

  const result = useMemo(() => {
    const items = lines.map((l) => ({ label: l.label.trim() || 'Other', amount: toNumber(l.amount) })).filter((l) => l.amount > 0);
    const total = items.reduce((s, l) => s + l.amount, 0);
    const nFull = toCount(full);
    const nHalf = toCount(half);
    const shares = nFull + nHalf / 2;
    if (!total || !shares) return { items, total, ready: false };
    const exactFull = total / shares;
    const step = round ? 10 : 1;
    const fullShare = roundUp(exactFull, step);
    const halfShare = nHalf ? roundUp(exactFull / 2, step) : 0;
    const collected = fullShare * nFull + halfShare * nHalf;
    return { items, total, nFull, nHalf, fullShare, halfShare, collected, spare: collected - total, ready: true };
  }, [lines, full, half, round]);

  const message = result.ready ? [
    `${title.trim() || 'Our plan'}: the split`,
    '',
    ...result.items.map((l) => `${l.label}: ${rupees(l.amount)}`),
    `Total: ${rupees(result.total)}`,
    '',
    `${result.nFull} ${result.nFull === 1 ? 'person' : 'people'}: ${rupees(result.fullShare)} each`,
    ...(result.nHalf ? [`${result.nHalf} at a half share (kids / day guests): ${rupees(result.halfShare)} each`] : []),
    ...(payTo.trim() ? ['', `Please pay to: ${payTo.trim()}`] : []),
    '',
    `Split with ${BASE_URL}${COST_SPLITTER_PATH}`,
  ].join('\n') : '';

  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); } catch { setCopied(false); }
  };

  return (
    <div className="ctl">
      <SEO
        title={SEO_TEXT.title}
        description={SEO_TEXT.description}
        canonical={`${BASE_URL}${COST_SPLITTER_PATH}`}
        ogImage={`${BASE_URL}${catarinaPhoto(SEO_TEXT.photo).src}`}
        schema={SEO_TEXT.schemas}
      />
      <Header showTopBar={false} />

      <header className="ctl-hero">
        <nav className="ctl-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to={CATARINA_PATH}>Catarina</Link> / Party cost splitter
        </nav>
        <span className="ctl-eyebrow">Free for groups</span>
        <h1>Split the Party, Per Person</h1>
        <p className="ctl-lead">
          Planning a birthday, a bachelor trip or a staycation with friends? Add up the villa, the food and the decor, and get each person&apos;s share, with a WhatsApp message ready to send the group.
        </p>
      </header>

      <div className="ctl-grid">
        <form className="ctl-panel" onSubmit={(e) => e.preventDefault()} noValidate>
          <h2>Your plan</h2>
          <div className="ctl-field">
            <label htmlFor="s-title">What&apos;s the plan? <small>(optional)</small></label>
            <input id="s-title" className="ctl-input" value={title} maxLength={60} onChange={(e) => { setTitle(e.target.value); setCopied(false); }} placeholder="e.g. Kabir's bachelor weekend" />
          </div>

          <div className="ctl-field">
            <span className="ctl-label">Costs <small>(in ₹)</small></span>
            {lines.map((l) => (
              <div key={l.id} className="ctl-line">
                <input className="ctl-input" aria-label="What it's for" value={l.label} maxLength={40} onChange={setLine(l.id, 'label')} placeholder="What it's for" />
                <input className="ctl-input" aria-label={`Amount for ${l.label || 'this cost'}`} inputMode="numeric" value={l.amount} onChange={setLine(l.id, 'amount')} placeholder="Amount" />
                <button type="button" className="ctl-x" aria-label={`Remove ${l.label || 'this cost'}`} onClick={() => removeLine(l.id)}>×</button>
              </div>
            ))}
            <button type="button" className="ctl-add" onClick={addLine}>+ Add a cost (cabs, drinks, a photographer…)</button>
          </div>

          <div className="ctl-row">
            <div className="ctl-field">
              <label htmlFor="s-full">People paying a full share</label>
              <input id="s-full" className="ctl-input" inputMode="numeric" value={full} onChange={(e) => { setFull(e.target.value); setCopied(false); }} placeholder="e.g. 12" />
            </div>
            <div className="ctl-field">
              <label htmlFor="s-half">Paying a half share <small>(kids, day guests)</small></label>
              <input id="s-half" className="ctl-input" inputMode="numeric" value={half} onChange={(e) => { setHalf(e.target.value); setCopied(false); }} placeholder="0" />
            </div>
          </div>

          <div className="ctl-field">
            <label htmlFor="s-pay">Who to pay <small>(optional: a name or UPI ID)</small></label>
            <input id="s-pay" className="ctl-input" value={payTo} maxLength={60} onChange={(e) => { setPayTo(e.target.value); setCopied(false); }} placeholder="e.g. Riya, riya@okbank" />
          </div>

          <label className="ctl-check">
            <input type="checkbox" checked={round} onChange={(e) => setRound(e.target.checked)} />
            Round each share up to the nearest ₹10
          </label>
          <p className="ctl-small" style={{ margin: 0 }}>Worked out in your browser. Nothing you type is sent to us or saved.</p>
        </form>

        <aside className="ctl-result" aria-live="polite">
          <h2>Each person pays</h2>
          {result.ready ? (
            <>
              <div className="ctl-big">{rupees(result.fullShare)}</div>
              <dl>
                <dt>Total</dt><dd>{rupees(result.total)}</dd>
                <dt>Full shares</dt><dd>{result.nFull} × {rupees(result.fullShare)}</dd>
                {result.nHalf > 0 && (<><dt>Half shares</dt><dd>{result.nHalf} × {rupees(result.halfShare)}</dd></>)}
                <dt>Collected</dt><dd>{rupees(result.collected)}</dd>
                {result.spare > 0 && (<><dt>Spare after rounding</dt><dd>{rupees(result.spare)}</dd></>)}
              </dl>
              <pre>{message}</pre>
              <div className="ctl-btns">
                <a className="ctl-btn ctl-btn-wa" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> Send to the group</a>
                <button type="button" className="ctl-btn ctl-btn-line" onClick={copy}><FaCopy aria-hidden="true" /> {copied ? 'Copied' : 'Copy'}</button>
              </div>
            </>
          ) : (
            <p>Add at least one cost and the number of people, and the split appears here.</p>
          )}
        </aside>
      </div>

      <section className="ctl-sec ctl-faq" aria-labelledby="cs-faq">
        <h2 id="cs-faq">Questions</h2>
        {COST_SPLITTER_FAQS.map((f) => (
          <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </section>

      <section className="ctl-sec" aria-labelledby="cs-more">
        <h2 id="cs-more">Plan the rest</h2>
        <div className="ctl-links">
          <Link to="/catarina/bachelor-bachelorette-party-villa-gurgaon">Bachelor & bachelorette villa <FaArrowRight size={12} color="#8B7355" /></Link>
          <Link to="/catarina/birthday-party-venue-gurgaon">Birthday party villa <FaArrowRight size={12} color="#8B7355" /></Link>
          <Link to="/catarina/group-stay-gurgaon">A group stay for friends <FaArrowRight size={12} color="#8B7355" /></Link>
          <Link to={LONG_WEEKENDS_PATH}>Long weekends 2027 <FaArrowRight size={12} color="#8B7355" /></Link>
          <Link to="/catarina/party-invite-maker">Make a WhatsApp invite <FaArrowRight size={12} color="#8B7355" /></Link>
        </div>
      </section>

      <section className="ctl-book">
        <h2>Need a quote to split?</h2>
        <p>Catarina is a private 5 BHK villa in Sushant Lok 3, Gurugram, for up to {CATARINA_MAX_GUESTS} guests, by the day, the night or the month. Send your date and group size, and we will reply with availability and a quote.</p>
        <Link className="ctl-btn ctl-btn-gold" to={`${CATARINA_PATH}#${CATARINA_FORM_ANCHOR}`}>Get a quote <FaArrowRight aria-hidden="true" /></Link>
      </section>

      <Footer />
    </div>
  );
}
