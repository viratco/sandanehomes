import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SEO from '../SEO';
import Header from '../Header';
import Footer from '../Footer';
import BlogContent from '../BlogContent';
import { blogPosts } from '../../data/blogPosts';
import { GURUGRAM_HUB_PATH } from '../../data/gurugramResidences';
import OwnerContactLine from '../OwnerContactLine';
import ResidenceSearchLinks from '../ResidenceSearchLinks';
import { FaWhatsapp, FaArrowLeft, FaRegClock, FaRegCalendarAlt, FaChevronDown } from 'react-icons/fa';
import './Blog.css';
import './SandaneHomes.css';

const DEFAULT_OG_IMAGE = 'https://www.sandanehomes.com/residences-og.jpg';

// Posts about Gurugram (matched on slug/title only — tags also mention Gurgaon on Noida posts)
// lead with the Gurugram residences, with a smaller secondary link to Greater Noida.
const GURUGRAM_POST_RE = /gurgaon|gurugram|guruagron|グルガオン|グルグラム|구르가온|구루가온|구루그람|古尔冈|古鲁格拉姆/i;
const GREATER_NOIDA_PATH = '/serviced-apartments-greater-noida';

// Posts written for property owners (leasing, master lease, monetizing a flat or building)
// get owner calls to action instead of guest ones, pointing to the matching partner page.
const OWNER_POST_RE = /owner|landlord|partner-with|partnering|master-lease|master lease|monetiz|rental-income|rental income|lease-to-company|lease to company|on-company-lease|on-corporate-lease|company lease|give-(flat|building|floor|property|house)|earn-with|earn-revenue|property-management|rental-yield|yield-maxim|managed-leasing|managed leasing|homestay-club|passive-revenue|guaranteed-rent|guaranteed revenue|revenue-share|subleas/i;
const getOwnerCta = (post) => {
    const text = `${post.slug} ${post.title}`;
    if (!OWNER_POST_RE.test(text)) return null;
    const isGurugram = GURUGRAM_POST_RE.test(text);
    const isNoida = !isGurugram && /noida|yamuna/i.test(text);
    const isBuilding = /building|tower|floor|guest-house|block/i.test(post.slug);
    const city = isGurugram ? 'Gurugram' : isNoida ? 'Greater Noida' : 'Delhi NCR';
    const path = isGurugram
        ? (isBuilding ? '/partner/gurugram-building-owners' : '/partner/gurugram-home-owners')
        : isNoida && isBuilding ? '/partner/greater-noida-building-owners' : '/partner/apply';
    return {
        path,
        hero: 'Get a Lease Proposal for Your Property \u2192',
        suites: 'List Your Property \u2192',
        eyebrow: 'For Property Owners',
        bannerTitle: isBuilding ? 'Lease Your Building to Sandane Homes' : 'Lease Your Property to Sandane Homes',
        bannerText: 'Share your flat, floor or building details. We review it and reply with a written proposal, fixed monthly rent or revenue share, usually within 24 hours.',
        bannerButton: 'Get Your Property Proposal \u2192',
        title: `Own a property in ${city}?`,
        text: 'Send us your property details for a written lease proposal, or talk to our acquisitions team on WhatsApp.',
        button: 'Get a Proposal \u2192',
        whatsapp: 'WhatsApp Our Team',
        whatsappText: `Hi Sandane Homes, I read your article and I own a property in ${city}. I would like a lease proposal.`,
    };
};
// Catarina guides (parties, staycations, rooms) lead to the villa, not the monthly residences,
// and use Catarina's own WhatsApp number.
const CATARINA_CATEGORIES = {
    Celebrations: '/catarina/party-villa-gurgaon',
    'Events & Shoots': '/catarina/events-gurgaon',
    'Corporate Events': '/catarina/corporate-offsite-venue-gurgaon',
    Staycations: '/catarina/staycation-gurgaon',
    'Boutique Stays': '/catarina/room-in-villa-gurgaon',
    'Expat Stays': '/catarina-villa-sushant-lok-3-gurgaon',
};
const getCatarinaCta = (post) => {
    const path = CATARINA_CATEGORIES[post.category];
    if (!path || (post.lang && post.lang !== 'en')) return null;
    const content = typeof post.content === 'string' ? post.content : JSON.stringify(post.content || '');
    if (!content.includes('/catarina')) return null;
    const rooms = post.category === 'Boutique Stays';
    return {
        path,
        phone: '918826269690',
        hero: rooms ? 'See Rooms at Catarina \u2192' : 'See Catarina, Our Private Villa \u2192',
        suites: 'View Catarina \u2192',
        bannerTitle: rooms ? 'Rooms at Catarina by Sandane Homes' : 'Catarina by Sandane Homes',
        bannerText: rooms
            ? 'Ensuite rooms in a private 5 BHK villa in Sushant Lok 3, Gurgaon, near Golf Course Road, by the night, week or month. Daily housekeeping, parking and pets included.'
            : 'A private 5 BHK villa in Sushant Lok 3, Gurgaon, near Golf Course Road, for up to 20 guests: rooftop lawn, courtyard, bar lounge and home theatre. Book it by the day for a party or for the night.',
        bannerButton: rooms ? 'See Rooms and Availability \u2192' : 'See Catarina \u2192',
        title: rooms ? 'Looking for a room in Gurgaon?' : 'Planning something in Gurgaon?',
        text: 'Message us on WhatsApp with your date and the number of guests, and we will reply with availability.',
        button: 'View Catarina \u2192',
        whatsapp: 'WhatsApp Catarina',
        whatsappText: 'Hello, I read your guide and I would like to check availability at Catarina.',
    };
};
const GURUGRAM_CTA = {
    en: {
        hero: 'Explore Our Gurugram Residences →',
        suites: 'View Gurugram Residences →',
        bannerTitle: 'Serviced Residences in Gurugram',
        bannerText: 'Fully furnished 3BHK and 4BHK residences at Conscient Hines Elevate (Sector 58), Green Meadows and Sushant Lok Block A (Sector 27), and Catarina, a 5BHK villa in Sushant Lok 3. Daily housekeeping, GST invoicing for companies, and stays from one month.',
        bannerButton: 'View Gurugram Residences →',
        noidaText: 'Also in Greater Noida: furnished suites in Jaypee Greens and Ansal Golf Links.',
        noidaLink: 'View Greater Noida residences →',
        title: 'Looking for a home in Gurugram?',
        text: 'Compare our Gurugram residences or message our team on WhatsApp for availability.',
        button: 'Explore Residences →',
        whatsapp: 'WhatsApp Us',
        whatsappText: 'Hello, I read your blog post and I would like to know more about your serviced residences in Gurugram',
    },
    ja: {
        hero: 'グルガオンの物件を見る →',
        suites: '物件を見る →',
        bannerTitle: 'グルガオンのサービスレジデンス',
        bannerText: 'セクター58のコンシエント・ハインズ・エレベート、セクター27のグリーン・メドウズとスシャントロク ブロックAで、家具付きの3BHK・4BHKをご用意しています。毎日の清掃、法人向けGST請求書、1か月からのご滞在に対応します。',
        bannerButton: 'グルガオンの物件を見る →',
        noidaText: 'グレーターノイダ（ジェイピー・グリーンズ、アンサル・ゴルフリンクス）にも家具付きスイートがあります。',
        noidaLink: 'グレーターノイダの物件を見る →',
        title: 'グルガオンで住まいをお探しですか？',
        text: 'レジデンスを比較いただくか、WhatsAppで空室状況をお気軽にお問い合わせください。',
        button: '物件を見る →',
        whatsapp: 'WhatsAppで問い合わせ',
        whatsappText: 'こんにちは。ブログを拝見し、グルガオンのサービスレジデンスについてお問い合わせしたいです。',
    },
    ko: {
        hero: '구르가온 레지던스 보기 →',
        suites: '레지던스 보기 →',
        bannerTitle: '구르가온 서비스 레지던스',
        bannerText: '섹터 58의 콘시언트 하인스 엘리베이트, 섹터 27의 그린 메도우즈와 수샨트 록 블록 A에서 가구가 갖춰진 3BHK·4BHK를 제공합니다. 매일 청소, 법인 GST 인보이스, 1개월부터 숙박이 가능합니다.',
        bannerButton: '구르가온 레지던스 보기 →',
        noidaText: '그레이터 노이다(제이피 그린스, 안살 골프 링크스)에도 가구가 갖춰진 스위트가 있습니다.',
        noidaLink: '그레이터 노이다 레지던스 보기 →',
        title: '구르가온에서 숙소를 찾고 계신가요?',
        text: '레지던스를 비교해 보시거나 WhatsApp으로 예약 가능 여부를 문의해 주세요.',
        button: '레지던스 보기 →',
        whatsapp: 'WhatsApp 문의',
        whatsappText: '안녕하세요. 블로그를 보고 구르가온 서비스 레지던스에 대해 문의드립니다.',
    },
    zh: {
        hero: '查看古尔冈服务式公寓 →',
        suites: '查看古尔冈房源 →',
        bannerTitle: '古尔冈服务式公寓',
        bannerText: '位于 Sector 58 的 Conscient Hines Elevate，以及 Sector 27 的 Green Meadows 与 Sushant Lok Block A，提供全套家具的 3BHK 与 4BHK 公寓；另有位于 Sushant Lok 3 的 5BHK 别墅 Catarina。每日保洁、企业 GST 发票，一个月起租。',
        bannerButton: '查看古尔冈房源 →',
        noidaText: '我们在大诺伊达（Jaypee Greens、Ansal Golf Links）也提供全套家具的套房。',
        noidaLink: '查看大诺伊达房源 →',
        title: '正在寻找古尔冈的理想居所？',
        text: '比较我们在古尔冈的公寓，或通过 WhatsApp 联系我们查询空房。',
        button: '查看精选房源 →',
        whatsapp: '微信 / WhatsApp 咨询',
        whatsappText: '您好，我看了贵司的博客，想咨询古尔冈服务式公寓。',
    },
};

