import React, { useState, useEffect } from 'react';
import { FaWhatsapp, FaCheckCircle, FaCheck } from 'react-icons/fa';
import { catarinaPhoto, catarinaSized, catarinaPhotoAlt, CATARINA_FORM_ANCHOR, CATARINA_FACTS } from '../data/catarina';

// Booking enquiry form for Catarina by Sandane Homes only (not the site-wide contact form), so every
// Catarina enquiry arrives clearly labelled: the email subject starts with "CATARINA BOOKING" and
// the details come as a table. Sent through FormSubmit to the same inbox as the other site forms.
// Phone is required and email optional, to keep it quick to fill on a phone.
// Design: a white card on the brand green, tap-to-choose buttons instead of dropdowns, and date
// fields that stay empty until chosen (Safari otherwise shows today's date greyed out).
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/residencesbysandanehomes@gmail.com';
const WHATSAPP_NUMBER = '918826269690';

export const CATARINA_FORM_ID = CATARINA_FORM_ANCHOR;

// Step 1: a single ensuite room, or the whole villa. Each shows only its own questions.
const KINDS = [
    ['room', 'A room', 'One ensuite room for up to 2 adults and a child, by the night, week or month'],
    ['villa', 'The whole villa', 'All five bedrooms for your group, up to 20 guests, by the day, night or month'],
];
const KIND_LABEL = { room: 'A room', villa: 'The whole villa' };
// Whole-villa occasions. 'room' stays a valid plan so pages and links that preset it still work.
const PLANS = [
    ['party', 'Party or celebration'],
    ['staycation', 'Staycation'],
    ['shoot', 'Shoot or small function'],
    ['offsite', 'Corporate offsite'],
    ['long-stay', 'Long stay (monthly)'],
];
const ROOM_STAY = [
    ['night', 'By the night'],
    ['week', 'By the week'],
    ['month', 'By the month'],
];
const BOOKING_FOR = [
    ['day', 'Day only'],
    ['overnight', 'Overnight'],
    ['monthly', 'Monthly'],
];
const GUESTS = ['1–5', '6–10', '11–15', '16–20']; // 20 guests is the villa's limit
const ROOM_GUESTS = ['1', '2', '2 adults + 1 child']; // a room takes up to 2 adults and 1 child
const DEFAULT_FOR = { party: 'day', staycation: 'overnight', shoot: 'day', offsite: 'day', 'long-stay': 'monthly' };

