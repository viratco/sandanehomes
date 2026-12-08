import React from 'react';
import { FaCalendarPlus, FaLocationDot, FaWhatsapp, FaClock } from 'react-icons/fa6';
import { catarinaPhoto, catarinaSized } from '../data/catarina';
import {
  occasionOf, niceInviteDate, niceInviteTime, googleCalendarUrl, INVITE_VENUE,
} from '../data/catarinaInvite';

// The invite itself, used for the live preview on the maker page and on the page guests open.
export const INVITE_CSS = `
.cic { max-width: 520px; margin: 0 auto; border-radius: 22px; overflow: hidden; background: #FFFDF8; box-shadow: 0 30px 60px -30px rgba(46,33,25,.55); border: 1px solid rgba(197,165,114,.45); font-family: 'Montserrat', sans-serif; color: #2E2119; }
.cic-photo { position: relative; aspect-ratio: 4 / 3; background: #EFE7DA; }
.cic-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.cic-photo::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(15,31,26,0) 40%, rgba(15,31,26,.85) 100%); }
.cic-over { position: absolute; left: 0; right: 0; bottom: 0; z-index: 1; padding: 22px 26px; color: #fff; }
.cic-kicker { font-size: 11.5px; letter-spacing: 2.5px; text-transform: uppercase; color: #E2C48F; font-weight: 700; margin: 0 0 6px; }
.cic-title { font-family: 'Playfair Display', serif; font-size: clamp(26px, 5vw, 34px); line-height: 1.15; margin: 0; color: #fff; overflow-wrap: anywhere; }
.cic-body { padding: 24px 26px 26px; display: grid; gap: 14px; }
.cic-line { display: flex; gap: 12px; align-items: flex-start; font-size: 15.5px; line-height: 1.5; }
.cic-line svg { flex-shrink: 0; margin-top: 3px; color: #A97C45; }
.cic-line b { display: block; }
.cic-note { margin: 2px 0 0; padding: 14px 16px; border-radius: 12px; background: #F6EEE1; font-size: 15px; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }
.cic-host { font-size: 14px; color: #6B5848; margin: 0; }
.cic-actions { display: grid; gap: 10px; margin-top: 6px; }
.cic-btn { display: flex; align-items: center; justify-content: center; gap: 9px; padding: 14px 18px; border-radius: 40px; font-weight: 700; font-size: 15px; text-decoration: none; border: 1.5px solid transparent; }
.cic-btn-wa { background: #1F9D55; color: #fff; }
.cic-btn-cal { background: #1A3C34; color: #fff; }
.cic-btn-map { background: transparent; color: #6B4423; border-color: rgba(169,124,69,.6); }
.cic-btn[aria-disabled='true'] { opacity: .55; pointer-events: none; }
`;

export default function CatarinaInviteCard({ invite, pageUrl = '', preview = false }) {
  const [, , heading, photoKey] = occasionOf(invite.o);
  const photo = catarinaPhoto(photoKey);
  const time = invite.s ? `${niceInviteTime(invite.s)}${invite.e ? ` to ${niceInviteTime(invite.e)}` : ' onwards'}` : '';
  const rsvp = invite.w
    ? `https://wa.me/${invite.w}?text=${encodeURIComponent(`Hi${invite.h ? ` ${invite.h.split(/[ &,]/)[0]}` : ''}! Yes, I'll be there for ${invite.t || heading}${invite.d ? ` on ${niceInviteDate(invite.d)}` : ''}.`)}`
    : '';
  const ready = Boolean(invite.d && invite.t);
  const linkProps = (href) => (preview || !ready
    ? { 'aria-disabled': 'true', tabIndex: -1 }
    : { href, target: '_blank', rel: 'noopener noreferrer' });

  return (
    <article className="cic" aria-label="Party invite">
      <div className="cic-photo">
        <img src={catarinaSized(photo, 800)} alt={`${photo.title} at Catarina, Sushant Lok 3, Gurugram`} width="800" height="600" />
        <div className="cic-over">
          <p className="cic-kicker">You&apos;re invited to {heading}</p>
          <h2 className="cic-title">{invite.t || 'Your party name'}</h2>
        </div>
      </div>
      <div className="cic-body">
        <div className="cic-line"><FaCalendarPlus aria-hidden="true" /><span><b>{invite.d ? niceInviteDate(invite.d) : 'Pick a date'}</b>{time}</span></div>
        <div className="cic-line"><FaLocationDot aria-hidden="true" /><span><b>Catarina</b>A private villa in Sushant Lok 3, Gurugram{invite.m ? '' : '. Your host will share the exact location.'}</span></div>
        {invite.n && <p className="cic-note">{invite.n}</p>}
        {invite.h && <p className="cic-host">Hosted by {invite.h}</p>}
        <div className="cic-actions">
          {rsvp && <a className="cic-btn cic-btn-wa" {...linkProps(rsvp)}><FaWhatsapp aria-hidden="true" /> Reply to the host on WhatsApp</a>}
          <a className="cic-btn cic-btn-cal" {...linkProps(ready ? googleCalendarUrl(invite, pageUrl) : '')}><FaClock aria-hidden="true" /> Add to Google Calendar</a>
          {invite.m && <a className="cic-btn cic-btn-map" {...linkProps(invite.m)}><FaLocationDot aria-hidden="true" /> Directions to {INVITE_VENUE.split(',')[0]}</a>}
        </div>
      </div>
    </article>
  );
}
