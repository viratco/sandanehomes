import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCopy, FaPrint, FaArrowRight } from 'react-icons/fa6';
import HrPageShell from './HrPageShell';
import { getHrToolPage, HR_POLICY_PATH, HR_QUOTE_PATH, HR_CALCULATOR_PATH } from '../../data/hrToolPages';

// A free employee / expat accommodation policy template that HR teams can copy or print.
// Parts in [brackets] are for the company to fill in. No tax or legal advice.
const POLICY = [
  {
    h: '1. Purpose',
    p: ['This policy sets out how [Company name] provides accommodation for employees who relocate, are posted to [City], or travel for long assignments. It aims to house employees safely and comfortably, close to where they work, at a cost the company can plan for.'],
  },
  {
    h: '2. Who it applies to',
    list: [
      'Employees relocating from another city or country to [City]',
      'Expatriate employees on postings of [X] months or more',
      'Employees on project or training assignments of more than [X] weeks',
      'New joiners who need temporary accommodation while they find a home',
    ],
  },
  {
    h: '3. What each employee is entitled to',
    p: ['The size of home depends on grade and family size:'],
    list: [
      'Single employee or couple: [1–2 BHK / a room in a shared company home / 3 BHK shared with up to [X] colleagues]',
      'Family with one or two children: [3 BHK]',
      'Larger family, or senior leadership: [4 BHK / 5 BHK or villa]',
      'Every home is fully furnished, with a kitchen, Wi-Fi, power backup and regular housekeeping.',
    ],
  },
  {
    h: '4. How long the company pays',
    list: [
      'Temporary accommodation for new joiners and relocations: up to [X] days from the date of arrival',
      'Postings and long assignments: for the length of the posting, reviewed every [X] months',
      'Extensions need approval from [HR head / business head]',
    ],
  },
  {
    h: '5. Location',
    p: ['Accommodation should be within [X] km or [X] minutes of the employee\'s place of work, in a safe residential area with access to [schools / hospitals / public transport] where the employee has a family.'],
  },
  {
    h: '6. How accommodation is booked',
    list: [
      'The employee\'s manager or HR raises a request with the dates, family size and place of work',
      'HR books the accommodation with an approved provider; employees do not book on their own unless HR agrees in writing',
      'The lease is in the company\'s name. The employee is the occupant and does not sign the lease or pay a deposit',
      'The provider invoices the company directly every month',
    ],
  },
  {
    h: '7. What the company pays for, and what the employee pays for',
    p: ['The company pays for: [rent, housekeeping, maintenance, utilities, Wi-Fi, furnishing].'],
    list: [
      'The employee pays for: [food, personal phone, extra services, any damage beyond normal wear and tear]',
      'If the employee chooses a larger home than their entitlement: [the employee pays the difference / not allowed]',
    ],
  },
  {
    h: '8. Guests and family visits',
    p: ['Family members named at the time of booking may stay throughout. Other guests may stay for up to [X] nights at a time, with notice to [HR / the provider]. Accommodation must not be sublet or used for any business other than the company\'s.'],
  },
  {
    h: '9. Conduct and care of the home',
    list: [
      'Employees look after the home and follow the building or society rules',
      'Faults are reported to the provider straight away',
      'Smoking, pets and parties follow [the company\'s rules / the provider\'s house rules]',
    ],
  },
  {
    h: '10. Leaving the accommodation',
    list: [
      'HR gives the provider [X] days\' notice when a posting ends',
      'The employee hands back keys and access cards on the agreed date',
      'The provider and HR check the home together; any damage is handled under section 7',
      'Where postings rotate, the same home can pass to the next employee',
    ],
  },
  {
    h: '11. Tax',
    p: ['How company-provided accommodation is treated for tax depends on the company and the employee. [Add the clause agreed with your tax adviser.]'],
  },
  {
    h: '12. Review',
    p: ['This policy is owned by [HR head] and reviewed every [12] months. Approved by [name, designation] on [date].'],
  },
];