const label = (list, key) => (list.find(([k]) => k === key) || [])[1] || '';
const niceDate = (iso) => (iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
// Today in the visitor's own time zone (toISOString would give yesterday in India before 5:30 am).
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
// No bookings before this date. Remove or change it when the villa opens up earlier dates.
const OPEN_FROM = '2026-12-23';
const earliest = () => (today() > OPEN_FROM ? today() : OPEN_FROM);

const track = (plan) => {
    if (typeof window === 'undefined') return;
    if (typeof window.gtag === 'function') {
        window.gtag('event', 'ads_conversion_Purchase_1', {});
        window.gtag('event', 'generate_lead', { lead_type: 'guest', property: 'catarina', method: 'form', topic: plan, page_path: window.location.pathname });
    }
    if (typeof window.clarity === 'function') window.clarity('event', 'catarina_form_submit');
};

const CSS = `
.cbf { background: linear-gradient(160deg, #1D4238 0%, #15322A 100%); padding: 96px 20px; margin-top: 90px; scroll-margin-top: 80px; }
.cbf-grid { max-width: 1160px; margin: 0 auto; display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 64px; align-items: center; }
.cbf-eyebrow { font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #C5A572; font-weight: 700; margin: 0 0 14px; }
.cbf-title { font-family: 'Playfair Display', serif; font-size: clamp(34px, 4vw, 50px); font-weight: 400; color: #fff; margin: 0 0 18px; line-height: 1.12; }
.cbf-lead { font-size: 17px; line-height: 1.75; color: #D5CCBB; margin: 0 0 26px; }
.cbf-points { list-style: none; padding: 0; margin: 0 0 30px; display: grid; gap: 13px; }
.cbf-points li { display: flex; gap: 12px; align-items: center; color: #F3EEE4; font-size: 16px; }
.cbf-photo { border-radius: 20px; overflow: hidden; aspect-ratio: 16 / 10; box-shadow: 0 24px 50px rgba(0,0,0,.28); margin-bottom: 26px; }
.cbf-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.cbf-wa { display: inline-flex; align-items: center; gap: 10px; color: #fff; text-decoration: none; font-size: 15px; border-bottom: 1px solid rgba(197,165,114,.7); padding-bottom: 4px; }
.cbf-card { background: #FFFDF9; border-radius: 24px; padding: 38px 36px 34px; box-shadow: 0 30px 70px rgba(0,0,0,.32); }
.cbf-card h3 { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 400; color: #1A3C34; margin: 0 0 4px; }
.cbf-card .cbf-sub { font-size: 14px; color: #8A8172; margin: 0 0 26px; }
.cbf-step { margin-bottom: 24px; }
.cbf-step-label { display: flex; align-items: center; gap: 10px; font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase; color: #4F473C; font-weight: 600; margin: 0 0 12px; }
.cbf-num { width: 24px; height: 24px; border-radius: 50%; background: #1A3C34; color: #fff; font-size: 12px; display: inline-flex; align-items: center; justify-content: center; letter-spacing: 0; }
.cbf-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.cbf-chip { display: inline-flex; align-items: center; gap: 7px; padding: 10px 16px; border-radius: 999px; border: 1px solid #E3DACB; background: #fff; color: #2B3A35; font-size: 14px; font-family: inherit; cursor: pointer; transition: border-color .15s, background .15s, color .15s; }
.cbf-chip:hover { border-color: #C5A572; }
.cbf-chip[aria-checked="true"] { background: #1A3C34; border-color: #1A3C34; color: #fff; }
.cbf-kinds { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.cbf-kind { display: flex; flex-direction: column; gap: 6px; text-align: left; padding: 16px 16px 15px; border-radius: 16px; border: 1px solid #E3DACB; background: #fff; color: #2B3A35; font-family: inherit; cursor: pointer; transition: border-color .15s, background .15s, color .15s; }
.cbf-kind:hover { border-color: #C5A572; }
.cbf-kind-title { display: inline-flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 600; }
.cbf-kind-sub { font-size: 13px; line-height: 1.45; color: #8A8172; }
.cbf-kind[aria-checked="true"] { background: #1A3C34; border-color: #1A3C34; color: #fff; }
.cbf-kind[aria-checked="true"] .cbf-kind-sub { color: #CFE0D8; }
.cbf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.cbf-field { display: block; position: relative; }
.cbf-field span.cbf-small { display: block; font-size: 12px; color: #8A8172; margin: 0 0 6px; }
.cbf-input { width: 100%; height: 50px; padding: 0 14px; border-radius: 12px; border: 1px solid #E3DACB; background: #fff; font-size: 16px; color: #1E2B27; font-family: inherit; box-sizing: border-box; -webkit-appearance: none; appearance: none; transition: border-color .15s, box-shadow .15s; }
textarea.cbf-input { height: auto; padding: 12px 14px; resize: vertical; }
.cbf-input:focus { outline: none; border-color: #C5A572; box-shadow: 0 0 0 4px rgba(197,165,114,.22); }
.cbf-input::placeholder { color: #A89F90; }
.cbf-date[data-empty="true"]:not(:focus) { color: transparent; }
.cbf-date[data-empty="true"]:not(:focus)::-webkit-datetime-edit { color: transparent; }
.cbf-date-ph { position: absolute; left: 15px; bottom: 15px; color: #A89F90; font-size: 16px; pointer-events: none; }
.cbf-submit { width: 100%; height: 56px; border: none; border-radius: 12px; background: #1A3C34; color: #fff; font-size: 15px; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; cursor: pointer; font-family: inherit; transition: background .15s, transform .15s; margin-top: 6px; }
.cbf-submit:hover { background: #12302A; }
.cbf-submit:disabled { cursor: wait; opacity: .8; }
.cbf-note { font-size: 13px; color: #8A8172; text-align: center; margin: 12px 0 0; }
.cbf-error { background: #FFF1EA; color: #8A3B1E; border-radius: 10px; padding: 11px 14px; font-size: 14px; margin: 0 0 14px; }
.cbf-error a { color: #8A3B1E; font-weight: 600; }
.cbf-done { text-align: center; padding: 30px 10px; }
.cbf-done h3 { margin: 18px 0 10px; }
.cbf-done p { color: #6B6357; font-size: 16px; line-height: 1.7; margin: 0 0 24px; }
.cbf-done a { display: inline-flex; align-items: center; gap: 10px; background: #25D366; color: #fff; padding: 13px 24px; border-radius: 999px; text-decoration: none; font-weight: 600; }
@media (max-width: 768px) {
  .cbf { margin-top: 0; }
}
@media (max-width: 900px) {
  .cbf { padding: 64px 16px; }
  .cbf-grid { grid-template-columns: 1fr; gap: 36px; }
  .cbf-photo { display: none; }
  .cbf-card { padding: 28px 20px 26px; border-radius: 20px; }
}
@media (max-width: 420px) {
  .cbf-row { grid-template-columns: 1fr; }
  .cbf-kinds { grid-template-columns: 1fr; }
}
`;

// A date field that stays visibly empty ("Choose a date") until a date is picked.
const DateField = ({ value, onChange, min, placeholder, caption }) => {
    const [focused, setFocused] = useState(false);
    return (
        <label className="cbf-field">
            <span className="cbf-small">{caption}</span>
            <input
                type="date" className="cbf-input cbf-date" data-empty={!value}
                min={min} value={value}
                onChange={(e) => onChange(e.target.value && min && e.target.value < min ? min : e.target.value)}
                onFocus={(e) => { setFocused(true); if (e.target.showPicker) { try { e.target.showPicker(); } catch { /* not allowed */ } } }}
                onBlur={() => setFocused(false)}
            />
            {!value && !focused && <span className="cbf-date-ph">{placeholder}</span>}
        </label>
    );
};

const Chips = ({ options, value, onChange, labelText }) => (
    <div role="radiogroup" aria-label={labelText} className="cbf-chips">
        {options.map(([key, text]) => (
            <button key={key} type="button" role="radio" aria-checked={value === key} className="cbf-chip" onClick={() => onChange(key)}>
                {value === key && <FaCheck size={11} />}{text}
            </button>
        ))}
    </div>
);

// defaultDate / defaultEndDate / defaultMessage pre-fill the form (the long weekends planner remounts
// it with a new key when the visitor picks a break).
const CatarinaBookingForm = ({ defaultPlan = '', heading = 'Check Availability', defaultDate = '', defaultEndDate = '', defaultMessage = '' }) => {
    const startKind = defaultPlan === 'room' ? 'room' : (defaultPlan === 'villa' || DEFAULT_FOR[defaultPlan] ? 'villa' : '');
    const [kind, setKind] = useState(startKind);
    const [plan, setPlan] = useState(DEFAULT_FOR[defaultPlan] ? defaultPlan : '');
    const [bookingFor, setBookingFor] = useState(DEFAULT_FOR[defaultPlan] || '');
    const [roomStay, setRoomStay] = useState(startKind === 'room' ? 'night' : '');
    const [date, setDate] = useState(defaultDate);
    const [endDate, setEndDate] = useState(defaultEndDate);
    const [guests, setGuests] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState(defaultMessage);
    const [honey, setHoney] = useState('');
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const [error, setError] = useState('');
    const photo = catarinaPhoto('rooftop-lawn');
    // Earliest date: today in the visitor's browser, and never before OPEN_FROM. Set after load,
    // not at build time, so the prerendered page doesn't carry a stale date.
    const [minDate, setMinDate] = useState(OPEN_FROM);
    useEffect(() => { setMinDate(earliest()); }, []);

    const chooseKind = (key) => {
        if (key !== kind) setGuests('');
        setKind(key);
        if (key === 'room' && !roomStay) setRoomStay('night');
    };
    const choosePlan = (key) => {
        setPlan(key);
        setBookingFor(DEFAULT_FOR[key]);
    };

    // Other parts of the page (the "Book a Room" and "Book the Villa" buttons) can preselect
    // 'room', 'villa' or a whole-villa occasion.
    useEffect(() => {
        const onPlan = (e) => {
            const key = e.detail;
            if (!key) return;
            setGuests('');
            if (key === 'room') { setKind('room'); setRoomStay((s) => s || 'night'); return; }
            setKind('villa');
            if (DEFAULT_FOR[key]) { setPlan(key); setBookingFor(DEFAULT_FOR[key]); }
        };
        window.addEventListener('catarina:plan', onPlan);
        return () => window.removeEventListener('catarina:plan', onPlan);
    }, []);

    // WebMCP (Chrome's tools for AI agents, in origin trial): an agent helping the visitor can read
    // Catarina's key facts and fill in this form for them. The agent never sends the enquiry: the
    // visitor checks the form and presses Check Availability. Does nothing in browsers without
    // WebMCP, or until the site's origin-trial token is in index.html.
    useEffect(() => {
        const mc = document.modelContext || navigator.modelContext;
        if (!mc || typeof mc.registerTool !== 'function') return undefined;
        const controller = new AbortController();
        const isDate = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
        const pick = (list, v) => (list.some(([k]) => k === v) ? v : '');
        const tools = [
            {
                name: 'get_catarina_villa_facts',
                description: 'Key facts about Catarina by Sandane Homes, a private 5 BHK villa for parties, staycations, shoots and long stays in Sushant Lok 3, Gurugram (Gurgaon): location, size, guest limit, how it can be booked and how to enquire. Prices are quoted on enquiry.',
                inputSchema: { type: 'object', properties: {} },
                annotations: { readOnlyHint: true },
                execute: async () => JSON.stringify(Object.fromEntries(CATARINA_FACTS)),
            },
            {
                name: 'fill_catarina_booking_enquiry',
                description: 'Fill in the Catarina villa availability enquiry form on this page for the user. It does not send anything: the user checks the form and presses Check Availability, and the Catarina team replies by phone or WhatsApp with availability and a quote.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        booking: { type: 'string', enum: ['room', 'villa'], description: 'A single ensuite room (up to 2 adults and 1 child) or the whole villa (up to 20 guests)' },
                        roomStay: { type: 'string', enum: ROOM_STAY.map(([k]) => k), description: 'For a room: by the night, week or month' },
                        plan: { type: 'string', enum: PLANS.map(([k]) => k), description: 'For the whole villa: the occasion' },
                        bookingFor: { type: 'string', enum: BOOKING_FOR.map(([k]) => k), description: 'For the whole villa: day only, overnight, or monthly' },
                        date: { type: 'string', format: 'date', description: 'Date, or first date, as YYYY-MM-DD' },
                        endDate: { type: 'string', format: 'date', description: 'Last date for overnight or monthly stays, as YYYY-MM-DD' },
                        guests: { type: 'string', enum: [...GUESTS, ...ROOM_GUESTS], description: 'Number of guests: 1, 2 or "2 adults + 1 child" for a room; a range for the whole villa' },
                        name: { type: 'string', description: 'The user\'s name' },
                        phone: { type: 'string', description: 'Phone or WhatsApp number, e.g. +91 98100 00000' },
                        email: { type: 'string', description: 'Email address (optional)' },
                        message: { type: 'string', description: 'Occasion, timings, pets or other requests' },
                    },
                },
                execute: async (input = {}) => {
                    const k = input.booking === 'room' || input.plan === 'room' ? 'room' : (input.booking === 'villa' || pick(PLANS, input.plan) ? 'villa' : '');
                    if (k) setKind(k);
                    const p = pick(PLANS, input.plan);
                    if (p) { setPlan(p); setBookingFor(DEFAULT_FOR[p]); }
                    const b = pick(BOOKING_FOR, input.bookingFor);
                    if (b) setBookingFor(b);
                    const rs = pick(ROOM_STAY, input.roomStay);
                    if (rs || k === 'room') setRoomStay(rs || 'night');
                    if (isDate(input.date)) setDate(input.date < earliest() ? earliest() : input.date);
                    if (isDate(input.endDate) && input.endDate >= earliest()) setEndDate(input.endDate);
                    if ((k === 'room' ? ROOM_GUESTS : GUESTS).includes(input.guests)) setGuests(input.guests);
                    if (typeof input.name === 'string') setName(input.name.slice(0, 100));
                    if (typeof input.phone === 'string') setPhone(input.phone.slice(0, 30));
                    if (typeof input.email === 'string') setEmail(input.email.slice(0, 120));
                    if (typeof input.message === 'string') setMessage(input.message.slice(0, 1000));
                    setStatus('idle');
                    setError('');
                    document.getElementById(CATARINA_FORM_ANCHOR)?.scrollIntoView({ behavior: 'smooth' });
                    return 'The Catarina enquiry form on this page is filled in. Ask the user to check it and press "Check Availability" to send it. No payment is needed to enquire.';
                },
            },
        ];
        tools.forEach((tool) => {
            try {
                const result = mc.registerTool(tool, { signal: controller.signal });
                if (result && typeof result.catch === 'function') result.catch(() => {});
            } catch { /* WebMCP not available or the tool is already registered */ }
        });
        return () => controller.abort();
    }, []);

    const isRoom = kind === 'room';
    const stayLabel = isRoom ? label(ROOM_STAY, roomStay) : label(BOOKING_FOR, bookingFor);
    const summary = () => [
        'Catarina booking enquiry',
        kind && `Booking: ${KIND_LABEL[kind]}`,
        !isRoom && plan && `Occasion: ${label(PLANS, plan)}`,
        stayLabel && `Stay: ${stayLabel}`,
        date && `Date: ${niceDate(date)}${endDate ? ` to ${niceDate(endDate)}` : ''}`,
        guests && `Guests: ${guests}`,
        name && `Name: ${name.trim()}`,
    ].filter(Boolean).join('\n');
    const whatsappUrl = () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, ${summary()}`)}`;

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        if (!kind) return setError('Please choose a room or the whole villa.');
        if (!isRoom && !plan) return setError('Please choose what you are planning.');
        if (!name.trim()) return setError('Please enter your name.');
        if (phone.replace(/\D/g, '').length < 8) return setError('Please enter a phone or WhatsApp number we can reach you on.');
        if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please check the email address, or leave it empty.');
        if (honey) return setStatus('sent'); // bots fill the hidden field

        const when = date ? `${niceDate(date)}${endDate ? ` to ${niceDate(endDate)}` : ''}` : 'Date not decided';
        setStatus('sending');
        try {
            const res = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    _subject: `CATARINA BOOKING (${isRoom ? 'ROOM' : 'WHOLE VILLA'}): ${isRoom ? stayLabel : label(PLANS, plan)}, ${when}${guests ? `, ${guests}${isRoom ? '' : ' guests'}` : ''} – ${name.trim()}`,
                    _template: 'table',
                    _captcha: 'false',
                    ...(email.trim() && { _replyto: email.trim() }),
                    'Property': 'Catarina by Sandane Homes (5 BHK villa, Sushant Lok 3, Gurugram)',
                    'Booking': isRoom ? 'A room (one ensuite room)' : 'The whole villa',
                    'Occasion': isRoom ? '-' : label(PLANS, plan),
                    'Stay': stayLabel || 'Not specified',
                    [isRoom ? 'Check-in' : 'Date']: date ? niceDate(date) : 'Not decided yet',
                    [isRoom ? 'Check-out' : 'Until']: endDate ? niceDate(endDate) : '-',
                    'Guests': guests || 'Not specified',
                    'Name': name.trim(),
                    'Phone / WhatsApp': phone.trim(),
                    'Email': email.trim() || 'Not provided',
                    'Message': message.trim() || '-',
                    'Page': window.location.pathname,
                    'Submitted': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || data.success === 'false' || data.success === false) throw new Error('send failed');
            track(isRoom ? 'room' : plan);
            setStatus('sent');
        } catch {
            setStatus('error');
            setError('Sorry, that didn\'t go through. Please send the same details on WhatsApp instead.');
        }
    };

    const openNote = minDate === OPEN_FROM
        ? <p className="cbf-small" style={{ margin: '10px 0 0', fontSize: '12.5px', color: '#8A8172' }}>Bookings open from 23 December 2026.</p>
        : null;

    return (
        <section id={CATARINA_FORM_ID} className="cbf" aria-labelledby="catarina-booking-title">
            <style>{CSS}</style>
            <div className="cbf-grid">
                <div>
                    <p className="cbf-eyebrow">Catarina by Sandane Homes</p>
                    <h2 id="catarina-booking-title" className="cbf-title">{heading}</h2>
                    <p className="cbf-lead">Tell us what you are planning, and we will call or WhatsApp you with availability and a quote.</p>
                    <ul className="cbf-points">
                        {['The whole 5 BHK villa, or one ensuite room', 'Book for the day, the night or the month', 'No payment needed to enquire'].map((t) => (
                            <li key={t}><FaCheckCircle color="#C5A572" /> {t}</li>
                        ))}
                    </ul>
                    <div className="cbf-photo">
                        <img src={catarinaSized(photo, 800)} alt={catarinaPhotoAlt(photo)} loading="lazy" width="800" height="500" />
                    </div>
                    <a className="cbf-wa" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                        <FaWhatsapp size={18} color="#25D366" /> Prefer WhatsApp? +91 88262 69690
                    </a>
                </div>

                <div className="cbf-card">
                    {status === 'sent' ? (
                        <div className="cbf-done">
                            <FaCheckCircle size={46} color="#C5A572" />
                            <h3>Thank you, we have your enquiry</h3>
                            <p>Our team will call or WhatsApp you on {phone.trim()} with availability and a quote for Catarina.</p>
                            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={18} /> Want a faster reply? WhatsApp us</a>
                            {plan === 'party' && <p style={{ marginTop: '14px', fontSize: '14px' }}>Once your date is confirmed, <a href="/catarina/party-invite-maker">make your guests a free invite</a>.</p>}
                        </div>
                    ) : (
                        <form onSubmit={submit} noValidate>
                            <h3>Plan your booking</h3>
                            <p className="cbf-sub">Takes under a minute.</p>

                            <div className="cbf-step">
                                <p className="cbf-step-label"><span className="cbf-num">1</span>What would you like to book?</p>
                                <div role="radiogroup" aria-label="What would you like to book?" className="cbf-kinds">
                                    {KINDS.map(([key, title, sub]) => (
                                        <button key={key} type="button" role="radio" aria-checked={kind === key} className="cbf-kind" onClick={() => chooseKind(key)}>
                                            <span className="cbf-kind-title">{kind === key && <FaCheck size={12} />}{title}</span>
                                            <span className="cbf-kind-sub">{sub}</span>
                                        </button>
                                    ))}
                                </div>
                                {!kind && <p className="cbf-small" style={{ margin: '12px 0 0', fontSize: '13px', color: '#8A8172' }}>Choose one to see the questions for it.</p>}
                            </div>

                            {isRoom && (<>
                                <div className="cbf-step">
                                    <p className="cbf-step-label"><span className="cbf-num">2</span>How long, and when?</p>
                                    <Chips options={ROOM_STAY} value={roomStay} onChange={setRoomStay} labelText="Length of stay" />
                                    <div className="cbf-row" style={{ marginTop: '14px' }}>
                                        <DateField caption="Check-in" placeholder="Choose a date" min={minDate} value={date} onChange={setDate} />
                                        <DateField caption="Check-out (optional)" placeholder="Choose a date" min={date || minDate} value={endDate} onChange={setEndDate} />
                                    </div>
                                    {openNote}
                                </div>
                                <div className="cbf-step">
                                    <p className="cbf-step-label"><span className="cbf-num">3</span>Who is staying?</p>
                                    <Chips options={ROOM_GUESTS.map((g) => [g, g === '1' ? '1 guest' : g === '2' ? '2 guests' : g])} value={guests} onChange={setGuests} labelText="Guests in the room" />
                                    <p className="cbf-small" style={{ margin: '10px 0 0', fontSize: '12.5px', color: '#8A8172' }}>Each room has its own bathroom and daily housekeeping. Need more than one room? Tell us below.</p>
                                </div>
                            </>)}

                            {kind === 'villa' && (<>
                                <div className="cbf-step">
                                    <p className="cbf-step-label"><span className="cbf-num">2</span>What are you planning?</p>
                                    <Chips options={PLANS} value={plan} onChange={choosePlan} labelText="What are you planning?" />
                                </div>
                                <div className="cbf-step">
                                    <p className="cbf-step-label"><span className="cbf-num">3</span>When?</p>
                                    <Chips options={BOOKING_FOR} value={bookingFor} onChange={setBookingFor} labelText="Booking for" />
                                    <div className="cbf-row" style={{ marginTop: '14px' }}>
                                        <DateField caption={bookingFor === 'day' ? 'Date' : 'From'} placeholder="Choose a date" min={minDate} value={date} onChange={setDate} />
                                        {bookingFor === 'day'
                                            ? <span />
                                            : <DateField caption="To (optional)" placeholder="Choose a date" min={date || minDate} value={endDate} onChange={setEndDate} />}
                                    </div>
                                    {openNote}
                                </div>
                                <div className="cbf-step">
                                    <p className="cbf-step-label"><span className="cbf-num">4</span>How many guests?</p>
                                    <Chips options={GUESTS.map((g) => [g, g])} value={guests} onChange={setGuests} labelText="Number of guests" />
                                </div>
                            </>)}

                            {kind && (<>
                            <div className="cbf-step">
                                <p className="cbf-step-label"><span className="cbf-num">{isRoom ? 4 : 5}</span>Your details</p>
                                <div className="cbf-row" style={{ marginBottom: '12px' }}>
                                    <label className="cbf-field">
                                        <span className="cbf-small">Name *</span>
                                        <input className="cbf-input" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                                    </label>
                                    <label className="cbf-field">
                                        <span className="cbf-small">Phone / WhatsApp *</span>
                                        <input className="cbf-input" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" value={phone} onChange={(e) => setPhone(e.target.value)} />
                                    </label>
                                </div>
                                <label className="cbf-field" style={{ marginBottom: '12px' }}>
                                    <span className="cbf-small">Email (optional)</span>
                                    <input className="cbf-input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                                </label>
                                <label className="cbf-field">
                                    <span className="cbf-small">Anything else? (optional)</span>
                                    <textarea className="cbf-input" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={isRoom ? 'Arrival time, purpose of stay, more than one room, pets…' : 'Occasion, timings, pets, special requests…'} />
                                </label>
                            </div>

                            {/* Honeypot: hidden from people, filled by bots */}
                            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }} aria-hidden="true" />
                            {error && (
                                <p role="alert" className="cbf-error">
                                    {error} {status === 'error' && <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>}
                                </p>
                            )}
                            <button type="submit" className="cbf-submit" disabled={status === 'sending'}>
                                {status === 'sending' ? 'Sending…' : 'Check Availability'}
                            </button>
                            <p className="cbf-note">We reply on WhatsApp or by phone. No payment needed.</p>
                            </>)}
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CatarinaBookingForm;
