import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../SEO';
import Header from '../Header';
import SubpageNav from '../SubpageNav';
import Footer from '../Footer';
import './SandaneHomes.css';
import './Catarina.css';
import { getLandingPage } from '../../data/landingPages';
import {
    CATARINA_SLUG, CATARINA_GUIDES, CATARINA_FACTS, CATARINA_ROOM_OTAS, catarinaPhoto, catarinaPhotoAlt, catarinaSized, catarinaSrcSet,
} from '../../data/catarina';
import { GURUGRAM_HUB_PATH } from '../../data/gurugramResidences';
import CatarinaBookingForm, { CATARINA_FORM_ID } from '../CatarinaBookingForm';
import CatarinaSeasonStrip from '../CatarinaSeasonStrip';
import { FaParking, FaBolt, FaBroom, FaUtensils, FaLeaf, FaFilm, FaPaw, FaArrowRight } from 'react-icons/fa';
import { MdElevator } from 'react-icons/md';
import { catarinaPages } from '../../data/catarinaPages';

// Pages that already have a card under "Book Catarina For"; every other Catarina page is listed as a text link below the cards.
const VILLA_CARD_PATHS = new Set([
    '/catarina/party-villa-gurgaon', '/catarina/birthday-party-venue-gurgaon', '/catarina/kitty-party-venue-gurgaon',
    '/catarina/baby-shower-venue-gurgaon', '/catarina/staycation-gurgaon', '/catarina/events-gurgaon',
    '/catarina/new-year-party-villa-gurgaon', '/catarina/christmas-new-year-staycation-gurgaon', '/catarina/corporate-offsite-venue-gurgaon', '/catarina/pet-friendly-villa-gurgaon',
    '/catarina/private-theatre-party-gurgaon', '/catarina/surprise-party-venue-gurgaon',
]);

// Catarina by Sandane Homes: a 5 BHK villa in Sushant Lok 3, Gurugram, run by Residences by
// Sandane Homes. Same layout as the hotel pages. Title, description, FAQs and the breadcrumb come
// from its entry in landingPages.js; photos, guides and the villa's structured data from
// src/data/catarina.js. generate-seo.js reads the same files, so the page and its SEO never drift.
const WHATSAPP = 'https://wa.me/918826269690?text=' + encodeURIComponent(
    'Hi, I would like to check availability at Catarina by Sandane Homes (5 BHK villa, Sushant Lok 3, Gurugram).'
);

// A Catarina enquiry: the site's existing Google Ads conversion (same as the WhatsApp button)
// plus GA4's generate_lead tagged with the property, so Catarina leads can be counted on their own.
const trackCatarinaLead = (method) => {
    if (typeof window === 'undefined') return;
    if (typeof window.gtag === 'function') {
        window.gtag('event', 'ads_conversion_Purchase_1', {});
        window.gtag('event', 'generate_lead', { lead_type: 'guest', property: 'catarina', method, page_path: window.location.pathname });
    }
    if (typeof window.clarity === 'function') window.clarity('event', `catarina_${method}`);
};

const ServiceCard = ({ icon: Icon, desc }) => (
    <div className="service-card">
        <Icon size={40} className="service-icon" />
        <p className="service-desc">{desc}</p>
    </div>
);

const prose = { fontSize: '17px', color: '#444', lineHeight: 1.8, margin: '0 0 18px' };
const linkStyle = { color: '#8B7355', fontWeight: 600 };

// The gallery on this page, grouped by part of the house. New shoot first; the older photos
// cover the rooms the shoot didn't (dining, bar, closet, temple, courtyard, rooftop, parking).
const GALLERY = [
    ['Living & Entertaining', ['living-lounge', 'sitting-area', 'tv-lounge-dining', 'games-lounge', 'billiards-table', 'bar-lounge']],
    ['Kitchen & Dining', ['island-kitchen', 'kitchen-appliances', 'dining']],
    ['Bedrooms & Bathrooms', ['bedroom-king', 'bedroom-balcony', 'bedroom-lamp', 'ensuite-bathroom', 'tea-tray', 'walk-in-closet']],
    ['Stairs, Lift & Upstairs', ['lift-staircase', 'chandelier-stairwell', 'upstairs-lounge']],
    ['Outdoors & More', ['rooftop-lawn', 'courtyard', 'prayer-room', 'stilt-parking']],
];
const MOSAIC = ['chandelier-detail', 'games-lounge', 'island-kitchen', 'bedroom-king', 'ensuite-bathroom'];

