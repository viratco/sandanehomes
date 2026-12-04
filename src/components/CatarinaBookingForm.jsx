import React, { useState } from 'react';
import { FaWhatsapp, FaCheckCircle } from 'react-icons/fa';

// Booking enquiry form for Catarina by Sandane Homes only (not the site-wide contact form), so every
// Catarina enquiry arrives clearly labelled: the email subject starts with "CATARINA BOOKING" and
// the details come as a table. Sent through FormSubmit to the same inbox as the other site forms.
// Phone is required and email optional, to keep it quick to fill on a phone.
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/residencesbysandanehomes@gmail.com';
const WHATSAPP_NUMBER = '918826269690';

export const CATARINA_FORM_ID = 'catarina-booking';

const PLANS = [
    ['party', 'Party or celebration'],
    ['staycation', 'Staycation'],
    ['shoot', 'Shoot or small function'],
    ['offsite', 'Corporate offsite'],
    ['long-stay', 'Long stay (monthly)'],
];
const BOOKING_FOR = [
    ['day', 'Day only'],
    ['overnight', 'Overnight'],
    ['monthly', 'Monthly'],
];
const GUESTS = ['1–5', '6–10', '11–20', '21–40', 'More than 40'];
const DEFAULT_FOR = { party: 'day', staycation: 'overnight', shoot: 'day', offsite: 'day', 'long-stay': 'monthly' };

