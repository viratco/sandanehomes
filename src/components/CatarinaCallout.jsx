import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { CATARINA_PATH, catarinaPhoto, catarinaPhotoAlt, catarinaSized, catarinaSrcSet } from '../data/catarina';

// A short "our villa" feature linking to Catarina, for Gurugram pages whose readers may need
// more space than an apartment (area pages, expat pages). Confirmed facts only.
const CatarinaCallout = ({
    eyebrow = 'Need more space? Our villa in Gurugram',
    text = 'Catarina by Sandane Homes is an entire furnished 5 BHK villa of 6,000 sq ft in Sushant Lok 3, with a private garden, private lift, open terrace and parking. Book it by the night or by the month.',
    photo = catarinaPhoto('rooftop-lawn'),
    title = 'Catarina: a 5 BHK Villa in Sushant Lok 3, Gurgaon',
    links = [], // optional [path, label] pairs shown under the text, e.g. on the homepage
}) => (
    <section style={{ backgroundColor: '#F7F4EF', padding: '70px 20px' }} aria-labelledby="catarina-callout-title">
        <div style={{ maxWidth: '1050px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <Link to={CATARINA_PATH} style={{ display: 'block', borderRadius: '16px', overflow: 'hidden', aspectRatio: '4 / 3' }}>
                <img src={catarinaSized(photo, 800)} srcSet={catarinaSrcSet(photo)} sizes="(max-width: 700px) 100vw, 500px" alt={catarinaPhotoAlt(photo)} loading="lazy" width="600" height="450" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Link>
            <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: '12px', letterSpacing: '2.5px', textTransform: 'uppercase', color: '#C5A572', fontWeight: 700, margin: '0 0 12px' }}>{eyebrow}</p>
                <h2 id="catarina-callout-title" style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3.2vw, 36px)', color: '#1A3C34', margin: '0 0 14px', lineHeight: 1.2 }}>
                    {title}
                </h2>
                <p style={{ color: '#555', fontSize: '16px', lineHeight: 1.75, margin: '0 0 22px' }}>{text}</p>
                {links.length > 0 && (
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {links.map(([path, label]) => (
                            <li key={path}>
                                <Link to={path} style={{ display: 'inline-block', padding: '7px 14px', borderRadius: '999px', border: '1px solid #C5A572', color: '#1A3C34', fontSize: '14px', textDecoration: 'none', background: '#fff' }}>{label}</Link>
                            </li>
                        ))}
                    </ul>
                )}
                <Link to={CATARINA_PATH} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#1A3C34', fontWeight: 700, fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase', textDecoration: 'none', borderBottom: '2px solid #C5A572', paddingBottom: '4px' }}>
                    See the villa <FaArrowRight size={12} />
                </Link>
            </div>
        </div>
    </section>
);

export default CatarinaCallout;
