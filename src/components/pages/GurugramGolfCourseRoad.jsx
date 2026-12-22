import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../SEO';
import EntireHomeStrip from '../EntireHomeStrip';
import Header from '../Header';
import Footer from '../Footer';
import AreaResidenceLinks from '../AreaResidenceLinks';
import { FaWhatsapp, FaArrowRight, FaChevronDown, FaChevronUp, FaCheckCircle, FaMapMarkerAlt, FaPhone, FaEnvelope, FaBuilding } from 'react-icons/fa';
import imgLivingRoom from '../../assets/livingroom.jpeg';
import imgRoom1 from '../../assets/IMG_7254.jpg';
import imgRoom2 from '../../assets/IMG_7255.jpg';
import imgRoom3 from '../../assets/IMG_7256.jpg';
import imgRoom4 from '../../assets/IMG_7257.jpg';
import imgCorporate from '../../assets/IMG_6094.jpg';

const PHONE = '919711722273';

const faqs = [
  {
    q: 'Do you have serviced apartments on Golf Course Road itself?',
    a: 'Our homes closest to Golf Course Road are two 4 BHK private floors in Sector 27 (Green Meadows and Sushant Lok Block A), near Millennium City Centre metro, and a 3 BHK at Conscient Hines Elevate in Sector 58 on Golf Course Extension Road. We do not have apartments in the towers along Golf Course Road itself.'
  },
  {
    q: 'How long is the commute to Cyber City?',
    a: 'From Green Meadows in Sector 27, Cyber City is about 10 minutes by car and Millennium City Centre metro about 8 minutes on foot. From Sushant Lok Block A, Cyber City is about 12 minutes and the metro about 4 minutes by car. From Elevate in Sector 58, Sector 55-56 Rapid Metro is about 8 minutes and Cyber City about 18 minutes by car.'
  },
  {
    q: 'What is included in the monthly rent?',
    a: 'A fully furnished home, daily housekeeping with linen changed twice a week, Wi-Fi, electricity, water, 100% power backup, society maintenance charges and repairs. One monthly amount, with no broker fees.'
  },
  {
    q: 'What is the minimum stay?',
    a: 'One month (30 days), up to multi-year postings.'
  },
  {
    q: 'Can our company pay directly?',
    a: 'Yes. The company can lease the home, and we send a GST invoice every month.'
  },
  {
    q: 'Do you have anything near Golf Course Road for a few nights?',
    a: 'Yes. Catarina by Sandane Homes, our 5 BHK villa in Sushant Lok 3 (Sector 57), near Golf Course Road, rents single ensuite rooms by the night, week or month, and the whole villa for staycations and parties of up to 20 guests.'
  },
  {
    q: 'How much does a serviced apartment near Golf Course Road cost?',
    a: 'We do not publish prices. The monthly amount depends on the home and the length of stay. WhatsApp or call +91 97117 22273 for a quote.'
  }
];

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid #E8E0D0', padding: '22px 0', cursor: 'pointer' }} onClick={() => setOpen(o => !o)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '17px', color: '#1A3C34', margin: 0, fontWeight: '600', paddingRight: '20px', lineHeight: 1.45 }}>{q}</h3>
        <div style={{ color: '#C5A572', flexShrink: 0 }}>{open ? <FaChevronUp /> : <FaChevronDown />}</div>
      </div>
      <div hidden={!open} style={{ marginTop: '14px', color: '#555', fontSize: '16px', lineHeight: '1.9' }}>{a}</div>
    </div>
  );
};

