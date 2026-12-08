import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaCopy, FaArrowUpRightFromSquare, FaArrowRight } from 'react-icons/fa6';
import SEO from '../SEO';
import Header from '../Header';
import Footer from '../Footer';
import CatarinaInviteCard, { INVITE_CSS } from '../CatarinaInviteCard';
import { CATARINA_PATH, CATARINA_FORM_ANCHOR, catarinaPhoto } from '../../data/catarina';
import {
  INVITE_MAKER_PATH, INVITE_VIEW_PATH, INVITE_OCCASIONS, INVITE_LIMITS, INVITE_MAKER_FAQS, INVITE_PAGES_SEO,
  cleanInvite, encodeInvite, niceInviteDate, niceInviteTime,
} from '../../data/catarinaInvite';

const BASE_URL = 'https://www.sandanehomes.com';
const SEO_TEXT = INVITE_PAGES_SEO[INVITE_MAKER_PATH];

const CSS = `
.cim { background: #F7F4EF; font-family: 'Montserrat', sans-serif; color: #2E2119; }
.cim-hero { padding: 140px 20px 40px; text-align: center; max-width: 860px; margin: 0 auto; }
.cim-crumbs { font-size: 13px; color: #8B7355; margin-bottom: 16px; }
.cim-crumbs a { color: #8B5E34; text-decoration: none; }
.cim-eyebrow { display: inline-block; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; font-weight: 700; color: #8B5E34; border: 1px solid rgba(169,124,69,.5); border-radius: 30px; padding: 7px 16px; margin-bottom: 18px; }
.cim h1 { font-family: 'Playfair Display', serif; font-size: clamp(32px, 5vw, 52px); line-height: 1.12; color: #1A3C34; margin: 0 0 16px; }
.cim-lead { font-size: 17px; line-height: 1.75; color: #4A3A2D; margin: 0 auto; max-width: 680px; }
.cim-grid { max-width: 1120px; margin: 0 auto; padding: 20px 20px 60px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 36px; align-items: start; }
.cim-form { background: #fff; border: 1px solid rgba(197,165,114,.4); border-radius: 18px; padding: 28px; display: grid; gap: 16px; }
.cim-form h2 { font-family: 'Playfair Display', serif; font-size: 26px; color: #1A3C34; margin: 0; }
.cim-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.cim-field { display: grid; gap: 6px; }
.cim-field label { font-size: 13.5px; font-weight: 700; color: #3E3026; }
.cim-field small { font-weight: 500; color: #8A7461; }
.cim-field input, .cim-field select, .cim-field textarea { width: 100%; box-sizing: border-box; padding: 12px 14px; border: 1px solid #D8CBB6; border-radius: 10px; background: #FFFDF9; font: inherit; font-size: 15px; color: #2E2119; }
.cim-field textarea { min-height: 84px; resize: vertical; }
.cim-hint { font-size: 12.5px; color: #8A7461; margin: 0; }
.cim-err { color: #A12C2C; font-size: 14px; margin: 0; }
.cim-btn { display: inline-flex; align-items: center; justify-content: center; gap: 9px; padding: 15px 26px; border-radius: 40px; border: none; font: inherit; font-weight: 700; font-size: 15.5px; cursor: pointer; text-decoration: none; }
.cim-btn-gold { background: #C5A572; color: #1A3C34; }
.cim-btn-wa { background: #1F9D55; color: #fff; }
.cim-btn-line { background: #fff; color: #6B4423; border: 1.5px solid rgba(169,124,69,.6); }
.cim-share { background: #1A3C34; color: #E8DDC9; border-radius: 18px; padding: 24px; display: grid; gap: 12px; }
.cim-share h3 { font-family: 'Playfair Display', serif; color: #fff; font-size: 22px; margin: 0; }
.cim-share p { margin: 0; font-size: 14.5px; line-height: 1.6; }
.cim-share input { width: 100%; box-sizing: border-box; padding: 11px 12px; border-radius: 10px; border: none; font: inherit; font-size: 13px; color: #2E2119; }
.cim-share-btns { display: flex; flex-wrap: wrap; gap: 10px; }
.cim-preview { position: sticky; top: 100px; }
.cim-preview-label { text-align: center; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #8B7355; font-weight: 700; margin: 0 0 14px; }
.cim-sec { max-width: 860px; margin: 0 auto; padding: 10px 20px 50px; }
.cim-sec h2 { font-family: 'Playfair Display', serif; font-size: clamp(25px, 3vw, 32px); color: #1A3C34; margin: 0 0 16px; text-align: center; }
.cim-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.cim-steps li { background: #FFFDF9; border: 1px dashed rgba(169,124,69,.45); border-radius: 16px; padding: 20px; font-size: 15px; line-height: 1.55; }
.cim-steps b { display: block; font-family: 'Playfair Display', serif; font-size: 19px; color: #1A3C34; margin-bottom: 6px; }
.cim-faq details { border-bottom: 1px solid rgba(197,165,114,.4); padding: 16px 0; }
.cim-faq summary { cursor: pointer; font-weight: 600; font-size: 16.5px; color: #1A3C34; }
.cim-faq p { margin: 10px 0 0; font-size: 15.5px; line-height: 1.75; color: #4A3A2D; }
.cim-book { background: linear-gradient(135deg, #0F1F1A 0%, #1A3C34 100%); color: #D0C5B0; text-align: center; padding: 70px 20px; }
.cim-book h2 { font-family: 'Playfair Display', serif; color: #fff; font-size: clamp(26px, 3.4vw, 36px); margin: 0 0 12px; }
.cim-book p { max-width: 580px; margin: 0 auto 26px; font-size: 16.5px; line-height: 1.7; }
@media (max-width: 900px) { .cim-grid { grid-template-columns: 1fr; } .cim-preview { position: static; } .cim-steps { grid-template-columns: 1fr; } }
@media (max-width: 560px) { .cim-row { grid-template-columns: 1fr; } .cim-form { padding: 22px 18px; } .cim-hero { padding-top: 120px; } }
`;

