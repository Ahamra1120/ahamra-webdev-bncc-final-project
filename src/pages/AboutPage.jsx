import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';

const FEATURES = [
  { icon: 'bag',     title: 'Thousands of Products', desc: 'Browse our massive catalog covering every category you can imagine.' },
  { icon: 'truck',   title: 'Fast Delivery',          desc: 'Get your orders delivered to your doorstep in record time.' },
  { icon: 'lock',    title: 'Secure Payment',         desc: 'Shop with confidence using our encrypted payment system.' },
  { icon: 'star',    title: 'Top Quality',            desc: 'Every product is curated and verified for the best quality.' },
  { icon: 'chat',    title: '24/7 Support',           desc: 'Our friendly team is always here to help you out.' },
  { icon: 'refresh', title: 'Easy Returns',           desc: 'Not satisfied? Return it hassle-free within 30 days.' },
];

const STATS = [
  { value: '500K+', label: 'Happy Customers' },
  { value: '50K+',  label: 'Products Listed' },
  { value: '200+',  label: 'Brands Available' },
  { value: '99%',   label: 'Satisfaction Rate' },
];

const TICKER = ['Free Shipping on Orders Over $50', 'New Arrivals Every Week', '24/7 Customer Support', 'Secure & Trusted Payments', 'Easy 30-Day Returns'];

const VALUES = [
  { icon: 'target',  label: 'Mission-Driven' },
  { icon: 'heart',   label: 'Customer First' },
  { icon: 'leaf',    label: 'Sustainable' },
  { icon: 'trending', label: 'Always Growing' },
];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, anim = 'anim-fade-up', delay = '', style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={visible ? `${anim} ${delay}` : ''} style={{ opacity: visible ? undefined : 0, ...style }}>
      {children}
    </div>
  );
}

export default function AboutPage() {
  const tickerText = [...TICKER, ...TICKER].join('   ·   ');

  return (
    <div style={{ background: 'var(--white)', overflow: 'hidden' }}>

      {/* ── Hero ─────────────────────────── */}
      <section style={{ background: 'var(--brand)', color: '#fff', padding: '6rem 1.5rem 5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', maxWidth: 720, margin: '0 auto' }}>
          <div className="anim-fade-in">
            <span style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', borderRadius: 999, padding: '6px 18px', fontSize: '0.82rem', fontWeight: 600, marginBottom: '1.5rem' }}>
              Welcome to TokoHappy
            </span>
          </div>
          <h1 className="anim-fade-up d-100" style={{ margin: '0 0 1.25rem', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1 }}>
            Shop Happy,<br />
            <span style={{ opacity: 0.72 }}>Live Happy.</span>
          </h1>
          <p className="anim-fade-up d-200" style={{ fontSize: '1.05rem', lineHeight: 1.75, opacity: 0.82, maxWidth: 520, margin: '0 auto 2.5rem' }}>
            Your ultimate destination for everything you love — quality products, great prices, and a shopping experience that puts a smile on your face.
          </p>
          <div className="anim-fade-up d-300" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/products"
              style={{ background: '#fff', color: 'var(--brand)', fontWeight: 700, textDecoration: 'none', padding: '12px 28px', borderRadius: 10, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 8 }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
            >
              <Icon name="bag" size={16} color="var(--brand)" /> Shop Now
            </Link>
            <a href="#features"
              style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 600, textDecoration: 'none', padding: '12px 28px', borderRadius: 10, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 8 }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; }}
            >
              Learn more <Icon name="arrowRight" size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ── Ticker ───────────────────────── */}
      <div style={{ background: 'var(--ink)', color: '#fff', padding: '10px 0', overflow: 'hidden' }}>
        <div className="anim-marquee" style={{ whiteSpace: 'nowrap', fontSize: '0.82rem', fontWeight: 500, opacity: 0.65 }}>
          {tickerText}
        </div>
      </div>

      {/* ── Stats ────────────────────────── */}
      <section style={{ background: 'var(--brand-light)', padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
          {STATS.map((s, i) => (
            <Reveal key={s.label} anim="anim-fade-up" delay={`d-${(i + 1) * 100}`}>
              <div style={{ background: 'var(--white)', borderRadius: 12, padding: '1.75rem 1rem', textAlign: 'center', border: '1px solid var(--border)' }}>
                <p style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--brand)', margin: '0 0 4px' }}>{s.value}</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)', margin: 0 }}>{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Features ─────────────────────── */}
      <section id="features" style={{ padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <Reveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--ink)', margin: '0 0 12px' }}>
              Why choose <span style={{ color: 'var(--brand)' }}>TokoHappy?</span>
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '1rem', maxWidth: 480, margin: '0 auto' }}>
              We go beyond selling products — we deliver an experience that keeps you coming back.
            </p>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} anim="anim-fade-up" delay={`d-${(i % 3 + 1) * 100}`}>
                <div
                  style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 12, padding: '1.5rem', transition: 'border-color 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--brand)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(79,70,229,0.1)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ width: 44, height: 44, background: 'var(--brand-light)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon name={f.icon} size={20} color="var(--brand)" />
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--ink)', margin: '0 0 6px' }}>{f.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--muted)', margin: 0, lineHeight: 1.65 }}>{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Story ────────────────────────── */}
      <section style={{ background: 'var(--brand)', color: '#fff', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <Reveal anim="anim-slide-l">
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', margin: '0 0 1rem' }}>Our Story</h2>
            <p style={{ opacity: 0.82, lineHeight: 1.75, margin: '0 0 1rem', fontSize: '0.95rem' }}>
              TokoHappy was born from a simple idea: shopping should make you happy, not stressed. Founded in 2020, we've grown from a small startup to one of Indonesia's most beloved e-commerce platforms.
            </p>
            <p style={{ opacity: 0.82, lineHeight: 1.75, margin: 0, fontSize: '0.95rem' }}>
              We believe everyone deserves quality products at fair prices. That's why we work tirelessly to bring you the best deals and the most delightful shopping experience.
            </p>
          </Reveal>

          <Reveal anim="anim-slide-r">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {VALUES.map(v => (
                <div key={v.label} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 10, padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.15)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={v.icon} size={18} color="#fff" />
                  </div>
                  <p style={{ fontSize: '0.82rem', fontWeight: 600, margin: 0, textAlign: 'center' }}>{v.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ──────────────────────────── */}
      <section style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <Reveal>
          <div style={{ maxWidth: 520, margin: '0 auto' }}>
            <div className="anim-float" style={{ width: 72, height: 72, background: 'var(--brand-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Icon name="bag" size={28} color="var(--brand)" />
            </div>
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(1.75rem, 3.5vw, 2.25rem)', color: 'var(--ink)', margin: '0 0 12px' }}>Ready to start shopping?</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '2rem', lineHeight: 1.65 }}>
              Thousands of products are waiting for you. Start your happy shopping journey today!
            </p>
            <Link to="/products"
              style={{ background: 'var(--brand)', color: '#fff', fontWeight: 700, textDecoration: 'none', padding: '13px 36px', borderRadius: 10, fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: 8, transition: 'background 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--brand-dark)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--brand)'; }}
            >
              Explore Products <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ── Footer ───────────────────────── */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '2rem 1.5rem', textAlign: 'center' }}>
        <p style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--ink)', margin: '0 0 4px' }}>
          Toko<span style={{ color: 'var(--brand)' }}>Happy</span>
        </p>
        <p style={{ color: 'var(--subtle)', fontSize: '0.82rem', margin: 0 }}>© 2024 TokoHappy. Made with care for happy shoppers.</p>
      </footer>
    </div>
  );
}
