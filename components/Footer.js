'use client'

import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Footer() {
  const [ref, visible] = useScrollAnimation()

  return (
    <footer style={{ background: '#5A1020', color: 'rgba(255,255,255,0.75)', padding: '44px 5% 32px', textAlign: 'center' }}>
      <div ref={ref} className={`fade-up ${visible ? 'visible' : ''}`}>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.9rem', color: '#C9A84C', marginBottom: 10 }}>SareeCo</div>
        <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)', marginBottom: 22 }}>Celebrating South Indian Textile Heritage</p>
        <ul style={{ display: 'flex', justifyContent: 'center', gap: 24, listStyle: 'none', marginBottom: 22 }}>
          {[['Home', '#home'], ['Collection', '#collection'], ['Contact', '#contact']].map(([label, href]) => (
            <li key={label}><a href={href} style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.84rem', textDecoration: 'none' }}>{label}</a></li>
          ))}
        </ul>
        <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20, marginTop: 20 }}>
          © 2025 SareeCo. All rights reserved. Crafted with ❤️ for South Indian textiles.
        </p>
      </div>
    </footer>
  )
}