export default function GurugramGolfCourseRoad() {
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sandanehomes.com/' },
      { '@type': 'ListItem', position: 2, name: 'Gurugram Corporate Housing', item: 'https://www.sandanehomes.com/gurugram-corporate-housing' },
      { '@type': 'ListItem', position: 3, name: 'Golf Course Road Gurgaon Serviced Apartments', item: 'https://www.sandanehomes.com/gurugram/golf-course-road' }
    ]
  };
  const apartmentSchema = {
    '@context': 'https://schema.org', '@type': 'ApartmentComplex',
    name: 'Residences by Sandane Homes — Serviced Apartments near Golf Course Road, Gurgaon',
    description: 'Furnished serviced homes for stays of a month or more near Golf Course Road, Gurgaon: 4 BHK private floors in Sector 27 and a 3 BHK at Conscient Hines Elevate, Sector 58, on Golf Course Extension Road.',
    url: 'https://www.sandanehomes.com/gurugram/golf-course-road',
    telephone: '+919711722273',
    address: { '@type': 'PostalAddress', streetAddress: 'Sector 27 and Sector 58', addressLocality: 'Gurugram', addressRegion: 'Haryana', addressCountry: 'IN' },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Daily Housekeeping', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'High-Speed WiFi', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Modular Kitchen', value: true },
    ]
  };
  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
  };

  return (
    <div className="sandane-homes-page">
      <SEO
        title="Service Apartments near Golf Course Road, Gurgaon | Long Stay"
        description="Long-stay service apartments near Golf Course Road, Gurgaon: 4 BHK floors in Sector 27 and a 3 BHK at Hines Elevate, Sector 58, with housekeeping, Wi-Fi and utilities."
        canonical="https://www.sandanehomes.com/gurugram/golf-course-road"
        ogImage="https://www.sandanehomes.com/residences-og.jpg"
        schema={[apartmentSchema, faqSchema, breadcrumb]}
      />
      <Header showTopBar={false} />

      {/* HERO */}
      <div style={{ position: 'relative', minHeight: '88vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '120px 20px 80px', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${imgLivingRoom})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,25,20,0.72) 0%, rgba(10,25,20,0.94) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '940px' }}>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap' }}>
            <Link to="/gurugram-corporate-housing" style={{ color: 'rgba(197,165,114,0.8)', fontSize: '13px', textDecoration: 'none' }}>Gurugram Housing</Link>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>›</span>
            <span style={{ color: '#C5A572', fontSize: '13px', fontWeight: '600' }}>Golf Course Road</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(197,165,114,0.15)', border: '1px solid rgba(197,165,114,0.5)', borderRadius: '30px', padding: '7px 20px', color: '#C5A572', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: '700', marginBottom: '24px' }}>
            <FaMapMarkerAlt size={11} /> Sector 27 · Sector 58 · Gurgaon
          </div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 5.5vw, 62px)', color: '#fff', margin: '0 auto 20px', lineHeight: '1.1', maxWidth: '880px' }}>
            Serviced Apartments near<br />
            <span style={{ color: '#C5A572' }}>Golf Course Road, Gurgaon</span>
          </h1>
          <p style={{ fontSize: 'clamp(16px, 2vw, 19px)', color: '#D0C5B0', maxWidth: '720px', margin: '0 auto 36px', lineHeight: '1.8' }}>
            Entire furnished homes for stays of a month or more: private 4 BHK floors in Sector 27 and a 3 BHK on Golf Course Extension Road in Sector 58.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/residences" style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', backgroundColor: '#C5A572', color: '#1A3C34', padding: '16px 36px', borderRadius: '40px', textDecoration: 'none', fontSize: '16px', fontWeight: '700' }}>
              View Apartments <FaArrowRight />
            </Link>
            <a href={`https://wa.me/${PHONE}?text=Hello%2C%20I%20need%20a%20serviced%20apartment%20on%20Golf%20Course%20Road%20Gurgaon.`} target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', backgroundColor: '#25D366', color: '#fff', padding: '16px 32px', borderRadius: '40px', textDecoration: 'none', fontSize: '16px', fontWeight: '700' }}>
              <FaWhatsapp size={20} /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      <EntireHomeStrip size={null} bedrooms={null} city="Gurugram" />

      {/* WHY GOLF COURSE ROAD */}
      <div style={{ backgroundColor: '#F7F4EF', padding: '90px 20px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', color: '#C5A572', fontWeight: '700', marginBottom: '14px' }}>Why Golf Course Road</p>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#1A3C34', margin: '0 0 24px', lineHeight: '1.25' }}>
              Close to Gurgaon's Main Office Corridor
            </h2>
            <p style={{ color: '#555', fontSize: '17px', lineHeight: '1.9', marginBottom: '24px' }}>
              Golf Course Road and Golf Course Extension Road are lined with office towers, malls and restaurants, so the sectors around them are some of the most asked-for addresses for people moving to Gurgaon for work. Flats right on the road are mostly in large towers, and many are let unfurnished on an 11-month lease.
            </p>
            <p style={{ color: '#555', fontSize: '17px', lineHeight: '1.9', marginBottom: '32px' }}>
              Our homes are a short drive away, in settled residential sectors: two 4 BHK private floors in Sector 27, near Millennium City Centre metro, and a 3 BHK at Conscient Hines Elevate in Sector 58, with a clubhouse pool and squash courts. Each is an entire home, furnished and looked after by our team, for stays of a month or more.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                'Green Meadows, Sector 27: metro about 8 min on foot, Cyber City about 10 min by car',
                'Sushant Lok Block A, Sector 27: Cyber City about 12 min by car',
                'Elevate, Sector 58: Sector 55-56 Rapid Metro about 8 min by car',
                'Elevate, Sector 58: clubhouse with a pool and squash courts',
                'Catarina villa in Sector 57 for shorter stays and parties',
              ].map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <FaCheckCircle size={16} color="#C5A572" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <span style={{ color: '#444', fontSize: '16px' }}>{p}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {[imgRoom2, imgRoom3, imgRoom4, imgCorporate].map((img, i) => (
              <div key={i} style={{ borderRadius: '14px', overflow: 'hidden', height: '190px' }}>
                <img src={img} alt={`Furnished serviced apartment near Golf Course Road, Gurgaon ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ padding: '90px 20px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#1A3C34', margin: 0 }}>What Every Home Includes</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {[
              { t: 'Fully Furnished', d: 'Furnished and equipped by us, ready to live in from the first night.' },
              { t: 'A Proper Kitchen', d: 'A full kitchen for cooking at home on a long stay.' },
              { t: 'Wi-Fi & Power Backup', d: 'Wi-Fi, electricity, water and 100% power backup included.' },
              { t: 'Daily Housekeeping', d: 'Daily housekeeping, with linen changed twice a week.' },
              { t: 'Repairs Handled', d: 'Our team looks after repairs and society maintenance.' },
              { t: 'Monthly GST Invoice', d: 'One monthly amount, invoiced to your company with GST. No broker fees.' },
            ].map((c, i) => (
              <div key={i} style={{ padding: '28px 24px', border: '1px solid #EEE9E0', borderRadius: '14px', backgroundColor: '#FAFAF8' }}>
                <FaBuilding size={22} color="#C5A572" style={{ marginBottom: '14px' }} />
                <h3 style={{ fontSize: '17px', color: '#1A3C34', margin: '0 0 10px', fontWeight: '700' }}>{c.t}</h3>
                <p style={{ color: '#777', fontSize: '15px', lineHeight: '1.6', margin: 0 }}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div style={{ padding: '90px 20px', backgroundColor: '#F7F4EF' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3.5vw, 38px)', color: '#1A3C34', margin: '0 0 48px', textAlign: 'center' }}>Golf Course Road — Common Questions</h2>
          <div style={{ borderTop: '1px solid #E8E0D0' }}>{faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}</div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: 'linear-gradient(135deg, #0F1F1A 0%, #1A3C34 100%)', padding: '90px 20px', textAlign: 'center', color: '#fff' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(28px, 4vw, 46px)', margin: '0 0 18px' }}>Ask About Homes near Golf Course Road</h2>
        <p style={{ color: '#D0C5B0', fontSize: '17px', maxWidth: '560px', margin: '0 auto 40px', lineHeight: '1.8' }}>Tell us your dates and who is moving, and we will confirm availability.</p>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '32px' }}>
          <Link to="/residences" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#C5A572', color: '#1A3C34', padding: '16px 40px', borderRadius: '40px', textDecoration: 'none', fontSize: '17px', fontWeight: '700' }}>
            View Units <FaArrowRight />
          </Link>
          <a href={`https://wa.me/${PHONE}?text=Hello%2C%20I%20want%20a%20Golf%20Course%20Road%20Gurgaon%20serviced%20apartment.`} target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#25D366', color: '#fff', padding: '16px 36px', borderRadius: '40px', textDecoration: 'none', fontSize: '17px', fontWeight: '700' }}>
            <FaWhatsapp size={22} /> WhatsApp
          </a>
        </div>
        <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="tel:+919711722273" style={{ color: '#C5A572', textDecoration: 'none', fontSize: '15px', display: 'flex', gap: '6px', alignItems: 'center' }}><FaPhone size={13} /> +91 97117 22273</a>
          <a href="mailto:B2B@sandanehomes.com" style={{ color: '#C5A572', textDecoration: 'none', fontSize: '15px', display: 'flex', gap: '6px', alignItems: 'center' }}><FaEnvelope size={13} /> B2B@sandanehomes.com</a>
        </div>
      </div>

      <AreaResidenceLinks area="gurugram" current="/gurugram/golf-course-road" />

      <Footer />
    </div>
  );
}
