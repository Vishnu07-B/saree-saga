'use client'

import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Contact({ showToast }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', saree_type: '', budget: '', details: '' })
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [infoRef, infoVisible] = useScrollAnimation()
  const [formRef, formVisible] = useScrollAnimation()

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.saree_type) { alert('Please fill all required fields.'); return }
    setLoading(true)
    const res = await fetch('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    setLoading(false)
    if (data.success) {
      setSuccess(true)
      showToast('Request sent successfully!')
    }
  }

  return (
    <section id="contact" style={{ padding: '80px 5%', background: 'white' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 64, alignItems: 'start' }}>

        {/* Info */}
        <div ref={infoRef} className={`fade-left ${infoVisible ? 'visible' : ''}`}>
          <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2.5px', color: '#7B1A2E', marginBottom: 10 }}>Custom Request</span>
          <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '2rem', color: '#1A0A0E', margin: '12px 0 14px' }}>Can't Find What You're Looking For?</h2>
          <p style={{ color: '#8B6070', lineHeight: 1.8, marginBottom: 36 }}>Tell us the type or category of saree you need — we'll source it for you. Whether it's a rare weave, a specific occasion, or a custom colour, we've got you covered.</p>

          {[
            ['📍', 'Location', 'Hyderabad, Telangana'],
            ['✉️', 'Email', 'sareeco.official@gmail.com'],
            ['🕐', 'Business Hours', 'Mon – Sun, 9 AM – 9 PM'],
          ].map(([icon, label, value]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg, #7B1A2E, #9B2A3E)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>{icon}</div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.78rem', fontWeight: 500, color: '#8B6070', marginBottom: 2 }}>{label}</strong>
                <span style={{ fontSize: '0.93rem', color: '#1A0A0E', fontWeight: 600 }}>{value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div ref={formRef} className={`fade-right ${formVisible ? 'visible' : ''}`} style={{ background: '#FFF9F0', padding: 36, borderRadius: 20, border: '1px solid #E8D5D8' }}>
          {!success ? (
            <>
              <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.35rem', color: '#7B1A2E', marginBottom: 22 }}>Request a Saree</h3>

              {[
                ['Your Name', 'name', 'text', 'Full name', true],
                ['Email Address', 'email', 'email', 'your@email.com', true],
                ['Phone Number', 'phone', 'tel', '+91 98765 43210', false],
              ].map(([label, key, type, ph, required]) => (
                <div key={key} style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#4A2030', marginBottom: 6 }}>{label}{required ? ' *' : ''}</label>
                  <input type={type} placeholder={ph} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                    style={{ width: '100%', padding: '11px 15px', border: '2px solid #E8D5D8', borderRadius: 10, fontSize: '0.93rem', outline: 'none', fontFamily: 'inherit', background: 'white', boxSizing: 'border-box' }} />
                </div>
              ))}

              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#4A2030', marginBottom: 6 }}>Saree Type / Category *</label>
                <input type="text" placeholder="e.g. Banarasi Silk, Bridal Kanjivaram, Cotton Handloom..." value={form.saree_type} onChange={e => setForm({ ...form, saree_type: e.target.value })}
                  style={{ width: '100%', padding: '11px 15px', border: '2px solid #E8D5D8', borderRadius: 10, fontSize: '0.93rem', outline: 'none', fontFamily: 'inherit', background: 'white', boxSizing: 'border-box' }} />
              </div>

              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#4A2030', marginBottom: 6 }}>Budget (optional)</label>
                <input type="text" placeholder="e.g. ₹5,000 – ₹15,000" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}
                  style={{ width: '100%', padding: '11px 15px', border: '2px solid #E8D5D8', borderRadius: 10, fontSize: '0.93rem', outline: 'none', fontFamily: 'inherit', background: 'white', boxSizing: 'border-box' }} />
              </div>

              <div style={{ marginBottom: 22 }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#4A2030', marginBottom: 6 }}>Additional Details (optional)</label>
                <textarea placeholder="Colour preference, occasion, any other details..." value={form.details} onChange={e => setForm({ ...form, details: e.target.value })}
                  style={{ width: '100%', padding: '11px 15px', border: '2px solid #E8D5D8', borderRadius: 10, fontSize: '0.93rem', outline: 'none', fontFamily: 'inherit', minHeight: 88, resize: 'vertical', background: 'white', boxSizing: 'border-box' }} />
              </div>

              <button onClick={handleSubmit} disabled={loading}
                style={{ width: '100%', padding: '13px 30px', borderRadius: 30, background: loading ? '#B09050' : '#C9A84C', color: '#5A1020', fontSize: '0.97rem', fontWeight: 700, border: 'none', cursor: loading ? 'not-allowed' : 'pointer' }}>
                {loading ? 'Sending...' : 'Send Request →'}
              </button>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '16px 0' }}>
              <div style={{ width: 72, height: 72, background: '#E8F5E9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 18px' }}>✓</div>
              <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', color: '#2E7D32', marginBottom: 8 }}>Request Sent!</h3>
              <p style={{ color: '#8B6070', fontSize: '0.9rem' }}>We'll get back to you within 24 hours.</p>
              <button onClick={() => { setSuccess(false); setForm({ name: '', email: '', phone: '', saree_type: '', budget: '', details: '' }) }}
                style={{ marginTop: 24, display: 'block', width: '100%', padding: 12, background: '#7B1A2E', color: 'white', border: 'none', borderRadius: 10, fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer' }}>
                Send Another
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
