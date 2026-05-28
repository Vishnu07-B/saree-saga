export default function Hero() {
  return (
    <section id="home" style={{ minHeight: '88vh', padding: '60px 6%', display: 'flex', alignItems: 'center', background: 'linear-gradient(135deg, #7B1A2E 0%, #3D0D1A 55%, #18000A 100%)', position: 'relative', overflow: 'hidden' }}>

      <style>{`
        @media (max-width: 600px) {
          .hero-title { font-size: 2.2rem !important; }
          .hero-stats { gap: 24px !important; }
          .hero-buttons { flex-direction: column !important; }
          .hero-buttons a { text-align: center; justify-content: center; }
        }
      `}</style>

      {/* Glow effects */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 18% 50%, rgba(201,168,76,0.18) 0%, transparent 48%), radial-gradient(circle at 80% 15%, rgba(201,168,76,0.10) 0%, transparent 40%)' }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 580, width: '100%' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(201,168,76,0.18)', border: '1px solid rgba(201,168,76,0.35)', color: '#E8C96A', padding: '6px 16px', borderRadius: 20, fontSize: '0.82rem', fontWeight: 500, marginBottom: 24, letterSpacing: '0.5px' }}>
          ✨ Premium Saree Collection 2025
        </div>

        <h1 className="hero-title" style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, color: 'white', lineHeight: 1.2, marginBottom: 20 }}>
          Drape Yourself in{' '}
          <span style={{ color: '#C9A84C', display: 'block' }}>Timeless Elegance</span>
        </h1>

        <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
          Discover our handpicked collection of exquisite sarees — from pure Kanchipuram silk to contemporary designer weaves. Every saree tells a story.
        </p>

        <div className="hero-buttons" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <a href="#collection" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 30px', borderRadius: 30, background: '#C9A84C', color: '#5A1020', fontSize: '0.97rem', fontWeight: 700, textDecoration: 'none' }}>
            Shop Collection →
          </a>
          <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 30px', borderRadius: 30, background: 'transparent', color: 'white', border: '2px solid rgba(255,255,255,0.38)', fontSize: '0.97rem', fontWeight: 600, textDecoration: 'none' }}>
            Contact Us
          </a>
        </div>

        <div className="hero-stats" style={{ display: 'flex', gap: 40, marginTop: 48, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.14)' }}>
          {[['500+', 'Designs'], ['12+', 'Categories'], ['1000+', 'Happy Customers']].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.9rem', fontWeight: 700, color: '#C9A84C' }}>{num}</div>
              <div style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '1.2px' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
