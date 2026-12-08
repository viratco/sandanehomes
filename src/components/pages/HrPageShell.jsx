import React from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaArrowRight, FaPhone } from 'react-icons/fa6';
import SEO from '../SEO';
import Header from '../Header';
import Footer from '../Footer';
import ResidencesLeadPopup from '../ResidencesLeadPopup';
import AreaResidenceLinks from '../AreaResidenceLinks';
import { whatsappUrl, CALL_NUMBER, CALL_DISPLAY, showCallHelp } from '../../utils/contact';
import { HR_QUOTE_PATH } from '../../data/hrToolPages';
import imgHero from '../../assets/gurugram-green-meadows-sector-27.webp';
import './ResidenceSearchPage.css';
import './HrTools.css';

const BASE_URL = 'https://www.sandanehomes.com';

// Shared layout for the pages written for HR and admin teams (quote form, policy template,
// cost calculator): hero, page content, FAQ, related links and the closing call to action.
export default function HrPageShell({ page, eyebrow, h1, lead, heroCta, related = [], waText, children }) {
  const { path, crumb, faqs = [] } = page;
  return (
    <div className="rsp-page">
      <SEO
        title={page.title}
        description={page.description}
        canonical={`${BASE_URL}${path}`}
        ogImage={`${BASE_URL}/residences-og.jpg`}
        schema={page.schemas}
      />
      <Header showTopBar={false} />

      <section className="rsp-hero">
        <div className="rsp-hero-bg" style={{ backgroundImage: `url(${imgHero})` }} aria-hidden="true" />
        <div className="rsp-hero-inner">
          <nav className="rsp-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span>
            <Link to="/residences">Residences</Link><span>/</span>
            <span>{crumb}</span>
          </nav>
          <span className="rsp-eyebrow">{eyebrow}</span>
          <h1>{h1}</h1>
          <p className="rsp-lead">{lead}</p>
          {heroCta}
        </div>
      </section>

      {children}

      {faqs.length > 0 && (
        <section className="rsp-faq">
          <h2>Questions HR teams ask</h2>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
      )}

      {related.length > 0 && (
        <section className="rsp-related">
          <h2>Related</h2>
          <ul>
            {related.map((r) => (
              <li key={r.href}><Link to={r.href}>{r.text} <FaArrowRight aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </section>
      )}

      <AreaResidenceLinks area="gurugram" current={path} />

      <section className="rsp-final">
        <h2>Housing someone in Gurgaon or Delhi NCR?</h2>
        <p>Tell us who is coming, when, and where they will work. We reply with the homes that fit and a quote for your company.</p>
        <div className="rsp-cta">
          {path !== HR_QUOTE_PATH && (
            <Link className="rsp-btn rsp-btn-gold" to={HR_QUOTE_PATH}>
              Request a company quote <FaArrowRight aria-hidden="true" />
            </Link>
          )}
          <a className="rsp-btn rsp-btn-wa" href={whatsappUrl(waText)} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp aria-hidden="true" /> WhatsApp
          </a>
          <a className="rsp-btn rsp-btn-line" href={`tel:+${CALL_NUMBER}`} onClick={showCallHelp}>
            <FaPhone aria-hidden="true" /> {CALL_DISPLAY}
          </a>
        </div>
      </section>

      <Footer />
      {/* Not on the quote page: the popup would cover the form people came to fill in. */}
      {path !== HR_QUOTE_PATH && <ResidencesLeadPopup />}
    </div>
  );
}