const EMPTY = { o: 'birthday', t: '', h: '', d: '', s: '19:00', e: '', n: '', w: '', m: '' };

export default function CatarinaInviteMaker() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [link, setLink] = useState('');
  const [copied, setCopied] = useState(false);
  const invite = useMemo(() => cleanInvite(form), [form]);

  const set = (key) => (e) => { setForm((f) => ({ ...f, [key]: e.target.value })); setLink(''); setCopied(false); };

  const create = (e) => {
    e.preventDefault();
    setError('');
    if (!invite.t) return setError('Give your party a name, for example "Riya turns 30".');
    if (!invite.d) return setError('Pick the date of the party.');
    if (form.m.trim() && !invite.m) return setError('The directions link must be a Google Maps link (maps.app.goo.gl or google.com/maps).');
    if (form.w.trim() && !invite.w) return setError('Check the WhatsApp number: 10 digits, or with the country code.');
    setLink(`${BASE_URL}${INVITE_VIEW_PATH}#i=${encodeInvite(invite)}`);
    return undefined;
  };

  const shareText = link
    ? `You're invited! ${invite.t}, ${niceInviteDate(invite.d)}${invite.s ? `, ${niceInviteTime(invite.s)}` : ''} at Catarina, Sushant Lok 3, Gurugram. Your invite: ${link}`
    : '';

  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setCopied(true); } catch { setCopied(false); }
  };

  return (
    <div className="cim">
      <style>{CSS + INVITE_CSS}</style>
      <SEO
        title={SEO_TEXT.title}
        description={SEO_TEXT.description}
        canonical={`${BASE_URL}${INVITE_MAKER_PATH}`}
        ogImage={`${BASE_URL}${catarinaPhoto(SEO_TEXT.photo).src}`}
        schema={SEO_TEXT.schemas}
      />
      <Header showTopBar={false} />

      <header className="cim-hero">
        <nav className="cim-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to={CATARINA_PATH}>Catarina</Link> / Party invite maker
        </nav>
        <span className="cim-eyebrow">Free for Catarina hosts</span>
        <h1>Make Your Party Invite</h1>
        <p className="cim-lead">
          Booked Catarina for a party? Make an invite in a minute and send it to your guests on WhatsApp. They get the date, the time, directions, an Add to Google Calendar button and a one-tap reply to you.
        </p>
      </header>

      <div className="cim-grid">
        <div style={{ display: 'grid', gap: 20 }}>
          <form className="cim-form" onSubmit={create} noValidate>
            <h2>Your party</h2>
            <div className="cim-row">
              <div className="cim-field">
                <label htmlFor="i-o">Occasion</label>
                <select id="i-o" value={form.o} onChange={set('o')}>
                  {INVITE_OCCASIONS.map(([k, label]) => <option key={k} value={k}>{label}</option>)}
                </select>
              </div>
              <div className="cim-field">
                <label htmlFor="i-d">Date *</label>
                <input id="i-d" type="date" value={form.d} onChange={set('d')} />
              </div>
            </div>
            <div className="cim-field">
              <label htmlFor="i-t">Party name *</label>
              <input id="i-t" value={form.t} onChange={set('t')} maxLength={INVITE_LIMITS.t} placeholder='e.g. Riya turns 30' />
            </div>
            <div className="cim-row">
              <div className="cim-field">
                <label htmlFor="i-s">Starts at</label>
                <input id="i-s" type="time" value={form.s} onChange={set('s')} />
              </div>
              <div className="cim-field">
                <label htmlFor="i-e">Ends at <small>(optional)</small></label>
                <input id="i-e" type="time" value={form.e} onChange={set('e')} />
              </div>
            </div>
            <div className="cim-row">
              <div className="cim-field">
                <label htmlFor="i-h">Hosted by <small>(optional)</small></label>
                <input id="i-h" value={form.h} onChange={set('h')} maxLength={INVITE_LIMITS.h} placeholder="e.g. Riya & Kabir" />
              </div>
              <div className="cim-field">
                <label htmlFor="i-w">Your WhatsApp, for replies <small>(optional)</small></label>
                <input id="i-w" type="tel" value={form.w} onChange={set('w')} placeholder="98XXXXXXXX" />
              </div>
            </div>
            <div className="cim-field">
              <label htmlFor="i-n">A note for guests <small>(optional)</small></label>
              <textarea id="i-n" value={form.n} onChange={set('n')} maxLength={INVITE_LIMITS.n} placeholder="Dress code, what to bring, whether to stay over…" />
            </div>
            <div className="cim-field">
              <label htmlFor="i-m">Google Maps link for directions <small>(optional)</small></label>
              <input id="i-m" type="url" value={form.m} onChange={set('m')} placeholder="https://maps.app.goo.gl/…" />
              <p className="cim-hint">Ask us for the villa&apos;s Google Maps link when you book, and paste it here so guests can find their way.</p>
            </div>
            {error && <p className="cim-err" role="alert">{error}</p>}
            <button type="submit" className="cim-btn cim-btn-gold">Create my invite <FaArrowRight aria-hidden="true" /></button>
            <p className="cim-hint">What you type stays in the invite link; nothing is sent to us or stored.</p>
          </form>

          {link && (
            <div className="cim-share" role="status">
              <h3>Your invite is ready</h3>
              <p>Send it to your guests on WhatsApp, or copy the link.</p>
              <input readOnly value={link} onFocus={(e) => e.target.select()} aria-label="Invite link" />
              <div className="cim-share-btns">
                <a className="cim-btn cim-btn-wa" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> Send on WhatsApp</a>
                <button type="button" className="cim-btn cim-btn-line" onClick={copy}><FaCopy aria-hidden="true" /> {copied ? 'Copied' : 'Copy link'}</button>
                <a className="cim-btn cim-btn-line" href={link} target="_blank" rel="noopener noreferrer"><FaArrowUpRightFromSquare aria-hidden="true" /> Open invite</a>
              </div>
            </div>
          )}
        </div>

        <div className="cim-preview">
          <p className="cim-preview-label">Live preview</p>
          <CatarinaInviteCard invite={invite} preview />
        </div>
      </div>

      <section className="cim-sec">
        <h2>How it works</h2>
        <ol className="cim-steps">
          <li><b>1. Fill in your party</b>The occasion, the date and the time. Add a note and your WhatsApp if you like.</li>
          <li><b>2. Send the link</b>Share it on WhatsApp in one tap, to a group or to each guest.</li>
          <li><b>3. Guests reply</b>They add it to their calendar, get directions and tell you they are coming.</li>
        </ol>
      </section>

      <section className="cim-sec cim-faq">
        <h2>Questions</h2>
        {INVITE_MAKER_FAQS.map((f) => (
          <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </section>

      <section className="cim-book">
        <h2>Haven&apos;t booked Catarina yet?</h2>
        <p>A private 5 BHK villa in Sushant Lok 3, Gurugram, for parties and celebrations of up to 20 guests, by the day, the night or the month.</p>
        <Link className="cim-btn cim-btn-gold" to={`${CATARINA_PATH}#${CATARINA_FORM_ANCHOR}`}>Check your date <FaArrowRight aria-hidden="true" /></Link>
      </section>

      <Footer />
    </div>
  );
}
