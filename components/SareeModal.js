'use client'

export default function SareeModal({ saree, onClose, onAddToCart, inCart }) {
  if (!saree) return null

  const formatPrice = (p) => '₹' + p.toLocaleString('en-IN')

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 350, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: 20, width: '100%', maxWidth: 820, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 24px 60px rgba(0,0,0,0.25)', display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>

        {/* Image */}
        <div style={{ flex: '1 1 320px', minHeight: 320, position: 'relative', background: saree.color || '#C9A84C', borderRadius: '20px 0 0 20px', overflow: 'hidden' }}>
          {saree.image_url
            ? <img src={saree.image_url} alt={saree.name} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
            : <div style={{ width: '100%', height: '100%', background: saree.color }} />
          }
          <span style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.28)', color: 'white', padding: '4px 14px', borderRadius: 12, fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
            {saree.category}
          </span>
        </div>

        {/* Details */}
        <div style={{ flex: '1 1 280px', padding: '32px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <button onClick={onClose} style={{ float: 'right', background: '#F5ECEC', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', fontSize: '0.9rem', color: '#7B1A2E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '1.5rem', color: '#1A0A0E', marginBottom: 8, paddingRight: 40 }}>{saree.name}</h2>
            <span style={{ display: 'inline-block', background: '#FFF0F3', color: '#7B1A2E', fontSize: '0.78rem', fontWeight: 600, padding: '3px 12px', borderRadius: 20, marginBottom: 18 }}>{saree.category}</span>
            <p style={{ color: '#5A3040', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: 24 }}>
              {saree.description || 'A beautiful handpicked saree from our premium collection. Each piece is crafted with care, celebrating the rich tradition of Indian textiles.'}
            </p>
          </div>

          <div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: '#7B1A2E', fontFamily: 'Georgia, serif', marginBottom: 20 }}>
              {formatPrice(saree.price)}
            </div>
            <div style={{ background: '#E8F5E9', borderRadius: 10, padding: '10px 14px', marginBottom: 20 }}>
              <p style={{ color: '#2E7D32', margin: 0, fontWeight: 600, fontSize: '0.88rem' }}>✓ Cash on Delivery Available</p>
              <p style={{ color: '#4A6040', margin: '4px 0 0', fontSize: '0.82rem' }}>We'll call you to confirm and arrange delivery.</p>
            </div>
            <button onClick={() => { onAddToCart(saree); onClose() }}
              style={{ width: '100%', padding: '13px', borderRadius: 12, background: inCart ? '#2E7D32' : '#7B1A2E', color: 'white', border: 'none', fontSize: '1rem', fontWeight: 700, cursor: 'pointer' }}>
              {inCart ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
