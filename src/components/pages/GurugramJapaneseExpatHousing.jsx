import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../SEO';
import CatarinaCallout from '../CatarinaCallout';
import { JAPANESE_GURGAON_FAQS, faqPageSchema, reviewedWebPageSchema, ANSWERS_REVIEWED } from '../../data/residencesAnswers';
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

// Shared with generate-seo.js so the page and its FAQ structured data match.
const faqs = JAPANESE_GURGAON_FAQS;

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

export default function GurugramJapaneseExpatHousing() {
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sandanehomes.com/' },
      { '@type': 'ListItem', position: 2, name: 'Gurugram Corporate Housing', item: 'https://www.sandanehomes.com/gurugram-corporate-housing' },
      { '@type': 'ListItem', position: 3, name: 'Japanese Expat Housing Gurugram', item: 'https://www.sandanehomes.com/gurugram/japanese-expat-housing' }
    ]
  };
  const apartmentSchema = {
    '@context': 'https://schema.org', '@type': 'ApartmentComplex',
    name: 'Sandane Homes — Japanese Expat Housing Gurugram (Gurgaon)',
    description: 'Furnished 3–5 BHK homes and villas for Japanese expats in Gurugram (Gurgaon), found, leased, furnished and managed by Residences by Sandane Homes. Company lease and monthly GST invoice.',
    url: 'https://www.sandanehomes.com/gurugram/japanese-expat-housing',
    telephone: '+919711722273',
    address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressRegion: 'Haryana', addressCountry: 'IN' },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Daily Housekeeping', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Japanese Breakfast Options', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'B2B Corporate Billing', value: true },
    ]
  };
  const faqSchema = faqPageSchema(faqs);
  const hreflang = [
    { lang: 'ja', href: 'https://www.sandanehomes.com/gurugram/japanese-expat-housing' },
    { lang: 'en', href: 'https://www.sandanehomes.com/residences/gurgaon' },
    { lang: 'ko', href: 'https://www.sandanehomes.com/gurugram/korean-expat-housing' },
    { lang: 'x-default', href: 'https://www.sandanehomes.com/residences/gurgaon' }
  ];

  return (
    <div className="sandane-homes-page">
      <SEO
        title="Japanese Service Apartments in Gurgaon | 日本人向けサービスアパートメント"
        description="Furnished 3–5 BHK homes and villas for Japanese expats in Gurugram (Gurgaon), near DLF Cyber City. Company lease, monthly GST invoice, LINE support. 日本人駐在員向け住宅."
        canonical="https://www.sandanehomes.com/gurugram/japanese-expat-housing"
        ogImage="https://www.sandanehomes.com/residences-og.jpg"
        schema={[apartmentSchema, faqSchema, breadcrumb, reviewedWebPageSchema('https://www.sandanehomes.com/gurugram/japanese-expat-housing', 'Japanese Expat Housing in Gurgaon')]}
        lang="ja"
        hreflang={hreflang}
      />
      <Header showTopBar={false} />

      {/* HERO */}
      <div style={{ position: 'relative', minHeight: '88vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '120px 20px 80px', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${imgRoom2})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,25,20,0.72) 0%, rgba(10,25,20,0.94) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '960px' }}>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap' }}>
            <Link to="/gurugram-corporate-housing" style={{ color: 'rgba(197,165,114,0.8)', fontSize: '13px', textDecoration: 'none' }}>Gurugram Housing</Link>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>›</span>
            <span style={{ color: '#C5A572', fontSize: '13px', fontWeight: '600' }}>Japanese Expat Housing</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(197,165,114,0.15)', border: '1px solid rgba(197,165,114,0.5)', borderRadius: '30px', padding: '7px 20px', color: '#C5A572', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: '700', marginBottom: '24px' }}>
            🇯🇵&nbsp; Japanese Expat Housing · 日本人向け住宅
          </div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(30px, 5vw, 58px)', color: '#fff', margin: '0 auto 16px', lineHeight: '1.1', maxWidth: '900px' }}>
            Japanese Expat Housing in<br />
            <span style={{ color: '#C5A572' }}>Gurugram (Gurgaon)</span>
          </h1>
          <p style={{ fontSize: 'clamp(15px, 2vw, 18px)', color: '#E6CFA1', maxWidth: '740px', margin: '0 auto 12px', lineHeight: '1.8' }}>
            グルガオンの日本人駐在員向け高級サービスアパートメント
          </p>
          <p style={{ fontSize: 'clamp(15px, 2vw, 18px)', color: '#D0C5B0', maxWidth: '740px', margin: '0 auto 36px', lineHeight: '1.8' }}>
            Furnished 3–5 BHK homes and villas for Japanese assignees and their families, with a company lease and one monthly GST invoice to your India subsidiary.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/residences" style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', backgroundColor: '#C5A572', color: '#1A3C34', padding: '16px 36px', borderRadius: '40px', textDecoration: 'none', fontSize: '16px', fontWeight: '700' }}>
              View Apartments / 物件を見る <FaArrowRight />
            </Link>
            <a href={`https://wa.me/${PHONE}?text=こんにちは。グルガオンの日本人向けサービスアパートメントを探しています。`} target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', backgroundColor: '#25D366', color: '#fff', padding: '16px 32px', borderRadius: '40px', textDecoration: 'none', fontSize: '16px', fontWeight: '700' }}>
              <FaWhatsapp size={20} /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ backgroundColor: '#F7F4EF', padding: '90px 20px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'start' }}>
          <div>
            <p style={{ fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', color: '#C5A572', fontWeight: '700', marginBottom: '14px' }}>日本人のために設計</p>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(24px, 3vw, 38px)', color: '#1A3C34', margin: '0 0 24px', lineHeight: '1.25' }}>
              Built for Japanese Professionals in Gurugram
            </h2>
            <p style={{ color: '#555', fontSize: '17px', lineHeight: '1.9', marginBottom: '28px' }}>
              Japanese assignees in Gurgaon have precise expectations — immaculate cleanliness, quiet environments, reliable infrastructure, and culturally familiar amenities. Sandane Homes delivers all of this with warm, professional service across DLF Phase 4, Golf Course Road, and Sushant Lok.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
              {[
                'Rice cookers, Japanese breakfast options & kitchen setup',
                'Quiet, secure gated communities — safe for families',
                'Homes close to DLF Cyber City and Golf Course Road',
                'Direct B2B invoicing to your Japan/India subsidiary',
                'English-speaking dedicated concierge & account manager',
              ].map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <FaCheckCircle size={16} color="#C5A572" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <span style={{ color: '#444', fontSize: '16px' }}>{p}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {[imgRoom1, imgRoom3, imgLivingRoom, imgRoom4].map((img, i) => (
              <div key={i} style={{ borderRadius: '14px', overflow: 'hidden', height: '185px' }}>
                <img src={img} alt={`Japanese expat apartment Gurugram ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* JAPANESE LANGUAGE SECTION */}
      <div style={{ backgroundColor: '#1A3C34', padding: '90px 20px', color: '#fff' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', color: '#C5A572', fontWeight: '700', marginBottom: '16px' }}>日本語でのご案内</p>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#fff', margin: '0 0 32px', lineHeight: '1.2' }}>
            グルガオン日本人駐在員向け<br />プレミアム・サービスアパートメント
          </h2>
          <p style={{ fontSize: '17px', lineHeight: '2', color: '#D0C5B0', marginBottom: '24px' }}>
            ホンダ、トヨタ、NTTデータ、富士通インドなどにご勤務される日本人駐在員の皆様へ。Sandane Homesはグルガオン（グルグラム）にて最高水準の安全性、清潔さ、そして日本人に親しみやすいアメニティを備えた高級サービスアパートメントをご提供しております。
          </p>
          <p style={{ fontSize: '17px', lineHeight: '2', color: '#D0C5B0', marginBottom: '32px' }}>
            法人直接請求に対応しております。お気軽にWhatsAppにてお問い合わせください。
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/residences" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#C5A572', color: '#1A3C34', padding: '15px 36px', borderRadius: '40px', textDecoration: 'none', fontSize: '16px', fontWeight: '700' }}>
              物件一覧を見る <FaArrowRight />
            </Link>
            <a href={`https://wa.me/${PHONE}?text=こんにちは。グルガオンの日本人向けサービスアパートメントについて詳細をお聞かせください。`} target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#25D366', color: '#fff', padding: '15px 32px', borderRadius: '40px', textDecoration: 'none', fontSize: '16px', fontWeight: '700' }}>
              <FaWhatsapp size={20} /> WhatsAppでお問い合わせ
            </a>
          </div>
        </div>
      </div>

      {/* HOUSING BY AREA (replaces the old per-company directory) */}
      <div style={{ backgroundColor: '#fff', padding: '90px 20px', borderBottom: '1px solid #E8E0D0' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3.5vw, 38px)', color: '#1A3C34', margin: '0 0 16px' }}>
              Housing by Work Area
            </h2>
            <p style={{ color: '#666', fontSize: '16px', maxWidth: '700px', margin: '0 auto', lineHeight: '1.8' }}>
              We find, lease, furnish and manage homes near where your employees work, for any company.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
            {[
              ['/serviced-homes-cyber-city-golf-course-road-gurgaon', 'Cyber City & Golf Course Road', 'Gurgaon'],
              ['/serviced-homes-near-imt-manesar', 'For IMT Manesar', 'Gurgaon'],
              ['/serviced-homes-noida-sector-62-81', 'Noida Sectors 62–81', 'Noida'],
              ['/serviced-homes-greater-noida-industrial-area', 'Greater Noida industrial areas', 'Greater Noida'],
            ].map(([to, name, city]) => (
              <Link key={to} to={to} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '24px', backgroundColor: '#FAF8F5', borderRadius: '14px', border: '1px solid #ECE7DE', textDecoration: 'none' }}>
                <div>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#C5A572', fontWeight: '700' }}>{city}</span>
                  <h3 style={{ fontSize: '17px', color: '#1A3C34', margin: '8px 0 0', fontWeight: '700', lineHeight: '1.4' }}>{name}</h3>
                </div>
                <div style={{ marginTop: '18px', display: 'flex', alignItems: 'center', gap: '6px', color: '#C5A572', fontSize: '13px', fontWeight: '700' }}>
                  See homes <FaArrowRight size={11} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* JAPANESE LIVING GUIDES */}
      <div style={{ backgroundColor: '#fff', padding: '0 20px 90px' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(24px, 3vw, 32px)', color: '#1A3C34', margin: '0 0 28px', textAlign: 'center' }}>グルガオン駐在生活ガイド</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {[
              ['/blog/gurgaon-winter-guide-japanese-expats-ja', 'グルガオンの冬：12月〜2月の暮らし方'],
              ['/blog/gurgaon-weather-by-month-ja', 'グルガオンの月別の気候と赴任時期'],
              ['/blog/gurugaon-nihonjin-muke-saabisu-apaato-fudousan-chuuzai-guido', '日本人向けサービスアパートの選び方'],
              ['/blog/gurgaon-rental-guide-japanese-expats-ja', 'グルガオンで賃貸を借りる：家探しの流れと契約の基本'],
              ['/blog/gurgaon-power-backup-rental-guide-ja', '賃貸契約前の停電対策（パワーバックアップ）'],
              ['/blog/boutique-villa-room-gurgaon-long-stay-ja', 'ブティックヴィラの個室で長期滞在'],
              ['/blog/business-trip-gurgaon-foreign-visitors-where-to-stay-ja', 'グルガオン出張の滞在先ガイド'],
              ['/blog/catarina-5bhk-villa-gurgaon-ja', 'ヴィラ一棟まるごとの長期滞在'],
              ['/blog/hiring-domestic-help-gurgaon-ja', 'メイド・コック・ドライバーの雇い方'],
              ['/blog/leaving-gurgaon-move-out-checklist-ja', '帰任・退去チェックリスト'],
              ['/blog/short-stay-expat-family-gurgaon-ja', '入居前・住み替え時の短期滞在'],
              ['/blog/long-stay-expats-gurgaon-villa-room-ja', '長期出張・プロジェクトチームの住まい'],
              ['/blog/company-party-international-team-gurgaon-ja', '歓迎会・送別会・忘年会の開き方'],
            ].map(([to, name]) => (
              <Link key={to} to={to} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', padding: '22px 24px', backgroundColor: '#FAF8F5', borderRadius: '14px', border: '1px solid #ECE7DE', textDecoration: 'none', color: '#1A3C34', fontSize: '16px', fontWeight: '700', lineHeight: '1.5' }}>
                {name} <FaArrowRight size={12} color="#C5A572" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div style={{ padding: '90px 20px', backgroundColor: '#F7F4EF' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3.5vw, 38px)', color: '#1A3C34', margin: '0 0 48px', textAlign: 'center' }}>よくある質問 — FAQ</h2>
          <p style={{ textAlign: 'center', color: '#8A7A62', fontSize: '13px', margin: '-36px 0 32px' }}>Last reviewed: <time dateTime={ANSWERS_REVIEWED.iso}>{ANSWERS_REVIEWED.label}</time></p>
          <div style={{ borderTop: '1px solid #E8E0D0' }}>{faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}</div>
        </div>
      </div>

      <CatarinaCallout eyebrow="For Japanese families who need more space" text="Catarina by Sandane Homes is an entire furnished 5 BHK villa of 6,000 sq ft in Sushant Lok 3, with a private garden, private lift, open terrace and parking: room for children, visiting parents and a home office. Residents can reach us on LINE." />

      {/* CTA */}
      <div style={{ background: 'linear-gradient(135deg, #0F1F1A 0%, #1A3C34 100%)', padding: '90px 20px', textAlign: 'center', color: '#fff' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(28px, 4vw, 46px)', margin: '0 0 18px' }}>
          Start Your Gurugram Assignment Right
        </h2>
        <p style={{ color: '#D0C5B0', fontSize: '17px', maxWidth: '560px', margin: '0 auto 40px', lineHeight: '1.8' }}>
          Contact our Japan Desk today. Availability confirmed within 2 hours.
        </p>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '32px' }}>
          <Link to="/residences" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#C5A572', color: '#1A3C34', padding: '16px 40px', borderRadius: '40px', textDecoration: 'none', fontSize: '17px', fontWeight: '700' }}>View Units <FaArrowRight /></Link>
          <a href={`https://wa.me/${PHONE}?text=こんにちは。グルガオンの日本人向けサービスアパートメントを探しています。`} target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#25D366', color: '#fff', padding: '16px 36px', borderRadius: '40px', textDecoration: 'none', fontSize: '17px', fontWeight: '700' }}>
            <FaWhatsapp size={22} /> WhatsApp
          </a>
        </div>
        <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="tel:+919711722273" style={{ color: '#C5A572', textDecoration: 'none', fontSize: '15px', display: 'flex', gap: '6px', alignItems: 'center' }}><FaPhone size={13} /> +91 97117 22273</a>
          <a href="mailto:B2B@sandanehomes.com" style={{ color: '#C5A572', textDecoration: 'none', fontSize: '15px', display: 'flex', gap: '6px', alignItems: 'center' }}><FaEnvelope size={13} /> B2B@sandanehomes.com</a>
        </div>
      </div>

      <AreaResidenceLinks area="gurugram" current="/gurugram/japanese-expat-housing" />

      <Footer />
    </div>
  );
}
