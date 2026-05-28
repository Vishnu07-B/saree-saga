'use client'

import { useCartStore } from '../store/cartStore'

export default function Navbar() {
  const { items, openCart } = useCartStore()
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <>
      <style>{`
        @media (max-width: 600px) {
          .nav-links { display: none !important; }
          .nav-cart-text { display: none !important; }
        }
      `}</style>
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, height: 64, padding: '0 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,249,240,0.96)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #E8D5D8', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>

        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 38, height: 38, background: 'linear-gradient(135deg, #7B1A2E, #C9A84C)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>🪡</div>
          <span style={{ fontSize: '1.4rem', fontWeight: 700, color: '#7B1A2E', fontFamily: 'Georgia, serif' }}>
            Saree<span style={{ color: '#C9A84C' }}>Co</span>
          </span>
        </a>

        <ul className="nav-links" style={{ display: 'flex', gap: 32, listStyle: 'none', margin: 0, padding: 0 }}>
          {['Home', 'Collection', 'Contact'].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} style={{ color: '#4A2030', fontSize: '0.95rem', fontWeight: 500, textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#7B1A2E'}
                onMouseLeave={e => e.target.style.color = '#4A2030'}>
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button onClick={openCart} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 18px', background: '#7B1A2E', color: 'white', border: 'none', borderRadius: 30, fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', flexShrink: 0 }}>
          🛒 <span className="nav-cart-text">Cart</span>
          {count > 0 && (
            <span style={{ background: '#C9A84C', color: '#5A1020', fontSize: '0.72rem', fontWeight: 700, width: 20, height: 20, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {count}
            </span>
          )}
        </button>
      </nav>
    </>
  )
}
