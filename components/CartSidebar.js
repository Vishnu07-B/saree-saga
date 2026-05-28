'use client'

import { useCartStore } from '../store/cartStore'

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQty } = useCartStore()
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  const formatPrice = (p) => '₹' + p.toLocaleString('en-IN')

  return (
    <>
      {/* Overlay */}
      {isOpen && <div onClick={closeCart} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.52)', zIndex: 200 }} />}

      {/* Sidebar */}
      <aside style={{ position: 'fixed', top: 0, right: isOpen ? 0 : '-100vw', width: 'min(420px, 100vw)', height: '100vh', display: 'flex', flexDirection: 'column', background: 'white', zIndex: 300, boxShadow: '-12px 0 40px rgba(0,0,0,0.1)', transition: 'right 0.35s cubic-bezier(0.4,0,0.2,1)' }}>

        {/* Header */}
        <div style={{ padding: '22px 24px', background: '#7B1A2E', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '1.15rem', fontFamily: 'Georgia, serif' }}>🛒 Your Cart ({items.reduce((s, i) => s + i.qty, 0)})</h2>
          <button onClick={closeCart} style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', fontSize: '1rem', cursor: 'pointer' }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#8B6070' }}>
              <div style={{ fontSize: '3rem', opacity: 0.38, marginBottom: 14 }}>🛍️</div>
              <p style={{ fontWeight: 600, marginBottom: 6 }}>Your cart is empty</p>
              <p style={{ fontSize: '0.85rem' }}>Add some beautiful sarees!</p>
            </div>
          ) : items.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: 12, padding: '14px 0', borderBottom: '1px solid #E8D5D8', alignItems: 'center' }}>
              <div style={{ width: 64, height: 78, borderRadius: 10, background: item.color, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#1A0A0E', marginBottom: 3 }}>{item.name}</div>
                <div style={{ fontSize: '0.73rem', color: '#8B6070', marginBottom: 8 }}>{item.category}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {[-1, null, 1].map((delta, idx) => delta === null ? (
                    <span key="qty" style={{ fontSize: '0.88rem', fontWeight: 700, minWidth: 18, textAlign: 'center' }}>{item.qty}</span>
                  ) : (
                    <button key={idx} onClick={() => updateQty(item.id, item.qty + delta)}
                      style={{ width: 26, height: 26, borderRadius: '50%', border: '1px solid #E8D5D8', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>
                      {delta === -1 ? '−' : '+'}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: '#8B6070', cursor: 'pointer', fontSize: '0.85rem' }}>✕</button>
                <div style={{ fontWeight: 700, color: '#7B1A2E', fontSize: '0.92rem' }}>{'₹' + (item.price * item.qty).toLocaleString('en-IN')}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid #E8D5D8', background: '#FAFAFA' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: '0.95rem', color: '#4A2030' }}>Total Amount</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 700, color: '#7B1A2E', fontFamily: 'Georgia, serif' }}>{formatPrice(total)}</span>
            </div>
            <button
              onClick={() => { closeCart(); document.dispatchEvent(new CustomEvent('openOrderModal')) }}
              style={{ width: '100%', padding: 14, borderRadius: 12, background: '#7B1A2E', color: 'white', border: 'none', fontSize: '0.98rem', fontWeight: 700, cursor: 'pointer' }}>
              Place Order →
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
