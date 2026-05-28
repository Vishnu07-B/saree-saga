'use client'

import { useState, useEffect, useRef } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

const BASE_CATEGORIES = ['Silk', 'Cotton', 'Linen', 'Georgette', 'Banarasi', 'Kanjivaram', 'Chanderi']

export default function AdminPage() {
  const [password, setPassword] = useState('')
  const [auth, setAuth] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('admin_pw')
    if (saved) {
      setPassword(saved)
      setAuth(true)
    }
  }, [])
  const [sarees, setSarees] = useState([])
  const [form, setForm] = useState({ name: '', category: '', price: '', description: '', color: '#C9A84C' })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const fileRef = useRef()

  const fetchSarees = async () => {
    const { data } = await supabase.from('sarees').select('*').order('id', { ascending: false })
    if (data) setSarees(data)
  }

  useEffect(() => {
    if (auth) fetchSarees()
  }, [auth])

  const handleLogin = async (e) => {
    e.preventDefault()
    setStatus('')
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    })
    if (res.ok) { setAuth(true); localStorage.setItem('admin_pw', password) }
    else setStatus('Wrong password. Try again.')
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!form.name || !form.price) return setStatus('Name and price are required.')
    setLoading(true)
    setStatus('')

    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => fd.append(k, v))
    if (imageFile) fd.append('image', imageFile)

    const res = await fetch('/api/admin/sarees', {
      method: 'POST',
      headers: { 'x-admin-password': password },
      body: fd
    })
    const data = await res.json()

    if (data.success) {
      setStatus('✓ Saree added successfully!')
      setForm({ name: '', category: '', price: '', description: '', color: '#C9A84C' })
      setImageFile(null)
      setImagePreview(null)
      if (fileRef.current) fileRef.current.value = ''
      fetchSarees()
    } else {
      setStatus('Error: ' + data.error)
    }
    setLoading(false)
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
    const res = await fetch('/api/admin/sarees', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ id })
    })
    const data = await res.json()
    if (data.success) {
      setStatus(`"${name}" deleted.`)
      fetchSarees()
    }
  }

  if (!auth) {
    return (
      <div style={{ minHeight: '100vh', background: '#FFF9F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: 'white', padding: 48, borderRadius: 20, width: '100%', maxWidth: 400, boxShadow: '0 8px 40px rgba(0,0,0,0.1)' }}>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: '2rem', color: '#C9A84C', textAlign: 'center', marginBottom: 4 }}>SareeSaga</div>
          <p style={{ color: '#8B6070', textAlign: 'center', marginBottom: 36, fontSize: '0.9rem' }}>Admin Panel</p>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{ width: '100%', padding: '12px 16px', border: '2px solid #E8D5D8', borderRadius: 10, fontSize: '0.95rem', marginBottom: 14, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
            />
            {status && <p style={{ color: '#c0392b', fontSize: '0.85rem', marginBottom: 12 }}>{status}</p>}
            <button type="submit" style={{ width: '100%', padding: 13, background: '#7B1A2E', color: 'white', border: 'none', borderRadius: 10, fontSize: '1rem', fontWeight: 700, cursor: 'pointer' }}>
              Login →
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FFF9F0' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#7B1A2E,#3D0D1A)', padding: '18px 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', color: '#C9A84C' }}>SareeSaga Admin</div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <a href="/" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '0.85rem' }}>← View Site</a>
          <button onClick={() => { localStorage.removeItem('admin_pw'); setAuth(false); setPassword('') }}
            style={{ background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white', padding: '6px 14px', borderRadius: 8, fontSize: '0.82rem', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ padding: '36px 5%', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 32, alignItems: 'start' }}>

          {/* Add Form */}
          <div style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
            <h2 style={{ fontFamily: 'Georgia, serif', color: '#7B1A2E', fontSize: '1.2rem', marginBottom: 22 }}>Add New Saree</h2>

            <form onSubmit={handleAdd}>
              {/* Photo Upload */}
              <div
                onClick={() => fileRef.current.click()}
                style={{ height: 155, border: '2px dashed #E8D5D8', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginBottom: 18, overflow: 'hidden', background: '#FFF9F0' }}>
                {imagePreview
                  ? <img src={imagePreview} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="preview" />
                  : <><div style={{ fontSize: '2rem', marginBottom: 6 }}>📷</div><p style={{ color: '#8B6070', fontSize: '0.83rem', margin: 0 }}>Click to upload photo</p></>
                }
              </div>
              <input ref={fileRef} type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />

              {[['Saree Name *', 'name', 'text'], ['Price (₹) *', 'price', 'number']].map(([label, key, type]) => (
                <div key={key} style={{ marginBottom: 13 }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>{label}</label>
                  <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                    style={{ width: '100%', padding: '9px 13px', border: '2px solid #E8D5D8', borderRadius: 8, fontSize: '0.91rem', outline: 'none', boxSizing: 'border-box' }} />
                </div>
              ))}

              <div style={{ marginBottom: 13 }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>Category *</label>
                <input
                  list="category-options"
                  value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}
                  placeholder="Type or select a category"
                  style={{ width: '100%', padding: '9px 13px', border: '2px solid #E8D5D8', borderRadius: 8, fontSize: '0.91rem', outline: 'none', boxSizing: 'border-box' }}
                />
                <datalist id="category-options">
                  {[...new Set([...BASE_CATEGORIES, ...sarees.map(s => s.category).filter(Boolean)])].map(c => <option key={c} value={c} />)}
                </datalist>
              </div>

              <div style={{ marginBottom: 13 }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>Description</label>
                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3}
                  style={{ width: '100%', padding: '9px 13px', border: '2px solid #E8D5D8', borderRadius: 8, fontSize: '0.91rem', outline: 'none', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }} />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>Card Color (shown if no photo)</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <input type="color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })}
                    style={{ width: 48, height: 38, border: '2px solid #E8D5D8', borderRadius: 8, cursor: 'pointer', padding: 2 }} />
                  <span style={{ fontSize: '0.83rem', color: '#8B6070' }}>{form.color}</span>
                </div>
              </div>

              {status && (
                <p style={{ color: status.startsWith('✓') ? '#2E7D32' : '#c0392b', fontSize: '0.83rem', marginBottom: 12, fontWeight: 500 }}>{status}</p>
              )}

              <button type="submit" disabled={loading}
                style={{ width: '100%', padding: 12, background: loading ? '#B08080' : '#7B1A2E', color: 'white', border: 'none', borderRadius: 10, fontSize: '0.95rem', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>
                {loading ? 'Adding...' : '+ Add Saree'}
              </button>
            </form>
          </div>

          {/* Sarees Grid */}
          <div>
            <h2 style={{ fontFamily: 'Georgia, serif', color: '#7B1A2E', fontSize: '1.2rem', marginBottom: 22 }}>
              Current Sarees <span style={{ color: '#8B6070', fontFamily: 'inherit', fontWeight: 400 }}>({sarees.length})</span>
            </h2>
            {sarees.length === 0 ? (
              <div style={{ background: 'white', borderRadius: 16, padding: 48, textAlign: 'center', color: '#8B6070' }}>No sarees yet. Add one!</div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 18 }}>
                {sarees.map(s => (
                  <div key={s.id} style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                    <div style={{ height: 145, position: 'relative' }}>
                      {s.image_url
                        ? <img src={s.image_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={s.name} />
                        : <div style={{ width: '100%', height: '100%', background: s.color || '#C9A84C' }} />
                      }
                      <button onClick={() => handleDelete(s.id, s.name)}
                        style={{ position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: '50%', background: 'rgba(200,40,40,0.88)', border: 'none', color: 'white', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        ✕
                      </button>
                    </div>
                    <div style={{ padding: '11px 13px' }}>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#1A0A0E', marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</div>
                      <div style={{ fontSize: '0.73rem', color: '#8B6070', marginBottom: 4 }}>{s.category}</div>
                      <div style={{ fontSize: '0.93rem', fontWeight: 700, color: '#7B1A2E' }}>₹{s.price?.toLocaleString('en-IN')}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