const Photo = ({ photo, sizes, className, loading = 'lazy', ...rest }) => (
    <img
        src={catarinaSized(photo, photo.portrait ? 800 : 1200)}
        srcSet={catarinaSrcSet(photo)}
        sizes={sizes}
        alt={catarinaPhotoAlt(photo)}
        className={className}
        loading={loading}
        width={photo.portrait ? 800 : 1200}
        height={photo.portrait ? 1200 : 800}
        {...rest}
    />
);

// "Book a Room": a list of booking platforms for a single room, plus a direct enquiry that
// preselects "A room" in the booking form below.
const RoomMenu = ({ onClose }) => {
    const ref = useRef(null);
    useEffect(() => {
        const away = (e) => { if (ref.current && !ref.current.parentElement.contains(e.target)) onClose(); };
        const esc = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('mousedown', away);
        document.addEventListener('keydown', esc);
        return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
    }, [onClose]);
    const direct = () => {
        window.dispatchEvent(new CustomEvent('catarina:plan', { detail: 'room' }));
        document.getElementById(CATARINA_FORM_ID)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
    };
    return (
        <div className="cat-room-menu" ref={ref} role="dialog" aria-label="Book a room at Catarina">
            <h3>Book a room</h3>
            <p>One ensuite room for up to 2 adults and a child, by the night, week or month.</p>
            {CATARINA_ROOM_OTAS.map((ota) => (ota.url ? (
                <a key={ota.name} className="cat-ota" href={ota.url} target="_blank" rel="noopener noreferrer"
                    onClick={() => trackCatarinaLead(`ota_${ota.name.toLowerCase().replace(/[^a-z]/g, '')}`)}>
                    {ota.name} <FaArrowRight size={12} />
                </a>
            ) : (
                <span key={ota.name} className="cat-ota is-soon" aria-disabled="true">{ota.name} <small>Link coming soon</small></span>
            )))}
            <button type="button" className="cat-room-direct" onClick={direct}>Or enquire with us directly</button>
        </div>
    );
};

