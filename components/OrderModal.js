'use client'

import { useEffect, useState } from 'react'
import { useCartStore } from '../store/cartStore'

export default function OrderModal({ showToast }) {
  const [open, setOpen] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const { items, clearCart } = useCartStore()
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  const count = items.reduce((s, i) => s + i.qty, 0)

  useEffect(() => {
    const handler = () => setOpen(true)
    document.addEventListener('openOrderModal', handler)
    return () => document.removeEventListener('openOrderModal', handler)
  }, [])

  const [submitting, setSubmitting] = useState(false)

  const handleOrder = async () => {
    if (!form.name || !form.phone) { alert('Please fill name and phone number.'); return }
    if (submitting) return
    setSubmitting(true)
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, items, total })
    })
    const data = await res.json()
    if (data.success) {
      setSuccess(true)
    } else {
      alert('Something went wrong: ' + (data.error || 'Please try again.'))
      setSubmitting(false)
    }
  }

  if (!open) return null

  return (
    <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: 20, padding: 38, width: '100%', maxWidth: 460, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 24px 60px rgba(0,0,0,0.22)' }}>

        {!success ? (
          <>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '1.5rem', color: '#7B1A2E', marginBottom: 6 }}>Complete Your Order</h2>
            <p style={{ color: '#8B6070', fontSize: '0.88rem', marginBottom: 26 }}>Cash on delivery available. We'll call to confirm.</p>

            {[['Full Name', 'name', 'text', 'Your full name', true], ['Email Address', 'email', 'email', 'your@email.com', false], ['Phone Number', 'phone', 'tel', '+91 98765 43210', true]].map(([label, key, type, ph, required]) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#4A2030', marginBottom: 6 }}>{label}{required ? ' *' : ''}</label>
                <input type={type} placeholder={ph} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                  style={{ width: '100%', padding: '11px 15px', border: '2px solid #E8D5D8', borderRadius: 10, fontSize: '0.93rem', outline: 'none', fontFamily: 'inherit' }} />
              </div>
            ))}

            <div style={{ background: '#FFF9F0', borderRadius: 10, padding: '14px 16px', margin: '20px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span style={{ color: '#8B6070' }}>Items ({count})</span>
                <span style={{ fontWeight: 600 }}>{'₹' + total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button onClick={() => setOpen(false)} style={{ flex: 1, padding: 11, border: '2px solid #E8D5D8', background: 'white', color: '#4A2030', borderRadius: 10, fontSize: '0.93rem', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleOrder} disabled={submitting} style={{ flex: 2, padding: 11, background: submitting ? '#9B3A4E' : '#7B1A2E', color: 'white', border: 'none', borderRadius: 10, fontSize: '0.93rem', fontWeight: 700, cursor: submitting ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                {submitting ? <><span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTop: '2px solid white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />Placing Order...</> : 'Confirm Order'}
              </button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{ width: 72, height: 72, background: '#E8F5E9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 18px' }}>✓</div>
            <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', color: '#2E7D32', marginBottom: 8 }}>Order Placed!</h3>
            <p style={{ color: '#8B6070', fontSize: '0.9rem' }}>Thank you! We'll call you shortly to confirm.</p>
            <button onClick={() => { setOpen(false); setSuccess(false); setForm({ name: '', email: '', phone: '' }); clearCart() }}
              style={{ marginTop: 24, display: 'block', width: '100%', padding: 13, background: '#7B1A2E', color: 'white', border: 'none', borderRadius: 10, fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer' }}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
