import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../SEO';
import EntireHomeStrip from '../EntireHomeStrip';
import Header from '../Header';
import Footer from '../Footer';
import { getLandingPage } from '../../data/landingPages';
import { FaWhatsapp, FaArrowRight, FaCalendarAlt, FaEnvelope } from 'react-icons/fa';
import './SandaneHomes.css'; // Leverage existing premium styles
import { isGurugramResidence, gurugramResidences, residenceSqftLabel, gurugramResidenceSchema, GURUGRAM_HUB_PATH } from '../../data/gurugramResidences';
import { GurugramResidenceCard } from '../GurugramResidencesSection';
import AreaResidenceLinks from '../AreaResidenceLinks';
import { GREATER_NOIDA_HUB_PATH, GREATER_NOIDA_HUB_NAME, GREATER_NOIDA_LINKS, isUnderGreaterNoidaHub, greaterNoidaBreadcrumb } from '../../data/greaterNoidaResidences';

// Import high-quality property images for split hero
import imgAnsal from '../../assets/IMG_7257.jpg';
import imgGodrej from '../../assets/IMG_7272.jpg';
import imgJaypee from '../../assets/IMG_7278.jpg';
import imgFurnished from '../../assets/IMG_6221.jpg';
import imgCorporate from '../../assets/IMG_6094.jpg';
import imgLongStay from '../../assets/IMG_0586.jpg';
import imgExpo from '../../assets/IMG_0609.jpg';
import imgJapanese from '../../assets/IMG_3547.JPG';
import imgExpat from '../../assets/IMG_4015.JPG';
import imgCorporateAcc from '../../assets/IMG_4019.JPG';
import imgRelocation from '../../assets/IMG_6108.jpg';
import imgEngineers from '../../assets/IMG_6234.jpg';
import imgVilla from '../../assets/glam_main.jpg';
import imgBuildingHero from '../../assets/building-partner-hero.jpg';
import imgLivingRoom from '../../assets/livingroom.jpeg';
// Photos of the homes we run in Gurugram (same ones as the residence cards)
import imgElevate from '../../assets/gurugram-elevate-sector-58.webp';
import imgGreenMeadows from '../../assets/gurugram-green-meadows-sector-27.webp';
import imgSushantLokB from '../../assets/gurugram-sushant-lok-block-a.webp';
import imgCatarina from '../../assets/gurugram-catarina-villa-sushant-lok-3.webp';

const getHeroImage = (slug) => {
    switch (slug) {
        case 'dlf-park-place-sector-54-gurgaon':
            return imgLivingRoom;
        case 'elevate-hines-sector-58-gurgaon':
            return imgElevate;
        case 'the-grand-arch-sector-58-gurgaon':
            return imgVilla;
        case 'emaar-digi-homes-sector-62-gurgaon':
            return imgBuildingHero;
        case 'm3m-heights-sector-65-gurgaon':
            return imgLivingRoom;
        case 'm3m-golfestate-sector-65-gurgaon':
            return imgJaypee;
        case 'green-meadows-sector-27-gurgaon':
            return imgGreenMeadows;
        case 'sushant-lok-block-a-sector-27-gurgaon':
            return imgSushantLokB;
        case 'catarina-villa-sushant-lok-3-gurgaon':
            return imgCatarina;
        case 'dlf-phase-4-sector-27-gurgaon':
        case 'green-avenue-sector-27-gurgaon':
            return imgFurnished;
        case 'serviced-apartments-ansal-golf-links':
            return imgAnsal;
        case 'serviced-apartments-godrej-golf-link':
            return imgGodrej;
        case 'serviced-apartments-jaypee-greens':
            return imgJaypee;
        case 'furnished-apartments-greater-noida':
            return imgFurnished;
        case 'corporate-housing-greater-noida':
            return imgCorporate;
        case 'long-stay-apartments-greater-noida':
            return imgLongStay;
        case 'apartments-near-india-expo-centre':
            return imgExpo;
        case 'japanese-expat-housing-greater-noida':
            return imgJapanese;
        case 'expat-housing-delhi-ncr':
            return imgExpat;
        case 'corporate-accommodation-noida':
            return imgCorporateAcc;
        case 'relocation-housing-noida':
            return imgRelocation;
        case 'accommodation-visiting-engineers-noida':
            return imgEngineers;
        case 'luxury-villa-rental-greater-noida':
            return imgVilla;
        default:
            return imgCorporate;
    }
};

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    return (
        <div style={{ borderBottom: '1px solid #e0e0e0', padding: '22px 0', cursor: 'pointer' }} onClick={() => setIsOpen(!isOpen)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '17px', color: '#1A3C34', margin: 0, fontWeight: '600', paddingRight: '20px', fontFamily: 'Playfair Display, serif', lineHeight: 1.4 }}>
                    {question}
                </h3>
                <span style={{ color: '#1A3C34', fontSize: '18px' }}>{isOpen ? '−' : '+'}</span>
            </div>
            <div hidden={!isOpen} style={{ marginTop: '14px', color: '#555', fontSize: '15px', lineHeight: '1.8', fontFamily: 'Montserrat, sans-serif' }}>
                    {answer}
                </div>
        </div>
    );
};

