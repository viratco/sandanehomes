import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../SEO';
import Header from '../Header';
import SubpageNav from '../SubpageNav';
import Footer from '../Footer';
import './SandaneHomes.css';
import { getCatarinaPage, catarinaPages } from '../../data/catarinaPages';
import CatarinaBookingForm, { CATARINA_FORM_ID } from '../CatarinaBookingForm';
import CatarinaSeasonStrip from '../CatarinaSeasonStrip';
import { CATARINA_PATH, CATARINA_GLANCE, catarinaPhoto, catarinaPhotoAlt, catarinaSized, catarinaSrcSet } from '../../data/catarina';
import {
    FaBirthdayCake, FaHeart, FaGlassCheers, FaCocktail, FaGift, FaTree, FaFilm, FaBed, FaHome, FaSun, FaUsers,
    FaPaw, FaLaptop, FaMoon, FaCamera, FaRing, FaPrayingHands, FaBriefcase, FaLeaf, FaUtensils, FaCar, FaBolt,
    FaWifi, FaArrowRight, FaBaby, FaFire, FaCrown,
} from 'react-icons/fa';

// One Catarina page per search intent (parties, staycations, events & shoots), in the same design
// as the Catarina villa page. Content lives in src/data/catarinaPages.js; generate-seo.js reads the
// same file for titles, FAQ / breadcrumb structured data and the sitemap.
const ICONS = {
    FaBirthdayCake, FaHeart, FaGlassCheers, FaCocktail, FaGift, FaTree, FaFilm, FaBed, FaHome, FaSun, FaUsers,
    FaPaw, FaLaptop, FaMoon, FaCamera, FaRing, FaPrayingHands, FaBriefcase, FaLeaf, FaUtensils, FaCar, FaBolt, FaWifi,
    FaBaby, FaFire, FaCrown,
};

const prose = { fontSize: '17px', color: '#444', lineHeight: 1.8, margin: '0 0 18px' };

