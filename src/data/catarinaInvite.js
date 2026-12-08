// Party invites for Catarina: a host who has booked the villa makes an invite on
// /catarina/party-invite-maker and sends the link to guests on WhatsApp. The invite opens on
// /catarina/invite, with every detail packed into the part of the link after "#", so nothing
// is stored on a server and the invite pages need no backend.
// Every invite shows the villa to up to 20 guests, with a link back to Catarina.
// One source for the paths, the SEO text and the encode/decode helpers (generate-seo.js reads it).

export const INVITE_MAKER_PATH = '/catarina/party-invite-maker';
export const INVITE_VIEW_PATH = '/catarina/invite';
export const INVITE_VENUE = 'Catarina, Sushant Lok 3, Gurugram';

// Occasion: [key, label, invite heading, photo key]
export const INVITE_OCCASIONS = [
  ['birthday', 'Birthday', 'a birthday party', 'rooftop-lawn'],
  ['anniversary', 'Anniversary', 'an anniversary celebration', 'dining'],
  ['house-party', 'House party', 'a house party', 'bar-lounge'],
  ['christmas', 'Christmas party', 'a Christmas party', 'living-foyer'],
  ['new-year', 'New Year\'s Eve', 'a New Year\'s Eve party', 'bar-lounge'],
  ['lohri', 'Lohri', 'a Lohri celebration', 'courtyard'],
  ['kitty', 'Kitty party', 'a kitty party', 'living-room'],
  ['baby-shower', 'Baby shower', 'a baby shower', 'courtyard'],
  ['engagement', 'Roka or engagement', 'a roka and engagement celebration', 'living-foyer'],
  ['get-together', 'Family get-together', 'a family get-together', 'dining'],
  ['other', 'Something else', 'a celebration', 'rooftop-lawn'],
];
export const occasionOf = (key) => INVITE_OCCASIONS.find(([k]) => k === key) || INVITE_OCCASIONS[INVITE_OCCASIONS.length - 1];

export const INVITE_LIMITS = { t: 60, h: 40, n: 240 };

// Only Google Maps links are shown as "Directions", so an invite can't send guests to any other site.
const MAPS_LINK = /^https:\/\/(maps\.app\.goo\.gl\/|goo\.gl\/maps\/|(www\.)?google\.[a-z.]{2,6}\/maps|maps\.google\.[a-z.]{2,6}\/)/i;
export const isMapsLink = (url) => typeof url === 'string' && url.length < 300 && MAPS_LINK.test(url.trim());

const isDate = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
const isTime = (v) => typeof v === 'string' && /^\d{2}:\d{2}$/.test(v);
const clip = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

// Keeps only known fields, in the right shape, so a hand-edited link can't inject anything odd.
export const cleanInvite = (raw = {}) => {
  const phone = String(raw.w || '').replace(/\D/g, '');
  return {
    o: occasionOf(raw.o)[0],
    t: clip(raw.t, INVITE_LIMITS.t),
    h: clip(raw.h, INVITE_LIMITS.h),
    d: isDate(raw.d) ? raw.d : '',
    s: isTime(raw.s) ? raw.s : '',
    e: isTime(raw.e) ? raw.e : '',
    n: clip(raw.n, INVITE_LIMITS.n),
    w: phone.length === 10 ? `91${phone}` : (phone.length >= 11 && phone.length <= 13 ? phone : ''),
    m: isMapsLink(raw.m) ? raw.m.trim() : '',
  };
};

// JSON -> UTF-8 -> base64url, and back. Browser only (uses btoa/atob).
export const encodeInvite = (invite) => {
  const bytes = new TextEncoder().encode(JSON.stringify(cleanInvite(invite)));
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
export const decodeInvite = (code) => {
  try {
    const b64 = code.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '==='.slice((b64.length + 3) % 4));
    const json = new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    const invite = cleanInvite(JSON.parse(json));
    return invite.d && invite.t ? invite : null;
  } catch {
    return null;
  }
};