const LandingPage = ({ slug: propSlug }) => {
    // Can support either prop injection or URL params
    const { slug: paramSlug } = useParams();
    const slug = propSlug || paramSlug;
    const page = getLandingPage(slug);

    if (!page) {
        return (
            <div className="not-found-page" style={{ padding: '100px 20px', textAlign: 'center', fontFamily: 'Montserrat, sans-serif' }}>
                <Header showTopBar={false} />
                <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#1A3C34', fontSize: '36px', marginTop: '50px' }}>Page Not Found</h1>
                <p style={{ color: '#555', margin: '20px 0 30px' }}>The requested landing page could not be located.</p>
                <Link to="/" style={{ display: 'inline-block', backgroundColor: '#1A3C34', color: 'white', padding: '12px 30px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold' }}>Back to Home</Link>
                <Footer />
            </div>
        );
    }

    const PHONE = "919711722273";

    // Setup SEO schemas dynamically based on content
    const isGurgaon = /gurgaon|gurugram/.test(page.slug);
    const isOperatedGurugramResidence = isGurugramResidence(page.slug);
    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "ApartmentComplex",
        "name": page.h1,
        "description": page.metaDescription,
        "url": page.canonical,
        "telephone": `+${PHONE}`,
        "address": {
            "@type": "PostalAddress",
            "addressLocality": isGurgaon ? "Gurugram" : "Greater Noida",
            "addressRegion": isGurgaon ? "Haryana" : "Uttar Pradesh",
            "addressCountry": "IN"
        }
    };

    const faqSchema = page.faqs ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": page.faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    } : null;

    const breadcrumbSchema = isOperatedGurugramResidence ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sandanehomes.com/" },
            { "@type": "ListItem", "position": 2, "name": "Residences by Sandane Homes", "item": "https://www.sandanehomes.com/residences" },
            { "@type": "ListItem", "position": 3, "name": "Gurgaon", "item": `https://www.sandanehomes.com${GURUGRAM_HUB_PATH}` },
            { "@type": "ListItem", "position": 4, "name": page.h1, "item": page.canonical }
        ]
    } : null;

    // Greater Noida & Noida pages sit under the Greater Noida hub and link to their neighbours.
    const pagePath = `/${page.slug}`;
    const inGreaterNoida = !isGurgaon && GREATER_NOIDA_LINKS.some(([p]) => p === pagePath);
    const underGreaterNoidaHub = isUnderGreaterNoidaHub(pagePath);
    const crumbName = GREATER_NOIDA_LINKS.find(([p]) => p === pagePath)?.[1] || page.h1;
    const greaterNoidaCrumbs = underGreaterNoidaHub ? greaterNoidaBreadcrumb(pagePath, crumbName) : null;

    const schemas = [organizationSchema, faqSchema, breadcrumbSchema || greaterNoidaCrumbs].filter(Boolean);

    // Size and bedroom facts for the "entire homes, not hotel rooms" strip:
    // real figures for the Gurugram homes we run, the usual range for Greater
    // Noida, and no figures where a page lists its own units below.
    const operatedResidence = gurugramResidences.find(r => r.slug === page.slug);
    // Real size and bedroom count in the page's structured data for homes we run.
    if (operatedResidence) organizationSchema.containsPlace = [gurugramResidenceSchema(operatedResidence)];
    const stripProps = operatedResidence
        ? { size: residenceSqftLabel(operatedResidence), bedrooms: `${operatedResidence.bedrooms} bedrooms`, city: 'Gurugram' }
        : isGurgaon
            ? { size: null, bedrooms: null, city: 'Gurugram' }
            : {};

    return (
        <div className="sandane-homes-page">
            <SEO
                title={page.metaTitle}
                description={page.metaDescription}
                canonical={page.canonical}
                ogImage="https://www.sandanehomes.com/residences-og.jpg"
                schema={schemas}
            />
            <Header showTopBar={false} />

            {/* Split Hero Section */}
            <div className="sandane-hero-split">
                <div className="sandane-hero-text landing-hero-text" style={{ padding: '80px 8%' }}>
                    {isOperatedGurugramResidence && (
                        <nav aria-label="Breadcrumb" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', fontSize: '13px', marginBottom: '18px' }}>
                            <Link to="/residences" style={{ color: '#8B7355', textDecoration: 'none' }}>Residences</Link>
                            <span style={{ color: '#bbb' }}>›</span>
                            <Link to={GURUGRAM_HUB_PATH} style={{ color: '#8B7355', textDecoration: 'none' }}>Gurgaon</Link>
                            <span style={{ color: '#bbb' }}>›</span>
                            <span style={{ color: '#1A3C34', fontWeight: '600' }}>{gurugramResidences.find(r => r.slug === page.slug)?.name || page.h1}</span>
                        </nav>
                    )}
                    {underGreaterNoidaHub && (
                        <nav aria-label="Breadcrumb" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', fontSize: '13px', marginBottom: '18px' }}>
                            <Link to="/residences" style={{ color: '#8B7355', textDecoration: 'none' }}>Residences</Link>
                            <span style={{ color: '#bbb' }}>›</span>
                            <Link to={GREATER_NOIDA_HUB_PATH} style={{ color: '#8B7355', textDecoration: 'none' }}>{GREATER_NOIDA_HUB_NAME}</Link>
                            <span style={{ color: '#bbb' }}>›</span>
                            <span style={{ color: '#1A3C34', fontWeight: '600' }}>{crumbName}</span>
                        </nav>
                    )}
                    <span style={{ color: '#C5A572', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '15px' }}>
                        Premium Serviced Residences
                    </span>
                    <h1 className="sandane-hero-title" style={{ fontSize: '38px', color: '#1A3C34', fontFamily: 'Playfair Display, serif', lineHeight: '1.25', marginBottom: '20px' }}>
                        {page.h1}
                    </h1>
                    <p style={{ fontSize: '18px', color: '#8B7355', fontStyle: 'italic', marginBottom: '30px', fontFamily: 'Playfair Display, serif' }}>
                        {page.subtitle}
                    </p>
                    <div className="landing-hero-cta" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <a
                            href={`https://wa.me/${PHONE}?text=Hello%20Sandane%20Homes%2C%20I%20am%20interested%20in%20serviced%20apartments%20at%20${page.slug}`}
                            target="_blank" rel="noopener noreferrer"
                            className="btn-primary"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: '#1A3C34', color: 'white', padding: '14px 28px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px' }}
                        >
                            <FaWhatsapp size={20} /> WhatsApp Inquiry
                        </a>
                        <a
                            href={`mailto:residences@sandanehomes.com?subject=Inquiry%20for%20${page.h1}`}
                            className="btn-secondary"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: 'transparent', color: '#1A3C34', border: '2px solid #1A3C34', padding: '12px 26px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px' }}
                        >
                            <FaEnvelope size={16} /> Email Us
                        </a>
                    </div>
                </div>

                {/* Right Side - Image */}
                <div className="sandane-hero-image">
                    <img
                        src={getHeroImage(page.slug)}
                        alt={page.h1}
                        className={`sandane-hero-img-el${isOperatedGurugramResidence ? ' landing-hero-img-center' : ''}`}
                    />
                </div>
            </div>

            <EntireHomeStrip {...stripProps} />

            {/* Property Overview & Specifications Badge */}
            {page.propertyType && (
                <div style={{ backgroundColor: '#FAF8F5', padding: '30px 10%', borderTop: '1px solid #eee', borderBottom: '1px solid #eee' }}>
                    <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', textAlign: 'center' }}>
                        <div style={{ padding: '15px', backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                            <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#8B7355', fontWeight: 'bold', display: 'block' }}>Property Type</span>
                            <strong style={{ fontSize: '15px', color: '#1A3C34', marginTop: '4px', display: 'block' }}>{page.propertyType}</strong>
                        </div>
                        <div style={{ padding: '15px', backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                            <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#8B7355', fontWeight: 'bold', display: 'block' }}>Location</span>
                            <strong style={{ fontSize: '15px', color: '#1A3C34', marginTop: '4px', display: 'block' }}>{page.location}</strong>
                        </div>
                        <div style={{ padding: '15px', backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                            <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#8B7355', fontWeight: 'bold', display: 'block' }}>Transit Access</span>
                            <strong style={{ fontSize: '15px', color: '#1A3C34', marginTop: '4px', display: 'block' }}>{page.access}</strong>
                        </div>
                        <div style={{ padding: '15px', backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                            <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#8B7355', fontWeight: 'bold', display: 'block' }}>Managed By</span>
                            <strong style={{ fontSize: '15px', color: '#C5A572', marginTop: '4px', display: 'block' }}>Sandane Homes</strong>
                        </div>
                    </div>
                </div>
            )}

            {/* Introduction Section */}
            <div style={{ padding: '70px 10%', backgroundColor: '#ffffff', borderTop: '1px solid #eee' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <p style={{ fontSize: '17px', lineHeight: '1.85', color: '#444', fontFamily: 'Montserrat, sans-serif' }}>
                        {page.intro}
                    </p>
                </div>
            </div>

            {/* Verified Units & Pricing Inventory Table */}
            {page.availableUnits && page.availableUnits.length > 0 && (
                <div style={{ padding: '70px 8%', backgroundColor: '#0F172A', color: 'white' }}>
                    <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
                        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                            <span style={{ color: '#C5A572', fontSize: '13px', letterSpacing: '2px', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                Verified Real Estate Portfolio
                            </span>
                            <h2 style={{ fontSize: '32px', fontFamily: 'Playfair Display, serif', color: '#FFFFFF', marginTop: '10px', marginBottom: '10px' }}>
                                Available Serviced Units & Specifications
                            </h2>
                            <p style={{ color: '#94A3B8', fontSize: '15px', maxWidth: '680px', margin: '0 auto' }}>
                                Fully managed by Sandane Homes. All units include periodic maintenance, housekeeping, parking, and corporate mobility support.
                            </p>
                        </div>

                        <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid rgba(197,165,114,0.25)', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontFamily: 'Montserrat, sans-serif', fontSize: '14px' }}>
                                <thead>
                                    <tr style={{ backgroundColor: '#1E293B', color: '#C5A572', borderBottom: '2px solid rgba(197,165,114,0.3)' }}>
                                        <th style={{ padding: '16px 20px', fontWeight: '700' }}>Tower / Unit</th>
                                        <th style={{ padding: '16px 20px', fontWeight: '700' }}>Floor</th>
                                        <th style={{ padding: '16px 20px', fontWeight: '700' }}>Config</th>
                                        <th style={{ padding: '16px 20px', fontWeight: '700' }}>Area</th>
                                        <th style={{ padding: '16px 20px', fontWeight: '700' }}>Furnishing</th>
                                        <th style={{ padding: '16px 20px', fontWeight: '700' }}>Corporate Tariff</th>
                                        <th style={{ padding: '16px 20px', fontWeight: '700' }}>Inquiry</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {page.availableUnits.map((u, i) => {
                                        // Strip exact unit numbers (e.g., 'Tower A-83' -> 'Tower A', 'Floor Unit 6822' -> 'Floor Unit')
                                        const cleanTower = u.tower ? u.tower.replace(/-\d+[A-Za-z]?|\s+\d+[A-Za-z]?/g, '') : 'Luxury Suite';
                                        return (
                                        <tr key={i} style={{ backgroundColor: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                                            <td style={{ padding: '16px 20px', fontWeight: '600', color: '#FFFFFF' }}>{cleanTower}</td>
                                            <td style={{ padding: '16px 20px', color: '#94A3B8' }}>{u.floor}</td>
                                            <td style={{ padding: '16px 20px', color: '#C5A572', fontWeight: '700' }}>{u.bhk}</td>
                                            <td style={{ padding: '16px 20px', color: '#CBD5E1' }}>{u.area}</td>
                                            <td style={{ padding: '16px 20px', color: '#94A3B8' }}>{u.furnishing}</td>
                                            <td style={{ padding: '16px 20px', fontWeight: '600', color: '#C5A572', fontStyle: 'italic' }}>On Request (B2B)</td>
                                            <td style={{ padding: '16px 20px' }}>
                                                <a
                                                    href={`https://wa.me/919711722273?text=Hi%20Sandane%20Homes%2C%20I%20am%20interested%20in%20requesting%20tariff%20for%20${encodeURIComponent(page.h1)}%20-%20${encodeURIComponent(cleanTower)}%20(${encodeURIComponent(u.bhk)})`}
                                                    target="_blank" rel="noopener noreferrer"
                                                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#C5A572', color: '#0F172A', padding: '8px 16px', borderRadius: '20px', textDecoration: 'none', fontWeight: '700', fontSize: '12px' }}
                                                >
                                                    <FaWhatsapp size={14} /> Request Quote
                                                </a>
                                            </td>
                                        </tr>
                                    );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {page.servicesIncluded && (
                            <div style={{ marginTop: '25px', padding: '18px 24px', backgroundColor: '#1E293B', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '15px', fontSize: '13px', color: '#94A3B8' }}>
                                <div><strong style={{ color: '#C5A572' }}>Services Included:</strong> {page.servicesIncluded}</div>
                                <div><strong style={{ color: '#C5A572' }}>Security Deposit:</strong> {page.depositTerms || "2 Months Security + 1 Month Advance"}</div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Why Choose Section */}
            {page.whyChooseItems && (
                <div style={{ padding: '80px 10%', backgroundColor: '#FAF8F5', borderTop: '1px solid #eee' }}>
                    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '30px', color: '#1A3C34', fontFamily: 'Playfair Display, serif', marginBottom: '50px', textAlign: 'center' }}>
                            {page.whyChooseTitle}
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                            {page.whyChooseItems.map((item, i) => (
                                <div key={i} style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #f0f0f0' }}>
                                    <h3 style={{ fontSize: '19px', color: '#1A3C34', fontFamily: 'Playfair Display, serif', marginBottom: '15px', fontWeight: '600' }}>
                                        {item.title}
                                    </h3>
                                    <p style={{ fontSize: '15px', color: '#555', lineHeight: '1.7', fontFamily: 'Montserrat, sans-serif' }}>
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Commute Times Table */}
            {page.commuteTable && (
                <div style={{ padding: '80px 10%', backgroundColor: '#ffffff', borderTop: '1px solid #eee' }}>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '30px', color: '#1A3C34', fontFamily: 'Playfair Display, serif', marginBottom: '40px', textAlign: 'center' }}>
                            Commute Details & Travel Times
                        </h2>
                        <div style={{ overflowX: 'auto', borderRadius: '8px', border: '1px solid #eee' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontFamily: 'Montserrat, sans-serif' }}>
                                <thead>
                                    <tr style={{ backgroundColor: '#1A3C34', color: 'white' }}>
                                        <th style={{ padding: '16px 20px', fontWeight: '600', fontSize: '15px' }}>Destination</th>
                                        <th style={{ padding: '16px 20px', fontWeight: '600', fontSize: '15px' }}>Drive Time / Details</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {page.commuteTable.map((row, i) => (
                                        <tr key={i} style={{ backgroundColor: i % 2 === 0 ? '#FAF8F5' : '#ffffff', borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '16px 20px', fontSize: '15px', color: '#333', fontWeight: '500' }}>{row.destination}</td>
                                            <td style={{ padding: '16px 20px', fontSize: '15px', color: '#555' }}>{row.time}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* Inclusions / What's Included */}
            {page.inclusions && page.inclusions.length > 0 && (
                <div style={{ padding: '80px 10%', backgroundColor: '#FAF8F5', borderTop: '1px solid #eee' }}>
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '30px', color: '#1A3C34', fontFamily: 'Playfair Display, serif', marginBottom: '40px', textAlign: 'center' }}>
                            What's Included
                        </h2>
                        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', listStyle: 'none', padding: 0 }}>
                            {page.inclusions.map((inc, i) => (
                                <li key={i} style={{ display: 'flex', gap: '12px', fontSize: '15px', color: '#444', lineHeight: '1.5', fontFamily: 'Montserrat, sans-serif' }}>
                                    <span style={{ color: '#C5A572', fontWeight: 'bold' }}>✓</span>
                                    <span>{inc}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}

            {/* FAQs Accordion */}
            {page.faqs && page.faqs.length > 0 && (
                <div style={{ padding: '80px 10%', backgroundColor: '#ffffff', borderTop: '1px solid #eee' }}>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '30px', color: '#1A3C34', fontFamily: 'Playfair Display, serif', marginBottom: '40px', textAlign: 'center' }}>
                            Frequently Asked Questions
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            {page.faqs.map((faq, i) => (
                                <FAQItem key={i} question={faq.question} answer={faq.answer} />
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Contact Call-To-Action (Footer Link) */}
            <div style={{ padding: '80px 10%', backgroundColor: '#1A3C34', color: 'white', textAlign: 'center' }}>
                <h2 style={{ fontSize: '32px', fontFamily: 'Playfair Display, serif', marginBottom: '20px' }}>Book Your Serviced Residence</h2>
                <p style={{ fontSize: '17px', maxWidth: '600px', margin: '0 auto 35px', fontFamily: 'Montserrat, sans-serif', color: '#ddd' }}>
                    Speak directly with our reservation managers via WhatsApp or Email to check current availability and coordinate corporate leasing.
                </p>
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a
                        href={`https://wa.me/${PHONE}?text=Hello%20Sandane%20Homes%2C%20I%20am%20interested%20in%20booking%20at%20${page.slug}`}
                        target="_blank" rel="noopener noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: '#25D366', color: 'white', padding: '16px 36px', borderRadius: '35px', textDecoration: 'none', fontWeight: 'bold', fontSize: '17px', transition: 'transform 0.2s' }}
                        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <FaWhatsapp size={22} /> WhatsApp Booking Support
                    </a>
                </div>
            </div>

            {isOperatedGurugramResidence && (
                <section style={{ padding: '80px 20px', backgroundColor: '#F7F4EF' }}>
                    <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '30px', color: '#1A3C34', fontFamily: 'Playfair Display, serif', marginBottom: '40px' }}>More Sandane Residences in Gurgaon</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}>
                            {gurugramResidences.filter(r => r.slug !== page.slug).map(r => <GurugramResidenceCard key={r.slug} r={r} />)}
                        </div>
                        <Link to={GURUGRAM_HUB_PATH} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '40px', color: '#1A3C34', fontWeight: '700', fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase' }}>
                            All serviced apartments in Gurgaon <FaArrowRight size={12} />
                        </Link>
                    </div>
                </section>
            )}

            {inGreaterNoida && <AreaResidenceLinks area="greater-noida" current={pagePath} />}
            {isOperatedGurugramResidence && <AreaResidenceLinks area="gurugram" current={pagePath} />}

            {/* Related Pages Links */}
            {page.related && !inGreaterNoida && (
                <div style={{ padding: '40px 10%', backgroundColor: '#FAF8F5', borderTop: '1px solid #eee', textAlign: 'center' }}>
                    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', justifyContent: 'center', gap: '25px', flexWrap: 'wrap', fontFamily: 'Montserrat, sans-serif', fontSize: '14px' }}>
                        <span style={{ color: '#8B7355', fontWeight: 'bold' }}>Related Guides:</span>
                        {page.related.map((rel, i) => (
                            <Link key={i} to={rel.link} style={{ color: '#1A3C34', textDecoration: 'underline', fontWeight: '500' }}>
                                {rel.text}
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default LandingPage;