const label = (list, key) => (list.find(([k]) => k === key) || [])[1] || '';
const niceDate = (iso) => (iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
const today = () => new Date().toISOString().slice(0, 10);

const track = (plan) => {
    if (typeof window === 'undefined') return;
    if (typeof window.gtag === 'function') {
        window.gtag('event', 'ads_conversion_Purchase_1', {});
        window.gtag('event', 'generate_lead', { lead_type: 'guest', property: 'catarina', method: 'form', topic: plan, page_path: window.location.pathname });
    }
    if (typeof window.clarity === 'function') window.clarity('event', 'catarina_form_submit');
};

const chip = (active) => ({
    padding: '10px 14px', borderRadius: '999px', fontSize: '14px', cursor: 'pointer', lineHeight: 1.2,
    border: `1px solid ${active ? '#C5A572' : 'rgba(255,255,255,0.28)'}`,
    backgroundColor: active ? '#C5A572' : 'transparent', color: active ? '#1A3C34' : '#F3EEE4', fontWeight: active ? 600 : 500,
});
const input = {
    width: '100%', padding: '13px 14px', borderRadius: '10px', border: '1px solid #DDD3C2', backgroundColor: '#FFFBF5',
    fontSize: '16px', color: '#1E2B27', fontFamily: 'inherit', boxSizing: 'border-box',
};
const fieldLabel = { display: 'block', fontSize: '12px', letterSpacing: '1.5px', textTransform: 'uppercase', color: '#D9CFBD', fontWeight: 600, margin: '0 0 8px' };

const CatarinaBookingForm = ({ defaultPlan = '', heading = 'Check Availability' }) => {
    const [plan, setPlan] = useState(defaultPlan);
    const [bookingFor, setBookingFor] = useState(DEFAULT_FOR[defaultPlan] || '');
    const [date, setDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [guests, setGuests] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [honey, setHoney] = useState('');
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const [error, setError] = useState('');

    const choosePlan = (key) => {
        setPlan(key);
        setBookingFor(DEFAULT_FOR[key]);
    };

    const summary = () => [
        `Catarina booking enquiry`,
        plan && `Planning: ${label(PLANS, plan)}`,
        bookingFor && `Booking for: ${label(BOOKING_FOR, bookingFor)}`,
        date && `Date: ${niceDate(date)}${endDate ? ` to ${niceDate(endDate)}` : ''}`,
        guests && `Guests: ${guests}`,
        name && `Name: ${name.trim()}`,
    ].filter(Boolean).join('\n');
    const whatsappUrl = () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, ${summary()}`)}`;

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        if (!plan) return setError('Please choose what you are planning.');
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
                    _subject: `CATARINA BOOKING: ${label(PLANS, plan)}, ${when}${guests ? `, ${guests} guests` : ''} – ${name.trim()}`,
                    _template: 'table',
                    _captcha: 'false',
                    ...(email.trim() && { _replyto: email.trim() }),
                    'Property': 'Catarina by Sandane Homes (5 BHK villa, Sushant Lok 3, Gurugram)',
                    'Planning': label(PLANS, plan),
                    'Booking for': label(BOOKING_FOR, bookingFor) || 'Not specified',
                    'Date': date ? niceDate(date) : 'Not decided yet',
                    'Until': endDate ? niceDate(endDate) : '-',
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
            track(plan);
            setStatus('sent');
        } catch {
            setStatus('error');
            setError('Sorry, that didn\'t go through. Please send the same details on WhatsApp instead.');
        }
    };

    return (
        <section id={CATARINA_FORM_ID} style={{ backgroundColor: '#1A3C34', padding: '80px 20px', scrollMarginTop: '80px' }} aria-labelledby="catarina-booking-title">
            <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start' }}>
                <div style={{ color: '#fff' }}>
                    <p style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: '#C5A572', fontWeight: 700, margin: '0 0 14px' }}>Catarina by Sandane Homes</p>
                    <h2 id="catarina-booking-title" style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 46px)', fontWeight: 400, margin: '0 0 18px', lineHeight: 1.15 }}>{heading}</h2>
                    <p style={{ fontSize: '17px', lineHeight: 1.75, color: '#D9CFBD', margin: '0 0 24px' }}>
                        Tell us what you are planning at Catarina, and we will call or WhatsApp you with availability and a quote.
                    </p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 30px', display: 'grid', gap: '12px', fontSize: '16px', color: '#F3EEE4' }}>
                        {['The whole 5 BHK villa, never shared', 'Book for the day, the night or the month', 'No payment needed to enquire'].map((t) => (
                            <li key={t} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><FaCheckCircle color="#C5A572" /> {t}</li>
                        ))}
                    </ul>
                    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: '#fff', textDecoration: 'none', fontSize: '15px', borderBottom: '1px solid #C5A572', paddingBottom: '4px' }}>
                        <FaWhatsapp size={18} color="#25D366" /> Prefer WhatsApp? +91 88262 69690
                    </a>
                </div>

                <div style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '18px', padding: '30px 26px' }}>
                    {status === 'sent' ? (
                        <div style={{ color: '#fff', textAlign: 'center', padding: '30px 6px' }}>
                            <FaCheckCircle size={44} color="#C5A572" />
                            <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', fontWeight: 400, margin: '18px 0 12px' }}>Thank you, we have your enquiry</h3>
                            <p style={{ color: '#D9CFBD', fontSize: '16px', lineHeight: 1.7, margin: '0 0 24px' }}>
                                Our team will call or WhatsApp you on {phone.trim()} with availability and a quote for Catarina.
                            </p>
                            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: '#25D366', color: '#fff', padding: '13px 22px', borderRadius: '999px', textDecoration: 'none', fontWeight: 600 }}>
                                <FaWhatsapp size={18} /> Want a faster reply? WhatsApp us
                            </a>
                        </div>
                    ) : (
                        <form onSubmit={submit} noValidate>
                            <div style={{ marginBottom: '22px' }}>
                                <span style={fieldLabel}>What are you planning?</span>
                                <div role="radiogroup" aria-label="What are you planning?" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {PLANS.map(([key, text]) => (
                                        <button key={key} type="button" role="radio" aria-checked={plan === key} onClick={() => choosePlan(key)} style={chip(plan === key)}>{text}</button>
                                    ))}
                                </div>
                            </div>
                            <div style={{ marginBottom: '22px' }}>
                                <span style={fieldLabel}>Booking for</span>
                                <div role="radiogroup" aria-label="Booking for" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {BOOKING_FOR.map(([key, text]) => (
                                        <button key={key} type="button" role="radio" aria-checked={bookingFor === key} onClick={() => setBookingFor(key)} style={chip(bookingFor === key)}>{text}</button>
                                    ))}
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '14px', marginBottom: '16px' }}>
                                <label>
                                    <span style={fieldLabel}>{bookingFor === 'day' ? 'Date' : 'From'}</span>
                                    <input type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} style={input} />
                                </label>
                                {bookingFor !== 'day' && (
                                    <label>
                                        <span style={fieldLabel}>To (optional)</span>
                                        <input type="date" min={date || today()} value={endDate} onChange={(e) => setEndDate(e.target.value)} style={input} />
                                    </label>
                                )}
                                <label>
                                    <span style={fieldLabel}>Guests</span>
                                    <select value={guests} onChange={(e) => setGuests(e.target.value)} style={input}>
                                        <option value="">Select</option>
                                        {GUESTS.map((g) => <option key={g} value={g}>{g}</option>)}
                                    </select>
                                </label>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '16px' }}>
                                <label>
                                    <span style={fieldLabel}>Your name *</span>
                                    <input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} style={input} />
                                </label>
                                <label>
                                    <span style={fieldLabel}>Phone / WhatsApp *</span>
                                    <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" value={phone} onChange={(e) => setPhone(e.target.value)} style={input} />
                                </label>
                            </div>
                            <label style={{ display: 'block', marginBottom: '16px' }}>
                                <span style={fieldLabel}>Email (optional)</span>
                                <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} style={input} />
                            </label>
                            <label style={{ display: 'block', marginBottom: '20px' }}>
                                <span style={fieldLabel}>Anything else? (optional)</span>
                                <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Occasion, timings, pets, special requests…" style={{ ...input, resize: 'vertical' }} />
                            </label>
                            {/* Honeypot: hidden from people, filled by bots */}
                            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }} aria-hidden="true" />
                            {error && (
                                <p role="alert" style={{ color: '#FFD7C2', fontSize: '14px', margin: '0 0 14px' }}>
                                    {error} {status === 'error' && <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}>Open WhatsApp</a>}
                                </p>
                            )}
                            <button type="submit" disabled={status === 'sending'}
                                style={{ width: '100%', padding: '16px', borderRadius: '10px', border: 'none', backgroundColor: '#C5A572', color: '#1A3C34', fontSize: '15px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', cursor: status === 'sending' ? 'wait' : 'pointer' }}>
                                {status === 'sending' ? 'Sending…' : 'Check Availability'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CatarinaBookingForm;
