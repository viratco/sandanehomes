import React from 'react';
import SEO from '../SEO';
import Header from '../Header';
import SubpageNav from '../SubpageNav';
import Footer from '../Footer';
import heroImg from '../../assets/catarina-living-foyer.webp';
import diningImg from '../../assets/catarina-dining.webp';
import barImg from '../../assets/catarina-bar-lounge.webp';
import staircaseImg from '../../assets/catarina-staircase.webp';
import prayerImg from '../../assets/catarina-prayer-room.webp';
import terraceImg from '../../assets/catarina-terrace-garden.webp';
import './SandaneHomes.css';
import { getLandingPage } from '../../data/landingPages';
import { FaParking, FaWifi, FaBolt, FaBroom, FaUtensils, FaLeaf, FaFileInvoice } from 'react-icons/fa';
import { MdElevator } from 'react-icons/md';

// Catarina by Sandane Homes: a 5 BHK villa in Sushant Lok 3, Gurugram, run by Residences by
// Sandane Homes. Same layout as the hotel pages. Title, description, FAQs and structured data
// come from its entry in landingPages.js (also used by generate-seo.js), so they never drift.
// Only confirmed facts: 5 BHK, 418 sq yd, private garden/lawn, private lift, terrace, parking.
const SLUG = 'catarina-villa-sushant-lok-3-gurgaon';
const WHATSAPP = 'https://wa.me/918826269690?text=' + encodeURIComponent(
    'Hi, I would like to check availability at Catarina by Sandane Homes (5 BHK villa, Sushant Lok 3, Gurugram).'
);

const ServiceCard = ({ icon: Icon, desc }) => (
    <div className="service-card">
        <Icon size={40} className="service-icon" />
        <p className="service-desc">{desc}</p>
    </div>
);

const Catarina = () => {
    const page = getLandingPage(SLUG);

    const rooms = [
        { title: 'Living Room', desc: 'A marble-floored living area with a backlit feature wall and lounge seating.', image: heroImg },
        { title: 'Dining Room', desc: 'An eight-seat dining table under a lit, coved ceiling, open to the living room and kitchen.', image: diningImg },
        { title: 'Bar Lounge', desc: 'A bar counter with four stools and arched, lit display shelves.', image: barImg },
        { title: 'Staircase', desc: 'A double-height stairwell with a curved glass balustrade and a cascading chandelier.', image: staircaseImg },
        { title: 'Prayer Room', desc: 'A dedicated prayer room with a backlit carved panel.', image: prayerImg },
        { title: 'Terrace Garden', desc: 'An open terrace with a lawn and an outdoor seating area under a pergola.', image: terraceImg },
    ];

    const services = [
        { icon: MdElevator, desc: 'A private lift inside the villa, to every floor.' },
        { icon: FaLeaf, desc: 'A private garden and an open terrace with outdoor seating.' },
        { icon: FaParking, desc: 'Car parking at the villa.' },
        { icon: FaUtensils, desc: 'A furnished home with a fully equipped kitchen and kitchenware.' },
        { icon: FaBroom, desc: 'Housekeeping, with linen changed twice a week.' },
        { icon: FaWifi, desc: '300 Mbps Wi-Fi throughout the house.' },
        { icon: FaBolt, desc: '100% power backup, with utilities and maintenance included.' },
        { icon: FaFileInvoice, desc: 'One monthly GST invoice when a company books.' },
    ];

    return (
        <div className="sandane-homes-page">
            <SEO
                title={page.metaTitle}
                description={page.metaDescription}
                canonical={page.canonical}
                ogImage="https://www.sandanehomes.com/blog/covers/catarina-villa-sushant-lok-3-living.webp"
            />
            <Header showTopBar={false} />
            <SubpageNav />

            {/* Split Section */}
            <div className="sandane-hero-split">
                <div className="sandane-hero-text">
                    <h1 className="sandane-hero-title">
                        Catarina<br />
                        <span style={{ fontSize: '32px', fontWeight: '400' }}>by Sandane Homes</span>
                    </h1>
                </div>

                <div className="sandane-hero-image">
                    <img
                        src={heroImg}
                        alt="Living room and foyer at Catarina by Sandane Homes, a 5 BHK villa in Sushant Lok 3, Gurugram"
                        className="sandane-hero-img-el"
                    />
                </div>

                {/* Stats Bar Overlay */}
                <div className="sandane-stats-bar">
                    <div className="stat-item">
                        <span className="stat-number">5 BHK</span>
                        <div className="stat-label">418 sq yd villa</div>
                    </div>
                </div>

                <div className="sandane-floating-buttons">
                    <button className="btn-book" onClick={() => window.open(WHATSAPP, '_blank')}>
                        Book Now
                    </button>
                    <button
                        className="btn-contact"
                        onClick={() => {
                            const el = document.getElementById('footer-contact-section') || document.getElementById('contact-section');
                            if (el) {
                                el.scrollIntoView({ behavior: 'smooth' });
                            } else {
                                window.open(WHATSAPP, '_blank');
                            }
                        }}
                    >
                        Contact Us
                    </button>
                </div>
            </div>

            {/* Rooms Section */}
            <div className="sandane-rooms-section">
                <h4 className="section-subtitle">Inside the Villa</h4>
                <h2 className="section-title">
                    A Whole House to Yourself <br /> Explore Catarina
                </h2>
                <p style={{ fontSize: '17px', color: '#555', lineHeight: 1.7, maxWidth: '720px', margin: '-10px auto 40px' }}>
                    An entire furnished 5 BHK villa in Sushant Lok 3, Gurugram, with a private garden, lift and terrace. For expat families, companies and long stays from 30 days.
                </p>

                <div className="rooms-grid rooms-grid-3">
                    {rooms.map((room) => (
                        <div key={room.title} className="room-card">
                            <div className="room-image-container">
                                <img
                                    src={room.image}
                                    alt={`${room.title} at Catarina by Sandane Homes, Sushant Lok 3, Gurugram`}
                                    className="room-image"
                                    loading="lazy"
                                />
                            </div>
                            <h3 className="room-title">{room.title}</h3>
                            <p className="room-desc">{room.desc}</p>
                        </div>
                    ))}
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

            <Footer />
        </div>
    );
};

export default Catarina;
