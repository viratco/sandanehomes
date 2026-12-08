import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa6';
import HrPageShell from './HrPageShell';
import { getHrToolPage, HR_QUOTE_PATH, HR_POLICY_PATH, HR_CALCULATOR_PATH } from '../../data/hrToolPages';
import { whatsappUrl, WHATSAPP_DISPLAY, CALL_DISPLAY } from '../../utils/contact';

// Quote request (RFQ) form for HR, admin, travel and procurement teams.
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/residencesbysandanehomes@gmail.com';

const ROLES = ['HR', 'Admin & facilities', 'Travel desk', 'Procurement', 'Relocation partner', 'Other'];
const PEOPLE = ['1', '2–3', '4–10', 'More than 10'];
const WHO = ['Single professionals', 'Couples', 'Families with children', 'Colleagues sharing a home', 'A mix'];
const HOME_SIZE = ['3 BHK', '4 BHK', '5 BHK or villa', 'Not sure yet'];
const OFFICES = [
  'DLF Cyber City / Cyber Hub', 'Golf Course Road', 'Golf Course Extension Road', 'Sohna Road',
  'Udyog Vihar', 'MG Road / IFFCO Chowk', 'IMT Manesar', 'Elsewhere in Gurgaon',
  'Noida', 'Greater Noida', 'Not decided yet',
];
const STAY = ['1–3 months', '3–6 months', '6–12 months', 'More than a year', 'Not sure yet'];

const EMPTY = {
  company: '', name: '', role: 'HR', email: '', phone: '', people: '', who: [], size: 'Not sure yet',
  office: '', movein: '', stay: '', languages: '', gstin: '', notes: '', website: '',
};

const NEXT = [
  'We read your requirement and ask anything we need to know',
  'We share a shortlist of homes that fit, with what is included',
  'You get a monthly quote addressed to your company',
  'Your company signs one lease; we set up the home before move-in',
  'Your employee moves in, and you get one GST invoice each month',
];

