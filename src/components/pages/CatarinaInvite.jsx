import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import SEO from '../SEO';
import Header from '../Header';
import Footer from '../Footer';
import CatarinaInviteCard, { INVITE_CSS } from '../CatarinaInviteCard';
import { CATARINA_PATH, catarinaPhoto, catarinaSized, catarinaPhotoAlt, CATARINA_MAX_GUESTS } from '../../data/catarina';
import { INVITE_VIEW_PATH, INVITE_MAKER_PATH, INVITE_PAGES_SEO, decodeInvite } from '../../data/catarinaInvite';

const BASE_URL = 'https://www.sandanehomes.com';
const SEO_TEXT = INVITE_PAGES_SEO[INVITE_VIEW_PATH];
const VENUE_PHOTOS = ['rooftop-lawn', 'living-room', 'bar-lounge'];

const CSS = `
.civ { background: #F7F4EF; font-family: 'Montserrat', sans-serif; color: #2E2119; }
.civ-main { padding: 130px 20px 60px; min-height: 60vh; }
.civ-empty { max-width: 520px; margin: 0 auto; text-align: center; font-size: 16px; line-height: 1.7; color: #4A3A2D; }
.civ-empty h1 { font-family: 'Playfair Display', serif; color: #1A3C34; font-size: 32px; margin: 0 0 12px; }
.civ-venue { max-width: 1000px; margin: 0 auto; padding: 0 20px 70px; text-align: center; }
.civ-venue h2 { font-family: 'Playfair Display', serif; font-size: clamp(25px, 3vw, 32px); color: #1A3C34; margin: 0 0 10px; }
.civ-venue > p { max-width: 620px; margin: 0 auto 26px; font-size: 16px; line-height: 1.7; color: #4A3A2D; }
.civ-photos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 30px; }
.civ-photos img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 14px; display: block; }
.civ-host { background: #1A3C34; color: #D0C5B0; border-radius: 20px; padding: 36px 24px; }
.civ-host h3 { font-family: 'Playfair Display', serif; color: #fff; font-size: 26px; margin: 0 0 10px; }
.civ-host p { margin: 0 auto 22px; max-width: 520px; line-height: 1.7; }
.civ-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.civ-btn { display: inline-flex; align-items: center; gap: 9px; padding: 14px 26px; border-radius: 40px; font-weight: 700; font-size: 15px; text-decoration: none; }
.civ-btn-gold { background: #C5A572; color: #1A3C34; }
.civ-btn-line { color: #E2C48F; border: 1.5px solid rgba(197,165,114,.7); }
@media (max-width: 640px) { .civ-photos { grid-template-columns: 1fr 1fr; } .civ-photos img:last-child { display: none; } .civ-main { padding-top: 110px; } }
`;

// The page guests open from the host's WhatsApp link. The invite is read from the part of
// the address after "#i=", which only the browser sees, so the page renders it after loading.
export default function CatarinaInvite() {
  const [state, setState] = useState({ status: 'loading', invite: null, url: '' });

  useEffect(() => {
    const read = () => {
      const code = new URLSearchParams(window.location.hash.slice(1)).get('i');
      const invite = code ? decodeInvite(code) : null;
      setState({ status: invite ? 'ok' : 'invalid', invite, url: window.location.href });
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  const { status, invite } = state;

  return (
    <div className="civ">
      <style>{CSS + INVITE_CSS}</style>
      <SEO
        title={status === 'ok' ? `${invite.t} | You're invited` : SEO_TEXT.title}
        description={SEO_TEXT.description}
        canonical={`${BASE_URL}${INVITE_MAKER_PATH}`}
        ogImage={`${BASE_URL}${catarinaPhoto(SEO_TEXT.photo).src}`}
        noindex
      />
      <Header showTopBar={false} />

      <main className="civ-main">
        {status === 'ok' && <CatarinaInviteCard invite={invite} pageUrl={state.url} />}
        {status === 'loading' && (
          <div className="civ-empty"><h1>You&apos;re invited</h1><p>Opening your invite…</p></div>
        )}
        {status === 'invalid' && (
          <div className="civ-empty">
            <h1>This invite link is incomplete</h1>
            <p>The link may have been cut off when it was copied. Ask your host to send it again.</p>
            <p><Link to={INVITE_MAKER_PATH}>Make your own invite</Link></p>
          </div>
        )}
      </main>

      <section className="civ-venue">
        <h2>About the venue</h2>
        <p>Catarina is a private 5 BHK villa in Sushant Lok 3, Gurugram, near Golf Course Road, with a rooftop lawn, a bar lounge and a home theatre.</p>
        <div className="civ-photos">
          {VENUE_PHOTOS.map((k) => {
            const photo = catarinaPhoto(k);
            return <img key={k} src={catarinaSized(photo, 800)} alt={catarinaPhotoAlt(photo)} width="800" height="600" loading="lazy" />;
          })}
        </div>
        <div className="civ-host">
          <h3>Hosting a party of your own?</h3>
          <p>Book Catarina for birthdays, anniversaries, house parties and family get-togethers of up to {CATARINA_MAX_GUESTS} guests, by the day, the night or the month.</p>
          <div className="civ-btns">
            <Link className="civ-btn civ-btn-gold" to={CATARINA_PATH}>See Catarina <FaArrowRight aria-hidden="true" /></Link>
            <Link className="civ-btn civ-btn-line" to="/catarina/party-villa-gurgaon">Party bookings</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