const getBlogPost = (slug) => blogPosts.find(p => p.slug === slug);
const getRelatedPosts = (currentSlug, count = 3) => {
    const current = getBlogPost(currentSlug);
    if (!current) return blogPosts.slice(0, count);
    const related = blogPosts.filter(p => p.slug !== currentSlug && p.category === current.category);
    if (related.length >= count) return related.slice(0, count);
    const remaining = blogPosts.filter(p => p.slug !== currentSlug && !related.includes(p));
    return [...related, ...remaining].slice(0, count);
};

const formatDate = (dateStr) => {
    try {
        if (!dateStr) return '';
        const parsed = new Date(dateStr);
        if (isNaN(parsed.getTime())) return String(dateStr);
        return parsed.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
        return String(dateStr || '');
    }
};

// Mirrors generate-seo.js: never throw on a missing/unparseable date, and never
// emit a publish date in the future.
const toIsoDate = (dateStr) => {
    try {
        if (!dateStr) return new Date().toISOString();
        const parsed = new Date(dateStr);
        const now = new Date();
        return (isNaN(parsed.getTime()) || parsed > now ? now : parsed).toISOString();
    } catch {
        return new Date().toISOString();
    }
};

const BlogPost = () => {
    const { slug } = useParams();
    const PHONE = '919711722273';
    const post = getBlogPost(slug);
    const [openFaqIndex, setOpenFaqIndex] = useState(0);

    if (!post) {
        return (
            <div className="catarina-services sandane-homes-page">
                <SEO
                    title="Post Not Found | Sandane Homes Journal"
                    description="This blog post could not be found."
                    canonical="https://www.sandanehomes.com/blog"
                />
                <Header showTopBar={false} />
                <div style={{ padding: '160px 20px', textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '36px', color: '#1A3C34', marginBottom: '20px' }}>
                        Post Not Found
                    </h1>
                    <p style={{ color: '#666', fontSize: '17px', marginBottom: '36px' }}>
                        The article you're looking for doesn't exist or may have been moved.
                    </p>
                    <Link
                        to="/blog"
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '10px',
                            backgroundColor: '#1A3C34', color: 'white',
                            padding: '14px 30px', borderRadius: '30px', fontWeight: '600',
                        }}
                    >
                        <FaArrowLeft /> Back to Journal
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    const isZh = post.lang === 'zh-CN' || post.lang === 'zh';
    const gurugramCta = GURUGRAM_POST_RE.test(`${post.slug} ${post.title}`)
        ? GURUGRAM_CTA[isZh ? 'zh' : post.lang] || GURUGRAM_CTA.en
        : null;
    const ownerCta = getOwnerCta(post);
    const catarinaCta = ownerCta ? null : getCatarinaCta(post);
    const cta = ownerCta || catarinaCta || gurugramCta;
    const residencesPath = ownerCta ? ownerCta.path : catarinaCta ? catarinaCta.path : gurugramCta ? GURUGRAM_HUB_PATH : '/residences';
    // Marks owner CTAs so OwnerClickTracker records their clicks as owner events.
    const ownerSource = ownerCta ? 'blog_owner_cta' : undefined;
    const canonical = isZh
        ? `https://www.sandanehomes.com/zh/${post.slug}`
        : `https://www.sandanehomes.com/blog/${post.slug}`;

    const ogImage = post.coverImage
        ? (post.coverImage.startsWith('http') ? post.coverImage : `https://www.sandanehomes.com${post.coverImage}`)
        : DEFAULT_OG_IMAGE;

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription || post.excerpt,
        image: ogImage,
        datePublished: toIsoDate(post.date || post.publishDate),
        dateModified: toIsoDate(post.date || post.publishDate),
        author: { '@type': 'Organization', name: post.author || 'Sandane Homes' },
        publisher: {
            '@type': 'Organization',
            name: 'Sandane Homes',
            logo: { '@type': 'ImageObject', url: 'https://www.sandanehomes.com/logo.png' },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        url: canonical,
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: isZh ? '首页' : 'Home', item: 'https://www.sandanehomes.com/' },
            { '@type': 'ListItem', position: 2, name: isZh ? '博客' : 'Blog', item: 'https://www.sandanehomes.com/blog' },
            { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
        ],
    };

    const faqSchema = post.faqs && post.faqs.length > 0 ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
            }
        }))
    } : null;

    const relatedPosts = getRelatedPosts(post.slug, 3);

    const heroBackgroundStyle = post.coverImage
        ? { backgroundImage: `url(${post.coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
        : { background: post.coverGradient || '#1A3C34' };

    const hreflang = isZh ? [
        { lang: 'zh-CN', href: canonical },
        { lang: 'zh', href: canonical },
        { lang: 'en', href: `https://www.sandanehomes.com/blog/${post.slug}` },
        { lang: 'x-default', href: canonical }
    ] : [
        { lang: 'en', href: canonical },
        { lang: 'x-default', href: canonical }
    ];

    const schemas = [articleSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])];

    return (
        <div className="catarina-services sandane-homes-page">
            <SEO
                title={post.metaTitle || `${post.title} | Sandane Homes`}
                description={post.metaDescription || post.excerpt}
                canonical={canonical}
                noindex={Boolean(post.noindex)}
                ogImage={ogImage}
                ogType="article"
                lang={post.lang || 'en'}
                hreflang={hreflang}
                schema={schemas}
            />

            <Header showTopBar={false} />

            {/* ── HERO ── */}
            <div
                className="catarina-hero"
                style={{
                    ...heroBackgroundStyle,
                    padding: '140px 20px 90px',
                    minHeight: '58vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    textAlign: 'center',
                    position: 'relative',
                }}
            >
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.75) 100%)' }} />

                <div style={{ position: 'relative', zIndex: 2, maxWidth: '820px' }}>
                    <span
                        style={{
                            display: 'inline-block', backgroundColor: '#C5A572', color: '#fff',
                            fontSize: '12px', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase',
                            padding: '7px 16px', borderRadius: '20px', marginBottom: '22px',
                        }}
                    >
                        {post.category}
                    </span>
                    <h1 className="catarina-title" style={{ fontSize: '42px', lineHeight: '1.25', margin: 0 }}>
                        {post.title}
                    </h1>
                    {post.subtitle && (
                        <p style={{ fontSize: '18px', color: '#eee', maxWidth: '650px', margin: '18px auto 0', lineHeight: '1.7' }}>
                            {post.subtitle}
                        </p>
                    )}
                    <div style={{ display: 'flex', gap: '22px', justifyContent: 'center', marginTop: '24px', color: '#eee', fontSize: '14px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <FaRegCalendarAlt /> {post.date || post.publishDate}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <FaRegClock /> {post.readTime}
                        </span>
                    </div>
                    <div style={{ marginTop: '30px' }}>
                        <Link
                            to={residencesPath}
                            data-owner-source={ownerSource}
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '10px',
                                backgroundColor: '#C5A572', color: '#1A3C34',
                                padding: '14px 32px', borderRadius: '30px',
                                textDecoration: 'none', fontSize: '16px', fontWeight: 'bold',
                                boxShadow: '0 4px 20px rgba(197,165,114,0.4)',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={e => { e.currentTarget.style.backgroundColor = '#fff'; e.currentTarget.style.color = '#1A3C34'; }}
                            onMouseOut={e => { e.currentTarget.style.backgroundColor = '#C5A572'; e.currentTarget.style.color = '#1A3C34'; }}
                        >
                            {cta ? cta.hero : isZh ? '探索 Residences by Sandane Homes 精选高级公寓 \u2192' : 'Explore Residences by Sandane Homes \u2192'}
                        </Link>
                    </div>
                </div>
            </div>

            {/* ── BREADCRUMB ── */}
            <div style={{ backgroundColor: '#fff', borderBottom: '1px solid #eee', padding: '18px 20px' }}>
                <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', fontSize: '14px', color: '#888' }}>
                    <div>
                        <Link to="/" style={{ color: '#888' }}>{isZh ? '首页' : 'Home'}</Link> <span style={{ margin: '0 8px' }}>/</span>
                        <Link to="/blog" style={{ color: '#888' }}>{isZh ? '博客文章' : 'Blog'}</Link> <span style={{ margin: '0 8px' }}>/</span>
                        <span style={{ color: '#1A3C34', fontWeight: '600' }}>{post.title}</span>
                    </div>
                    <Link
                        to={residencesPath}
                        data-owner-source={ownerSource}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '6px',
                            color: '#C5A572', fontWeight: '700', textDecoration: 'none',
                            fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px'
                        }}
                    >
                        {cta ? cta.suites : isZh ? '查看精选公寓房源 \u2192' : 'View Serviced Suites \u2192'}
                    </Link>
                </div>
            </div>

            {/* ── CONTENT ── */}
            <div style={{ padding: '60px 20px 0', backgroundColor: '#fff' }}>
                <BlogContent blocks={post.content} />
            </div>

            {/* ── INLINE RESIDENCES BANNER CTA ── */}
            <div style={{ padding: '20px 20px 40px', backgroundColor: '#fff' }}>
                <div data-owner-source={ownerSource} style={{
                    maxWidth: '760px', margin: '0 auto',
                    background: 'linear-gradient(135deg, #F5EFEB 0%, #E6DFD5 100%)',
                    borderRadius: '16px', padding: '36px 30px',
                    border: '1px solid #D5C7B5',
                    boxShadow: '0 8px 30px rgba(26,60,52,0.08)',
                    textAlign: 'center'
                }}>
                    <span style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', color: '#C5A572', fontWeight: '800' }}>
                        {ownerCta ? ownerCta.eyebrow : 'Sandane Homes Collection'}
                    </span>
                    <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '26px', color: '#1A3C34', margin: '12px 0' }}>
                        {cta ? cta.bannerTitle : isZh ? '探索 Sandane Homes 奢华服务式公寓' : 'Explore Our Luxury Serviced Residences'}
                    </h3>
                    <p style={{ color: '#555', fontSize: '15px', maxWidth: '560px', margin: '0 auto 24px', lineHeight: '1.6' }}>
                        {cta ? cta.bannerText : isZh
                            ? '为您打造的全套家具、每日保洁、具备完整烹饪设施的 3–4 居室住宅。位于 Jaypee Greens 与 Ansal Golf Links 等高端门禁社区。'
                            : 'Discover fully furnished 3–5 BHK homes and villas in Greater Noida\'s gated societies like Jaypee Greens & Ansal Golf Links.'}
                    </p>
                    <Link
                        to={residencesPath}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '10px',
                            backgroundColor: '#1A3C34', color: '#fff',
                            padding: '14px 32px', borderRadius: '30px',
                            textDecoration: 'none', fontSize: '16px', fontWeight: '700',
                            boxShadow: '0 4px 15px rgba(26,60,52,0.2)',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseOver={e => { e.currentTarget.style.backgroundColor = '#C5A572'; e.currentTarget.style.color = '#1A3C34'; }}
                        onMouseOut={e => { e.currentTarget.style.backgroundColor = '#1A3C34'; e.currentTarget.style.color = '#fff'; }}
                    >
                        {cta ? cta.bannerButton : isZh ? '查看所有可预订房源 \u2192' : 'View All Available Residences \u2192'}
                    </Link>
                    {ownerCta && <OwnerContactLine form={ownerSource} />}
                    {gurugramCta && !ownerCta && !catarinaCta && (
                        <p style={{ color: '#777', fontSize: '13px', margin: '20px auto 0', maxWidth: '560px', lineHeight: '1.6' }}>
                            {gurugramCta.noidaText}{' '}
                            <Link to={GREATER_NOIDA_PATH} style={{ color: '#1A3C34', fontWeight: '600', textDecoration: 'underline' }}>
                                {gurugramCta.noidaLink}
                            </Link>
                        </p>
                    )}
                </div>
            </div>

            {/* ── FAQ ACCORDION SECTION ── */}
            {post.faqs && post.faqs.length > 0 && (
                <div style={{ padding: '50px 20px 60px', backgroundColor: '#FAF8F5', borderTop: '1px solid #EAE5DC', borderBottom: '1px solid #EAE5DC' }}>
                    <div style={{ maxWidth: '760px', margin: '0 auto' }}>
                        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                            <span style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', color: '#C5A572', fontWeight: '800' }}>
                                {isZh ? '常见问题解答' : 'Frequently Asked Questions'}
                            </span>
                            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '30px', color: '#1A3C34', marginTop: '8px' }}>
                                {isZh ? '关于本文内容的常见疑问' : 'Questions Related to This Article'}
                            </h2>
                            <div style={{ width: '40px', height: '3px', backgroundColor: '#C5A572', margin: '12px auto 0', borderRadius: '2px' }} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            {post.faqs.map((faq, index) => {
                                const isOpen = openFaqIndex === index;
                                return (
                                    <div
                                        key={index}
                                        style={{
                                            backgroundColor: '#ffffff',
                                            borderRadius: '14px',
                                            border: '1px solid #E6E1D7',
                                            boxShadow: isOpen ? '0 6px 20px rgba(26,60,52,0.06)' : '0 2px 6px rgba(0,0,0,0.02)',
                                            transition: 'all 0.3s ease',
                                            overflow: 'hidden'
                                        }}
                                    >
                                        <button
                                            onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                                            style={{
                                                width: '100%',
                                                padding: '18px 22px',
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                textAlign: 'left',
                                                background: 'none',
                                                border: 'none',
                                                cursor: 'pointer',
                                                outline: 'none',
                                                gap: '16px'
                                            }}
                                        >
                                            <span style={{ fontSize: '16px', fontWeight: '700', color: '#1A3C34', lineHeight: '1.4' }}>
                                                {faq.question}
                                            </span>
                                            <span style={{
                                                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                                                width: '28px', height: '28px', borderRadius: '50%',
                                                backgroundColor: isOpen ? '#1A3C34' : '#F0ECE4',
                                                color: isOpen ? '#C5A572' : '#1A3C34',
                                                flexShrink: 0,
                                                transition: 'all 0.3s ease',
                                                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                                            }}>
                                                <FaChevronDown size={12} />
                                            </span>
                                        </button>
                                        <div hidden={!isOpen} style={{
                                                padding: '0 22px 20px',
                                                color: '#4A5568',
                                                fontSize: '15px',
                                                lineHeight: '1.7',
                                                borderTop: '1px solid #F0ECE4',
                                                paddingTop: '14px',
                                                backgroundColor: '#FFFCF9'
                                            }}>
                                                {faq.answer}
                                            </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* ── TAGS ── */}
            {post.tags && post.tags.length > 0 && (
                <div style={{ padding: '50px 20px 60px', backgroundColor: '#fff' }}>
                    <div className="blog-card-tags" style={{ maxWidth: '760px', margin: '0 auto' }}>
                        {post.tags.map((tag) => (
                            <span key={tag} className="blog-card-tag-chip">{tag}</span>
                        ))}
                    </div>
                </div>
            )}

            {/* ── CTA ── */}
            <div data-owner-source={ownerSource} style={{
                backgroundColor: '#1A3C34',
                padding: '90px 20px', textAlign: 'center', color: 'white'
            }}>
                <h2 style={{ fontSize: '34px', marginBottom: '16px', fontFamily: 'Playfair Display, serif' }}>
                    {cta ? cta.title : isZh ? '正在寻找大诺伊达的理想居所？' : 'Looking for a home in Greater Noida?'}
                </h2>
                <p style={{ fontSize: '17px', color: '#E0E0E0', marginBottom: '40px', maxWidth: '560px', margin: '0 auto 40px' }}>
                    {cta ? cta.text : isZh
                        ? '探索我们的豪华住宅系列，或通过微信 / WhatsApp 联系我们的专属团队获得即时协助。'
                        : 'Explore our collection of luxury residences or message our team on WhatsApp for instant assistance.'}
                </p>
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link
                        to={residencesPath}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '10px',
                            backgroundColor: '#C5A572', color: '#1A3C34',
                            padding: '16px 36px', borderRadius: '40px',
                            textDecoration: 'none', fontSize: '17px', fontWeight: 'bold',
                            transition: 'transform 0.3s, background-color 0.3s'
                        }}
                        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        {cta ? cta.button : isZh ? '查看精选房源 \u2192' : 'Explore Residences \u2192'}
                    </Link>
                    <a
                        href={`https://wa.me/${cta?.phone || PHONE}?text=${encodeURIComponent(cta ? cta.whatsappText : isZh ? '您好，我了解了贵司大诺伊达服务式公寓博客，想咨询外派住宿预订。' : 'Hello, I read your blog post and I would like to know more about housing in Greater Noida')}`}
                        target="_blank" rel="noopener noreferrer"
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '12px',
                            backgroundColor: '#25D366', color: 'white',
                            padding: '16px 36px', borderRadius: '40px',
                            textDecoration: 'none', fontSize: '17px', fontWeight: 'bold',
                            transition: 'transform 0.3s'
                        }}
                        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <FaWhatsapp size={22} /> {cta ? cta.whatsapp : isZh ? '微信 / WhatsApp 咨询' : 'WhatsApp Us'}
                    </a>
                </div>
                {catarinaCta && (
                    <p style={{ fontSize: '14.5px', color: '#C9D6CF', margin: '34px auto 0', maxWidth: '760px', lineHeight: 2 }}>
                        Popular at Catarina:{' '}
                        {[
                            ['/catarina/party-villa-gurgaon', 'Party villa in Gurgaon'],
                            ['/catarina/staycation-gurgaon', 'Staycation in Gurgaon'],
                            ['/catarina/villa-booking-gurugram', 'Villa booking in Gurugram'],
                            ['/catarina/private-theatre-party-gurgaon', 'Private theatre party'],
                            ['/catarina/pet-friendly-villa-gurgaon', 'Pet-friendly villa'],
                            ['/catarina/room-in-villa-gurgaon', 'Rooms by the night'],
                        ].map(([to, text], i) => (
                            <React.Fragment key={to}>{i > 0 && ' · '}<Link to={to} style={{ color: '#E8D3A8' }}>{text}</Link></React.Fragment>
                        ))}
                    </p>
                )}
                {ownerCta && <OwnerContactLine dark form={ownerSource} />}
                {gurugramCta && !ownerCta && !catarinaCta && (
                    <p style={{ fontSize: '14px', color: '#B8C4BF', margin: '32px auto 0', maxWidth: '560px', lineHeight: '1.6' }}>
                        {gurugramCta.noidaText}{' '}
                        <Link to={GREATER_NOIDA_PATH} style={{ color: '#C5A572', fontWeight: '600', textDecoration: 'underline' }}>
                            {gurugramCta.noidaLink}
                        </Link>
                    </p>
                )}
            </div>

            {/* ── RESIDENCES PAGES FOR THIS CITY (guest posts only) ── */}
            {!ownerCta && (
                <ResidenceSearchLinks
                    city={gurugramCta ? 'gurugram' : /noida|yamuna/i.test(`${post.slug} ${post.title}`) ? 'greater-noida' : undefined}
                />
            )}

            {/* ── RELATED POSTS ── */}
            {relatedPosts.length > 0 && (
                <div style={{ padding: '90px 20px', backgroundColor: '#f9f9f9' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                        <h2 className="section-title" style={{ color: '#1A3C34', textAlign: 'center', marginBottom: '50px' }}>
                            More from the Journal
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
                            {relatedPosts.map((p) => (
                                <Link key={p.slug} to={`/blog/${p.slug}`} className="blog-card" style={{ textDecoration: 'none' }}>
                                    {p.coverImage ? (
                                        <img src={p.coverImage} alt={p.title} className="blog-card-image" loading="lazy" width="400" height="250" />
                                    ) : (
                                        <div className="blog-card-image" style={{ background: p.coverGradient || '#1A3C34' }} />
                                    )}
                                    <div className="blog-card-body">
                                        <span className="blog-card-tag">{p.category}</span>
                                        <h3 className="blog-card-title">{p.title}</h3>
                                        <p className="blog-card-excerpt">{p.excerpt}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default BlogPost;