const toPlainText = () => [
  'EMPLOYEE ACCOMMODATION POLICY — [Company name]',
  '',
  ...POLICY.flatMap((s) => [s.h, ...(s.p || []), ...(s.list || []).map((l) => `• ${l}`), '']),
  'Template from Residences by Sandane Homes: https://www.sandanehomes.com' + HR_POLICY_PATH,
].join('\n');

// Shows the [blanks] highlighted so they are easy to spot.
const withBlanks = (text) => text.split(/(\[[^\]]+\])/g).map((part, i) => (
  part.startsWith('[') ? <mark key={i}>{part}</mark> : <React.Fragment key={i}>{part}</React.Fragment>
));

export default function AccommodationPolicyTemplate() {
  const page = getHrToolPage(HR_POLICY_PATH);
  const [copied, setCopied] = useState('');
  const timer = useRef(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(toPlainText());
      setCopied('Copied. Paste it into Word or Google Docs.');
    } catch {
      setCopied('Copy didn\'t work here. Select the text below and copy it.');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(''), 4000);
  };

  return (
    <HrPageShell
      page={page}
      eyebrow="Free template for HR teams"
      h1="Employee Accommodation Policy Template"
      lead="A ready-to-edit policy for housing relocating employees, expats and project teams in India. Copy it into Word or Google Docs, fill in the parts in brackets, and it is yours."
      waText="Hello, we are setting up an employee accommodation policy and need homes that fit it."
      heroCta={(
        <div className="rsp-cta">
          <a className="rsp-btn rsp-btn-gold" href="#template">Use the template <FaArrowRight aria-hidden="true" /></a>
        </div>
      )}
      related={[
        { text: 'Request a corporate housing quote', href: HR_QUOTE_PATH },
        { text: 'Hotel vs serviced home cost calculator', href: HR_CALCULATOR_PATH },
        { text: 'Guide for HR: housing expat employees', href: '/expat-employee-housing-guide-gurgaon' },
        { text: 'Temporary housing for relocating employees', href: '/temporary-housing-relocating-employees-gurgaon' },
        { text: 'How it works for HR teams', href: '/how-it-works-for-hr' },
      ]}
    >
      <div className="hrt-wrap">
        <div className="hrt-grid">
          <article className="hrt-card" id="template">
            <div className="hrt-tools hrt-print-hide">
              <button type="button" className="hrt-tool" onClick={copy}><FaCopy aria-hidden="true" /> Copy the template</button>
              <button type="button" className="hrt-tool" onClick={() => window.print()}><FaPrint aria-hidden="true" /> Print or save as PDF</button>
            </div>
            {copied && <p className="hrt-note hrt-print-hide" role="status" style={{ marginBottom: 14 }}>{copied}</p>}
            <div className="hrt-policy">
              <h2>Employee Accommodation Policy — {withBlanks('[Company name]')}</h2>
              {POLICY.map((s) => (
                <section key={s.h}>
                  <h3>{s.h}</h3>
                  {(s.p || []).map((t) => <p key={t}>{withBlanks(t)}</p>)}
                  {s.list && <ul>{s.list.map((t) => <li key={t}>{withBlanks(t)}</li>)}</ul>}
                </section>
              ))}
            </div>
          </article>

          <aside className="hrt-aside hrt-print-hide">
            <div className="hrt-card">
              <h3>How to use it</h3>
              <ol>
                <li>Copy the template into Word or Google Docs</li>
                <li>Fill in every part in brackets</li>
                <li>Delete what doesn&apos;t apply to your company</li>
                <li>Have HR, finance and your tax adviser approve it</li>
              </ol>
            </div>
            <div className="hrt-card">
              <h3>Need homes that fit your policy?</h3>
              <p style={{ margin: '0 0 14px', fontSize: 15, lineHeight: 1.6, color: '#4A3A2D' }}>
                We find, lease, furnish and manage entire 3–5 BHK homes and villas in Gurgaon, Noida and Greater Noida, leased to your company with one monthly GST invoice.
              </p>
              <Link className="rsp-btn rsp-btn-gold" to={HR_QUOTE_PATH} style={{ fontSize: 14.5, padding: '12px 22px' }}>
                Request a quote <FaArrowRight aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </HrPageShell>
  );
}