export const niceInviteDate = (iso) => (iso
  ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  : '');
export const niceInviteTime = (hhmm) => {
  if (!hhmm) return '';
  const [h, m] = hhmm.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
};

// "Add to Google Calendar" link, in India time. Without an end time the event runs four hours.
export const googleCalendarUrl = (invite, pageUrl) => {
  const start = new Date(`${invite.d}T${invite.s || '19:00'}:00`);
  let end = invite.e ? new Date(`${invite.d}T${invite.e}:00`) : new Date(start.getTime() + 4 * 3600e3);
  if (end <= start) end = new Date(end.getTime() + 24 * 3600e3); // ends after midnight
  const fmt = (dt) => `${dt.getFullYear()}${String(dt.getMonth() + 1).padStart(2, '0')}${String(dt.getDate()).padStart(2, '0')}T${String(dt.getHours()).padStart(2, '0')}${String(dt.getMinutes()).padStart(2, '0')}00`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: invite.t,
    dates: `${fmt(start)}/${fmt(end)}`,
    ctz: 'Asia/Kolkata',
    location: INVITE_VENUE,
    details: `${invite.h ? `Hosted by ${invite.h}. ` : ''}${invite.n ? `${invite.n} ` : ''}Invite: ${pageUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

const BASE_URL = 'https://www.sandanehomes.com';
export const INVITE_MAKER_FAQS = [
  { q: 'Who is the invite maker for?', a: 'For anyone who has booked Catarina for a party, a celebration or a get-together. Make the invite, send the link on WhatsApp, and your guests get the date, the time, directions and a one-tap way to reply.' },
  { q: 'Is it free?', a: 'Yes. There is nothing to sign up for or download.' },
  { q: 'Where are the invite details kept?', a: 'Inside the invite link itself. Nothing you type is sent to us or stored on a server; anyone with the link can open the invite, so share it only with your guests.' },
  { q: 'Can guests add the party to their calendar?', a: 'Yes. Every invite has an "Add to Google Calendar" button with the date, the time and the venue.' },
  { q: 'Can guests reply to say they are coming?', a: 'Yes, if you add your WhatsApp number. Guests get a button that opens a chat with you, with their reply already typed.' },
  { q: 'How many guests can come to Catarina?', a: 'Up to 20 guests. Tell us the date, the occasion and the number of guests when you book, and we will confirm availability, timings and the price.' },
];

export const INVITE_PAGES_SEO = {
  [INVITE_MAKER_PATH]: {
    title: 'Party Invite Maker for Catarina Villa, Gurugram | Free WhatsApp Invites',
    description: 'Booked Catarina for a party? Make a free invite in a minute and send it on WhatsApp: date, time, directions, Add to Google Calendar and one-tap RSVP. Up to 20 guests.',
    photo: 'rooftop-lawn',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Catarina party invite maker',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        url: `${BASE_URL}${INVITE_MAKER_PATH}`,
        provider: { '@type': 'Organization', name: 'Sandane Homes', url: BASE_URL },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: INVITE_MAKER_FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Catarina', item: `${BASE_URL}/catarina-villa-sushant-lok-3-gurgaon` },
          { '@type': 'ListItem', position: 3, name: 'Party invite maker', item: `${BASE_URL}${INVITE_MAKER_PATH}` },
        ],
      },
    ],
  },
  // The page guests open. Not indexed: each invite is private to the host's guests. Its title and
  // image are what WhatsApp shows in the link preview.
  [INVITE_VIEW_PATH]: {
    title: 'You\'re invited: a party at Catarina, Gurugram',
    description: 'Open your invite for the date, the time, directions and a one-tap reply to your host. Catarina is a private 5 BHK villa in Sushant Lok 3, Gurugram.',
    photo: 'rooftop-lawn',
    noindex: true,
    schemas: [],
  },
};