export default function CorporateHousingQuote() {
  const page = getHrToolPage(HR_QUOTE_PATH);
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const toggleWho = (value) => setForm((f) => ({
    ...f,
    who: f.who.includes(value) ? f.who.filter((v) => v !== value) : [...f.who, value],
  }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.website) return; // honeypot
    if (!form.company.trim()) return setError('Please enter your company name.');
    if (!form.name.trim()) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError('Please enter your work email.');
    if (form.phone.replace(/\D/g, '').length < 8) return setError('Please enter a phone or WhatsApp number.');
    if (!form.people) return setError('Please choose how many people need housing.');

    const fields = {
      company: form.company.trim(),
      name: form.name.trim(),
      role: form.role,
      email: form.email.trim(),
      phone: form.phone.trim(),
      people_to_house: form.people,
      who_is_moving: form.who.join(', ') || 'Not specified',
      home_size: form.size,
      office_location: form.office || 'Not specified',
      move_in: form.movein || 'Not specified',
      length_of_stay: form.stay || 'Not specified',
      languages_or_needs: form.languages.trim() || 'None given',
      company_gstin: form.gstin.trim() || 'Not given',
      notes: form.notes.trim() || 'None',
    };

    setSending(true);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Corporate housing quote request: ${fields.company} (${fields.people_to_house} people)`,
          _template: 'table',
          _captcha: 'false',
          _replyto: fields.email,
          enquiry_type: 'Corporate quote request (HR / company)',
          ...fields,
          page: window.location.href,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error('send failed');
      setDone(true);
      setForm(EMPTY);
    } catch {
      setError(`Sorry, that didn't go through. Please WhatsApp us on ${WHATSAPP_DISPLAY} or call ${CALL_DISPLAY}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <HrPageShell
      page={page}
      eyebrow="For HR, admin & procurement teams"
      h1="Request a Corporate Housing Quote"
      lead="Housing employees in Gurgaon, Noida or Greater Noida? Tell us who is coming, when and where they will work. We reply with furnished 3–5 BHK homes and villas that fit, and a monthly quote addressed to your company."
      waText="Hello, I'd like a corporate housing quote for our employees."
      related={[
        { text: 'How it works for HR teams', href: '/how-it-works-for-hr' },
        { text: 'Company lease apartments', href: '/company-lease-apartments-delhi-ncr' },
        { text: 'Employee accommodation policy template', href: HR_POLICY_PATH },
        { text: 'Hotel vs serviced home cost calculator', href: HR_CALCULATOR_PATH },
        { text: 'Corporate housing in Gurgaon', href: '/gurugram-corporate-housing' },
      ]}
    >
      <div className="hrt-wrap">
        <div className="hrt-grid">
          <div className="hrt-card" id="quote-form">
            {done ? (
              <div className="hrt-done" role="status">
                <h2>Thank you, we have your requirement</h2>
                <p>We will reply by email or WhatsApp with the homes that fit and a quote for your company. If the move is urgent, message us on WhatsApp as well.</p>
                <div className="rsp-cta">
                  <a className="rsp-btn rsp-btn-wa" href={whatsappUrl('Hello, I just sent a corporate housing quote request on your website.')} target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp aria-hidden="true" /> WhatsApp us
                  </a>
                </div>
              </div>
            ) : (
              <>
                <h2>Your requirement</h2>
                <p>Takes about two minutes. Fields marked * are needed; the rest help us send a better shortlist.</p>
                <form className="hrt-form" onSubmit={submit} noValidate>
                  <div className="hrt-row">
                    <div className="hrt-field">
                      <label htmlFor="q-company">Company *</label>
                      <input id="q-company" value={form.company} onChange={set('company')} autoComplete="organization" required />
                    </div>
                    <div className="hrt-field">
                      <label htmlFor="q-role">Your role</label>
                      <select id="q-role" value={form.role} onChange={set('role')}>
                        {ROLES.map((r) => <option key={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="hrt-row">
                    <div className="hrt-field">
                      <label htmlFor="q-name">Your name *</label>
                      <input id="q-name" value={form.name} onChange={set('name')} autoComplete="name" required />
                    </div>
                    <div className="hrt-field">
                      <label htmlFor="q-email">Work email *</label>
                      <input id="q-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" required />
                    </div>
                  </div>
                  <div className="hrt-row">
                    <div className="hrt-field">
                      <label htmlFor="q-phone">Phone / WhatsApp *</label>
                      <input id="q-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" required />
                    </div>
                    <div className="hrt-field">
                      <label htmlFor="q-people">People to house *</label>
                      <select id="q-people" value={form.people} onChange={set('people')} required>
                        <option value="">Choose…</option>
                        {PEOPLE.map((p) => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="hrt-field" role="group" aria-labelledby="q-who">
                    <span className="hrt-legend" id="q-who">Who is moving? <small>(pick any)</small></span>
                    <div className="hrt-chips">
                      {WHO.map((w) => (
                        <button type="button" key={w} className="hrt-chip" aria-pressed={form.who.includes(w)} onClick={() => toggleWho(w)}>{w}</button>
                      ))}
                    </div>
                  </div>

                  <div className="hrt-row">
                    <div className="hrt-field">
                      <label htmlFor="q-office">Where will they work?</label>
                      <select id="q-office" value={form.office} onChange={set('office')}>
                        <option value="">Choose…</option>
                        {OFFICES.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div className="hrt-field">
                      <label htmlFor="q-size">Home size</label>
                      <select id="q-size" value={form.size} onChange={set('size')}>
                        {HOME_SIZE.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="hrt-row">
                    <div className="hrt-field">
                      <label htmlFor="q-movein">Move-in date</label>
                      <input id="q-movein" type="date" value={form.movein} onChange={set('movein')} />
                    </div>
                    <div className="hrt-field">
                      <label htmlFor="q-stay">Length of stay</label>
                      <select id="q-stay" value={form.stay} onChange={set('stay')}>
                        <option value="">Choose…</option>
                        {STAY.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="hrt-row">
                    <div className="hrt-field">
                      <label htmlFor="q-lang">Nationality, language or other needs <small>(optional)</small></label>
                      <input id="q-lang" value={form.languages} onChange={set('languages')} placeholder="e.g. Japanese family, needs a school nearby" />
                    </div>
                    <div className="hrt-field">
                      <label htmlFor="q-gstin">Company GSTIN <small>(optional, for the invoice)</small></label>
                      <input id="q-gstin" value={form.gstin} onChange={set('gstin')} />
                    </div>
                  </div>
                  <div className="hrt-field">
                    <label htmlFor="q-notes">Anything else? <small>(budget, vendor registration, pets, parking…)</small></label>
                    <textarea id="q-notes" value={form.notes} onChange={set('notes')} />
                  </div>
                  <input type="text" name="website" value={form.website} onChange={set('website')} className="hrt-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                  {error && <p className="hrt-error" role="alert">{error}</p>}
                  <button type="submit" className="rsp-btn rsp-btn-gold hrt-submit" disabled={sending}>
                    {sending ? 'Sending…' : <>Request my quote <FaArrowRight aria-hidden="true" /></>}
                  </button>
                  <p className="hrt-note">Free, with no commitment. We use these details only to reply to your request.</p>
                </form>
              </>
            )}
          </div>

          <aside className="hrt-aside">
            <div className="hrt-card">
              <h3>What happens next</h3>
              <ol>{NEXT.map((t) => <li key={t}>{t}</li>)}</ol>
            </div>
            <div className="hrt-card">
              <h3>What your company gets</h3>
              <ul>
                <li>An entire furnished 3–5 BHK home or villa, not a hotel room or a shared flat</li>
                <li>One company lease; the employee never signs a lease or pays a deposit</li>
                <li>One GST invoice to the company every month</li>
                <li>30-day minimum, then month by month</li>
                <li>Housekeeping, Wi-Fi, power backup, utilities and maintenance</li>
                <li>One contact for the whole stay</li>
              </ul>
            </div>
            <div className="hrt-card">
              <h3>Planning a policy or a budget?</h3>
              <ul>
                <li><Link to={HR_POLICY_PATH}>Free accommodation policy template</Link></li>
                <li><Link to={HR_CALCULATOR_PATH}>Hotel vs serviced home cost calculator</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </HrPageShell>
  );
}