const Catarina = () => {
    const [roomMenu, setRoomMenu] = useState(false);
    const hero = catarinaPhoto('living-lounge');
    const page = getLandingPage(CATARINA_SLUG);

    const services = [
        { icon: MdElevator, desc: 'A private lift inside the villa, to every floor.' },
        { icon: FaLeaf, desc: 'A rooftop terrace with lawn and pergola, and a landscaped courtyard.' },
        { icon: FaFilm, desc: 'A home theatre for movie nights.' },
        { icon: FaPaw, desc: 'A pet-friendly villa: pets are welcome.' },
        { icon: FaParking, desc: 'Covered stilt parking for six cars.' },
        { icon: FaUtensils, desc: 'Furnished throughout, with a modular island kitchen and kitchenware.' },
        { icon: FaBroom, desc: 'Housekeeping and linen, with 300 Mbps Wi-Fi throughout.' },
        { icon: FaBolt, desc: '100% power backup, with utilities and maintenance included.' },
    ];

    return (
        <div className="sandane-homes-page">
            <SEO
                title={page.metaTitle}
                description={page.metaDescription}
                canonical={page.canonical}
                ogImage={`https://www.sandanehomes.com${page.ogImage}`}
            />
            <Header showTopBar={false} />
            <SubpageNav />
            <CatarinaSeasonStrip />

            {/* Split Section */}
            <div className="sandane-hero-split">
                <div className="sandane-hero-text">
                    {/* Lifted so the keyword line above the name doesn't push it into the stats card. */}
                    <h1 className="sandane-hero-title" style={{ marginTop: '-48px' }}>
                        <span style={{ display: 'block', fontFamily: "'Montserrat', sans-serif", fontSize: '12px', letterSpacing: '1.5px', lineHeight: 1.6, textTransform: 'uppercase', color: '#8B7355', fontWeight: 600, marginBottom: '12px' }}>
                            Luxury 5 BHK Villa in Gurgaon · A Room or the Whole Villa
                        </span>
                        Catarina<br />
                        <span style={{ fontSize: '32px', fontWeight: '400' }}>by Sandane Homes</span>
                    </h1>
                </div>

                <div className="sandane-hero-image">
                    <Photo photo={hero} sizes="(max-width: 900px) 100vw, 50vw" className="sandane-hero-img-el" loading="eager" fetchpriority="high" style={{ objectPosition: 'center' }} />
                </div>

                {/* Stats Bar Overlay */}
                <div className="sandane-stats-bar">
                    <div className="stat-item">
                        <span className="stat-number">5 BHK</span>
                        <div className="stat-label">6,000 sq ft villa</div>
                    </div>
                </div>

                <div className="sandane-floating-buttons cat-hero-buttons">
                    {/* Book a Room opens the list of booking platforms; Book the Villa opens the form below. */}
                    <div className="cat-room-wrap">
                        <button className="btn-book btn-room" aria-expanded={roomMenu} onClick={() => setRoomMenu((o) => !o)}>
                            Book a Room
                        </button>
                        {roomMenu && <RoomMenu onClose={() => setRoomMenu(false)} />}
                    </div>
                    <button className="btn-book" onClick={() => { window.dispatchEvent(new CustomEvent('catarina:plan', { detail: 'villa' })); document.getElementById(CATARINA_FORM_ID)?.scrollIntoView({ behavior: 'smooth' }); }}>
                        Book the Villa
                    </button>
                    <button className="btn-contact" onClick={() => { trackCatarinaLead('whatsapp'); window.open(WHATSAPP, '_blank'); }}>
                        WhatsApp Us
                    </button>
                </div>
            </div>

            <CatarinaBookingForm />
            <p style={{ textAlign: 'center', margin: '0 auto', padding: '18px 20px 0', fontSize: '15px', color: '#5A4636', fontFamily: "'Montserrat', sans-serif" }}>
                Free planning tools: <Link to="/catarina/long-weekends-2027" style={{ color: '#8B5E34', fontWeight: 700 }}>Long weekends 2027</Link> · <Link to="/catarina/party-cost-splitter" style={{ color: '#8B5E34', fontWeight: 700 }}>Split the cost per person</Link> · <Link to="/catarina/party-invite-maker" style={{ color: '#8B5E34', fontWeight: 700 }}>WhatsApp party invite</Link>
            </p>

            {/* About */}
            <div className="sandane-rooms-section">
                <h4 className="section-subtitle">About the Villa</h4>
                <h2 className="section-title">
                    A Furnished 5 BHK Villa <br /> in Sushant Lok 3, Gurgaon
                </h2>
                <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'left' }}>
                    <p style={prose}>
                        <strong>Catarina by Sandane Homes</strong> is an entire 5 BHK villa for rent in Sushant Lok 3 (Sector 57), Gurugram: about 6,000 sq ft of living space on a 418 sq yd plot, in a gated community near Golf Course Road. It is furnished and run by <Link to="/residences" style={linkStyle}>Residences by Sandane Homes</Link>, the team that houses expat employees and their families in Gurugram for companies.
                    </p>
                    <p style={prose}>
                        Inside are five ensuite bedrooms with walk-in closets and spa-style bathrooms, a marble lobby with a double-height curved staircase, a formal living room, an eight-seat dining room, a modular island kitchen, a bar lounge and a private temple. A private lift serves every floor. Outside there is a landscaped courtyard, a rooftop terrace with a lawn and pergola, covered stilt parking for six cars and servant quarters.
                    </p>
                    <p style={prose}>
                        It suits households that need more room than an apartment gives: larger families, families with parents living with them or visiting, CEOs and senior leaders who host at home, embassy and diplomatic staff, Japanese and Korean families on postings, and small company teams. It is just as good for a staycation, a party, a photoshoot or a small family ceremony. Book the whole villa for one family, group or company, and nobody else stays there; or book a single ensuite room by the night, week or month. Sushant Lok 3 is well connected to Golf Course Road, DLF Cyber City and CyberHub, the Rapid Metro and Udyog Vihar.
                    </p>
                    <p style={prose}>
                        Book it for the day for a party, a shoot or a small function, by the night for a staycation, or by the month for long stays up to multi-year postings. When a company books a long stay, it signs the lease and receives one monthly GST invoice, and the employee pays no rent, deposit or brokerage. Families and individuals can also book in their own name. Housekeeping, linen, Wi-Fi, power backup, utilities and repairs are handled by our team. See all our <Link to={GURUGRAM_HUB_PATH} style={linkStyle}>homes in Gurugram</Link> and how <Link to="/long-stay-serviced-apartments-gurgaon" style={linkStyle}>long stays in Gurgaon</Link> work.
                    </p>

                    <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', color: '#1A3C34', margin: '34px 0 14px' }}>Catarina at a glance</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '16px', color: '#444' }}>
                        <tbody>
                            {CATARINA_FACTS.map(([label, value]) => (
                                <tr key={label} style={{ borderBottom: '1px solid #E6E1D7' }}>
                                    <th scope="row" style={{ textAlign: 'left', padding: '11px 16px 11px 0', fontWeight: 600, color: '#1A3C34', width: '38%' }}>{label}</th>
                                    <td style={{ padding: '11px 0' }}>{value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Photo mosaic */}
            <div className="cat-mosaic">
                {MOSAIC.map((key) => {
                    const photo = catarinaPhoto(key);
                    return (
                        <figure key={key}>
                            <Photo photo={photo} sizes="(max-width: 900px) 50vw, 420px" />
                            <figcaption>{photo.title}</figcaption>
                        </figure>
                    );
                })}
            </div>

            {/* Ways to book: links to the keyword pages */}
            <div className="sandane-rooms-section" style={{ paddingTop: 0 }}>
                <h4 className="section-subtitle">Book Catarina For</h4>
                <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', textAlign: 'left' }}>
                    {[
                        ['/catarina/party-villa-gurgaon', 'Parties', 'House parties, surprise parties and celebrations of every kind'],
                        ['/catarina/birthday-party-venue-gurgaon', 'Birthday parties', 'Milestone birthdays, surprise parties and sleepovers'],
                        ['/catarina/kitty-party-venue-gurgaon', 'Kitty parties', 'An afternoon for your group, booked by the hour'],
                        ['/catarina/baby-shower-venue-gurgaon', 'Baby showers', 'Baby shower or godh bharai, with a lift and a temple'],
                        ['/catarina/staycation-gurgaon', 'Staycations', 'A night or a weekend away, with family, friends or pets'],
                        ['/catarina/events-gurgaon', 'Events & shoots', 'Pre-wedding and photo shoots, roka, mehendi, offsites'],
                        ['/catarina/new-year-party-villa-gurgaon', 'New Year\'s Eve', 'A private New Year\'s Eve or Christmas party for up to 20'],
                        ['/catarina/christmas-new-year-staycation-gurgaon', 'Christmas & New Year stays', 'Two long weekends: the whole villa, or one ensuite room'],
                        ['/catarina/corporate-offsite-venue-gurgaon', 'Corporate offsites', 'Leadership offsites, strategy days and team outings'],
                        ['/catarina/pet-friendly-villa-gurgaon', 'Stays with pets', 'A pet-friendly villa: bring the dog'],
                        ['/catarina/private-theatre-party-gurgaon', 'Private theatre', 'Movie nights and screenings in the home theatre'],
                        ['/catarina/surprise-party-venue-gurgaon', 'Surprise parties', 'Surprise birthdays, anniversaries and proposals'],
                        ['/blog/furnished-villa-monthly-rental-gurgaon', 'Long stays', 'By the month, for expat families and companies'],
                        ['/blog/short-stay-expat-family-gurgaon-villa', 'Expat families', 'Short stays between homes, and room for visitors from abroad'],
                        ['/blog/long-stay-expats-gurgaon-villa-or-room-monthly', 'Expat long stays', 'A room or the whole villa by the month, for assignees and project teams'],
                        ['/blog/company-party-international-team-gurgaon-expats', 'Company parties', 'Welcome dinners, HQ visits and year-end parties for international teams'],
                    ].map(([to, title, text]) => (
                        <Link key={to} to={to} style={{ display: 'block', padding: '22px 22px 20px', border: '1px solid #E6E1D7', borderRadius: '14px', textDecoration: 'none', backgroundColor: '#fff' }}>
                            <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Playfair Display, serif', fontSize: '21px', color: '#1A3C34' }}>{title} <FaArrowRight size={13} color="#8B7355" /></span>
                            <span style={{ display: 'block', fontSize: '14px', color: '#666', lineHeight: 1.55, marginTop: '8px' }}>{text}</span>
                        </Link>
                    ))}
                </div>
                {/* Every other Catarina page, so each is one click from the villa page. */}
                <p style={{ maxWidth: '1000px', margin: '26px auto 0', fontSize: '14.5px', lineHeight: 2, color: '#666', textAlign: 'center' }}>
                    Also:{' '}
                    {catarinaPages.filter((p) => !VILLA_CARD_PATHS.has(p.path)).map((p, i) => (
                        <React.Fragment key={p.path}>
                            {i > 0 && ' · '}
                            <Link to={p.path} style={{ color: '#1A3C34', textDecoration: 'none', borderBottom: '1px solid #C5A572', whiteSpace: 'nowrap' }}>{p.breadcrumb}</Link>
                        </React.Fragment>
                    ))}
                </p>
            </div>

            {/* Rooms Section */}
            <div className="sandane-rooms-section">
                <h4 className="section-subtitle">Inside the Villa</h4>
                <h2 className="section-title">
                    Explore Catarina <br /> Room by Room
                </h2>

                {GALLERY.map(([group, keys]) => (
                    <div key={group} className="cat-gallery-group">
                        <h3>{group}</h3>
                        <div className="rooms-grid rooms-grid-3">
                            {keys.map(catarinaPhoto).map((photo) => (
                                <div key={photo.key} className="room-card">
                                    <div className="room-image-container">
                                        <Photo photo={photo} sizes="(max-width: 768px) 100vw, 400px" className="room-image" />
                                    </div>
                                    <h4 className="room-title">{photo.title}</h4>
                                    <p className="room-desc">{photo.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Full-width photo */}
            <div className="cat-banner">
                <Photo photo={catarinaPhoto('upstairs-landing')} sizes="100vw" />
                <div className="cat-banner-text">
                    <span>Catarina by Sandane Homes</span>
                    <h2>Five ensuite rooms, a private lift and a whole house around you</h2>
                </div>
            </div>

            {/* Services Section */}
            <div className="sandane-services-section">
                <h2 className="section-title">
                    Everything Included <br /> Run by Our Team
                </h2>
                <div className="services-grid">
                    {services.map((service) => (
                        <ServiceCard key={service.desc} icon={service.icon} desc={service.desc} />
                    ))}
                </div>
            </div>

            {/* FAQs: the same text as the FAQPage structured data */}
            <div className="sandane-rooms-section">
                <h4 className="section-subtitle">Questions</h4>
                <h2 className="section-title">Staying at Catarina</h2>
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

            {/* Guides */}
            <div className="sandane-rooms-section" style={{ paddingTop: 0 }}>
                <h4 className="section-subtitle">Guides</h4>
                <h2 className="section-title">Living at Catarina</h2>
                <ul style={{ maxWidth: '820px', margin: '0 auto', padding: 0, listStyle: 'none', textAlign: 'left', columns: '2 280px', columnGap: '40px' }}>
                    {CATARINA_GUIDES.map(([slug, title]) => (
                        <li key={slug} style={{ breakInside: 'avoid', padding: '8px 0', fontSize: '16px', lineHeight: 1.5 }}>
                            <Link to={`/blog/${slug}`} style={{ color: '#1A3C34', textDecoration: 'none', borderBottom: '1px solid #C5A572' }}>{title}</Link>
                        </li>
                    ))}
                </ul>
            </div>

            <Footer />
        </div>
    );
};

export default Catarina;
