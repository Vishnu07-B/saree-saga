'use client'

import { useState } from 'react'
import { useCartStore } from '../store/cartStore'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Products({ sarees, showToast }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const { items, addItem, openCart } = useCartStore()
  const [headerRef, headerVisible] = useScrollAnimation()
  const [filtersRef, filtersVisible] = useScrollAnimation()
  const [gridRef, gridVisible] = useScrollAnimation(0.05)

  const categories = ['All', ...new Set(sarees.map(s => s.category))]
  const filtered = activeCategory === 'All' ? sarees : sarees.filter(s => s.category === activeCategory)
  const isInCart = (id) => items.some(i => i.id === id)

  const formatPrice = (price) => '₹' + price.toLocaleString('en-IN')

  const handleAdd = (saree) => {
    addItem(saree)
    showToast(`${saree.name} added to cart!`)
  }

  return (
    <section id="collection" style={{ padding: '80px 5%', background: '#FFF9F0' }}>

      {/* Header */}
      <div ref={headerRef} className={`fade-up ${headerVisible ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: 48 }}>
        <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2.5px', color: '#7B1A2E', marginBottom: 10 }}>Our Collection</span>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '2.1rem', fontWeight: 700, color: '#1A0A0E', marginBottom: 12 }}>Exquisite Sarees for Every Occasion</h2>
        <p style={{ color: '#8B6070', fontSize: '0.97rem', maxWidth: 480, margin: '0 auto' }}>Handpicked from master weavers across India. Authentic craftsmanship, delivered to your door.</p>
      </div>

      {/* Category Filters */}
      <div ref={filtersRef} className={`stagger ${filtersVisible ? 'visible' : ''}`} style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            style={{ padding: '8px 22px', borderRadius: 25, border: `2px solid ${activeCategory === cat ? '#7B1A2E' : '#E8D5D8'}`, background: activeCategory === cat ? '#7B1A2E' : 'white', color: activeCategory === cat ? 'white' : '#4A2030', fontSize: '0.88rem', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s' }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div ref={gridRef} className={`stagger ${gridVisible ? 'visible' : ''}`} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 28 }}>
        {filtered.map(saree => (
          <div key={saree.id}
            style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', transition: 'transform 0.3s ease, box-shadow 0.3s ease', cursor: 'pointer' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-7px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(123,26,46,0.18)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.06)' }}>

            {/* Card Image */}
            <div style={{ height: 240, background: saree.color, position: 'relative', display: 'flex', alignItems: 'flex-end', padding: 18, overflow: 'hidden' }}>
              {saree.image_url && <img src={saree.image_url} alt={saree.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.52), transparent 55%)' }} />
              {!saree.image_url && <div style={{ position: 'absolute', inset: 0, opacity: 0.14, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.4) 0, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 10px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.4) 0, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 10px)' }} />}
              <span style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.28)', color: 'white', padding: '3px 12px', borderRadius: 12, fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px' }}>{saree.category}</span>
              <span style={{ position: 'relative', zIndex: 1, color: 'white', fontFamily: 'Georgia, serif', fontSize: '1.05rem', fontWeight: 700, textShadow: '0 2px 6px rgba(0,0,0,0.35)' }}>{saree.name}</span>
            </div>

            {/* Card Body */}
            <div style={{ padding: '18px 20px 20px' }}>
              <h3 style={{ fontSize: '0.97rem', fontWeight: 700, color: '#1A0A0E', marginBottom: 5, fontFamily: 'Georgia, serif' }}>{saree.name}</h3>
              <p style={{ fontSize: '0.83rem', color: '#8B6070', lineHeight: 1.55, marginBottom: 14, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{saree.description}</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '1.18rem', fontWeight: 700, color: '#7B1A2E', fontFamily: 'Georgia, serif' }}>{formatPrice(saree.price)}</span>
                <button onClick={() => handleAdd(saree)}
                  style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 16px', borderRadius: 20, background: isInCart(saree.id) ? '#2E7D32' : '#7B1A2E', color: 'white', fontSize: '0.82rem', fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'background 0.2s' }}>
                  {isInCart(saree.id) ? '✓ Added' : '+ Cart'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