const CatarinaTopicPage = ({ slug }) => {
    const page = getCatarinaPage(slug);
    const hero = catarinaPhoto(page.heroPhoto);
    const others = catarinaPages.filter((p) => p.slug !== slug);

    return (
        <div className="sandane-homes-page">
            <SEO
                title={page.metaTitle}
                description={page.metaDescription}
                canonical={`https://www.sandanehomes.com${page.path}`}
                ogImage={`https://www.sandanehomes.com${hero.src}`}
            />
            <Header showTopBar={false} />
            <SubpageNav />
            <CatarinaSeasonStrip />

            {/* Hero */}
            <div className="sandane-hero-split">
                <div className="sandane-hero-text">
                    <h1 className="sandane-hero-title" style={{ marginTop: '-48px' }}>
                        <span style={{ display: 'block', fontFamily: "'Montserrat', sans-serif", fontSize: '12px', letterSpacing: '1.5px', lineHeight: 1.6, textTransform: 'uppercase', color: '#8B7355', fontWeight: 600, marginBottom: '12px' }}>
                            {page.h1.top} · Sushant Lok 3
                        </span>
                        {page.h1.main}<br />
                        <span style={{ fontSize: '32px', fontWeight: '400' }}>{page.h1.sub}</span>
                    </h1>
                </div>

                <div className="sandane-hero-image">
                    <img
                        src={catarinaSized(hero, 1200)}
                        srcSet={catarinaSrcSet(hero)}
                        sizes="(max-width: 900px) 100vw, 50vw"
                        alt={catarinaPhotoAlt(hero)}
                        className="sandane-hero-img-el"
                        width="2000"
                        height="1500"
                        fetchpriority="high"
                    />
                </div>

                <div className="sandane-stats-bar">
                    <div className="stat-item">
                        <span className="stat-number">{page.stat.number}</span>
                        <div className="stat-label">{page.stat.label}</div>
                    </div>
                </div>

                <div className="sandane-floating-buttons">
                    <button className="btn-book" onClick={() => document.getElementById(CATARINA_FORM_ID)?.scrollIntoView({ behavior: 'smooth' })}>
                        Book Now
                    </button>
                    <Link to={CATARINA_PATH} className="btn-contact" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
                        See the Villa
                    </Link>
                </div>
            </div>

            <CatarinaBookingForm defaultPlan={page.formPlan} heading={page.formHeading} />
            {page.formPlan === 'party' && (<>
            <p style={{ textAlign: 'center', margin: '0 auto', padding: '18px 20px 0', fontSize: '15px', color: '#5A4636', fontFamily: "'Montserrat', sans-serif" }}>
                Already booked a party at Catarina? <Link to="/catarina/party-invite-maker" style={{ color: '#8B5E34', fontWeight: 700 }}>Make your guests a free WhatsApp invite →</Link>
            </p>
            </>)}

            {/* Intro */}
            <div className="sandane-rooms-section">
                <h4 className="section-subtitle">{page.intro.eyebrow}</h4>
                <h2 className="section-title" dangerouslySetInnerHTML={{ __html: page.intro.title }} />
                <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'left' }}>
                    {page.intro.paragraphs.map((p) => <p key={p.slice(0, 40)} style={prose}>{p}</p>)}

                    {/* Short, quotable facts (the same on every Catarina page) for searchers and AI answers. */}
                    <section aria-labelledby="catarina-glance" style={{ margin: '30px 0 26px', padding: '24px 26px 10px', backgroundColor: '#FAF7F1', border: '1px solid #E6E1D7', borderRadius: '16px' }}>
                        <h3 id="catarina-glance" style={{ fontFamily: 'Playfair Display, serif', fontSize: '22px', color: '#1A3C34', margin: '0 0 8px' }}>Catarina at a glance</h3>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px', color: '#444' }}>
                            <tbody>
                                {CATARINA_GLANCE.map(([label, value]) => (
                                    <tr key={label} style={{ borderBottom: '1px solid #ECE6DA' }}>
                                        <th scope="row" style={{ textAlign: 'left', padding: '10px 14px 10px 0', fontWeight: 600, color: '#1A3C34', width: '34%', verticalAlign: 'top' }}>{label}</th>
                                        <td style={{ padding: '10px 0' }}>{value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                    <p style={prose}>
                        See every room, the key facts and long-stay terms on the <Link to={CATARINA_PATH} style={{ color: '#8B7355', fontWeight: 600 }}>Catarina villa page</Link>.
                    </p>
                </div>
            </div>

            {/* Occasions */}
            <div className="sandane-services-section">
                <h2 className="section-title">Perfect For</h2>
                <div style={{ maxWidth: '1150px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '22px', textAlign: 'left' }}>
                    {page.occasions.map(([icon, title, text, to]) => {
                        const Icon = ICONS[icon];
                        // An optional fourth item links the card to that occasion's own page.
                        return (
                            <div key={title} style={{ backgroundColor: '#fff', borderRadius: '14px', padding: '26px 24px', boxShadow: '0 6px 24px rgba(0,0,0,0.05)' }}>
                                <Icon size={26} color="#8B7355" />
                                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', color: '#1A3C34', margin: '14px 0 8px' }}>
                                    {to ? <Link to={to} style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid #C5A572' }}>{title}</Link> : title}
                                </h3>
                                <p style={{ fontSize: '15px', color: '#555', lineHeight: 1.6, margin: 0 }}>{text}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Photos */}
            <div className="sandane-rooms-section">
                <h4 className="section-subtitle">Inside Catarina</h4>
                <h2 className="section-title">The Spaces</h2>
                <div className="rooms-grid rooms-grid-3">
                    {page.photos.map((key) => {
                        const photo = catarinaPhoto(key);
                        return (
                            <div key={key} className="room-card">
                                <div className="room-image-container">
                                    <img
                                        src={catarinaSized(photo, 800)}
                                        srcSet={catarinaSrcSet(photo)}
                                        sizes="(max-width: 768px) 100vw, 400px"
                                        alt={catarinaPhotoAlt(photo)}
                                        className="room-image"
                                        loading="lazy"
                                        width="600"
                                        height="450"
                                    />
                                </div>
                                <h3 className="room-title">{photo.title}</h3>
                                <p className="room-desc">{photo.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Highlights */}
            <div className="sandane-services-section">
                <h2 className="section-title">What You Get</h2>
                <div className="services-grid">
                    {page.highlights.map(([icon, text]) => {
                        const Icon = ICONS[icon];
                        return (
                            <div key={text} className="service-card">
                                <Icon size={40} className="service-icon" />
                                <p className="service-desc">{text}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* FAQs: the same text as the FAQPage structured data */}
            <div className="sandane-rooms-section">
                <h4 className="section-subtitle">Questions</h4>
                <h2 className="section-title">Before You Book</h2>
                <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'left' }}>
                    {page.faqs.map((faq) => (
                        <details key={faq.question} style={{ borderBottom: '1px solid #E6E1D7', padding: '18px 0' }}>
                            <summary style={{ cursor: 'pointer', fontFamily: 'Playfair Display, serif', fontSize: '19px', color: '#1A3C34' }}>
                                {faq.question}
                            </summary>
                            <p style={{ color: '#555', fontSize: '16px', lineHeight: 1.7, margin: '12px 0 0' }}>{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </div>

            {/* Planning guides on the blog */}
            {page.guides && (
                <div className="sandane-rooms-section" style={{ paddingTop: 0 }}>
                    <h4 className="section-subtitle">Planning Guides</h4>
                    <ul style={{ maxWidth: '820px', margin: '0 auto', padding: 0, listStyle: 'none', textAlign: 'left' }}>
                        {page.guides.map(([guideSlug, title]) => (
                            <li key={guideSlug} style={{ padding: '8px 0', fontSize: '16px' }}>
                                <Link to={`/blog/${guideSlug}`} style={{ color: '#1A3C34', textDecoration: 'none', borderBottom: '1px solid #C5A572' }}>{title}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* More ways to book Catarina */}
            <div className="sandane-rooms-section" style={{ paddingTop: 0 }}>
                <h4 className="section-subtitle">Also at Catarina</h4>
                <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                    {[...others.map((p) => [p.path, `${p.h1.main} ${p.h1.sub}`]), [CATARINA_PATH, 'The villa & long stays']].map(([to, label]) => (
                        <Link key={to} to={to} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 22px', border: '1px solid #E6E1D7', borderRadius: '12px', color: '#1A3C34', textDecoration: 'none', fontWeight: 600 }}>
                            {label} <FaArrowRight size={12} color="#8B7355" />
                        </Link>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default CatarinaTopicPage;
