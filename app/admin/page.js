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
    if (saved) { setPassword(saved); setAuth(true) }
  }, [])

  const [sarees, setSarees] = useState([])
  const [tab, setTab] = useState('single') // 'single' | 'bulk'

  // Single add/edit
  const [form, setForm] = useState({ name: '', category: '', price: '', description: '', color: '#C9A84C' })
  const [editId, setEditId] = useState(null) // null = adding, id = editing
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const fileRef = useRef()

  // Bulk add
  const [bulkFiles, setBulkFiles] = useState([]) // [{file, name, preview}]
  const [bulkCommon, setBulkCommon] = useState({ category: '', price: '', description: '', color: '#C9A84C' })
  const bulkFileRef = useRef()

  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [bulkProgress, setBulkProgress] = useState(0)

  const fetchSarees = async () => {
    const { data } = await supabase.from('sarees').select('*').order('id', { ascending: false })
    if (data) setSarees(data)
  }

  useEffect(() => { if (auth) fetchSarees() }, [auth])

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

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!form.name || !form.price) return setStatus('Name and price are required.')
    setLoading(true); setStatus('')
    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => fd.append(k, v))
    if (imageFile) fd.append('image', imageFile)
    if (editId) fd.append('id', editId)

    const res = await fetch('/api/admin/sarees', {
      method: editId ? 'PUT' : 'POST',
      headers: { 'x-admin-password': password },
      body: fd
    })
    const data = await res.json()
    if (data.success) {
      setStatus(editId ? '✓ Saree updated!' : '✓ Saree added successfully!')
      setForm({ name: '', category: '', price: '', description: '', color: '#C9A84C' })
      setEditId(null)
      setImageFile(null); setImagePreview(null)
      if (fileRef.current) fileRef.current.value = ''
      fetchSarees()
    } else setStatus('Error: ' + data.error)
    setLoading(false)
  }

  const handleEdit = (s) => {
    setEditId(s.id)
    setForm({ name: s.name, category: s.category || '', price: s.price, description: s.description || '', color: s.color || '#C9A84C' })
    setImagePreview(s.image_url || null)
    setImageFile(null)
    setTab('single')
    setStatus('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBulkFileChange = (e) => {
    const files = Array.from(e.target.files)
    const items = files.map(file => ({
      file,
      name: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      preview: URL.createObjectURL(file)
    }))
    setBulkFiles(items)
    setStatus('')
  }

  const handleBulkUpload = async (e) => {
    e.preventDefault()
    if (!bulkFiles.length) return setStatus('Please select photos first.')
    if (!bulkCommon.price) return setStatus('Price is required.')
    setLoading(true); setStatus(''); setBulkProgress(0)

    let successCount = 0
    for (let i = 0; i < bulkFiles.length; i++) {
      const item = bulkFiles[i]
      const fd = new FormData()
      fd.append('name', item.name)
      fd.append('category', bulkCommon.category)
      fd.append('price', bulkCommon.price)
      fd.append('description', bulkCommon.description)
      fd.append('color', bulkCommon.color)
      fd.append('image', item.file)
      const res = await fetch('/api/admin/sarees', { method: 'POST', headers: { 'x-admin-password': password }, body: fd })
      const data = await res.json()
      if (data.success) successCount++
      setBulkProgress(i + 1)
    }

    setStatus(`✓ ${successCount} of ${bulkFiles.length} sarees added!`)
    setBulkFiles([])
    setBulkCommon({ category: '', price: '', description: '', color: '#C9A84C' })
    if (bulkFileRef.current) bulkFileRef.current.value = ''
    fetchSarees()
    setLoading(false)
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
    const res = await fetch('/api/admin/sarees', { method: 'DELETE', headers: { 'Content-Type': 'application/json', 'x-admin-password': password }, body: JSON.stringify({ id }) })
    const data = await res.json()
    if (data.success) { setStatus(`"${name}" deleted.`); fetchSarees() }
  }

  const categories = [...new Set([...BASE_CATEGORIES, ...sarees.map(s => s.category).filter(Boolean)])]

  if (!auth) {
    return (
      <div style={{ minHeight: '100vh', background: '#FFF9F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: 'white', padding: 48, borderRadius: 20, width: '100%', maxWidth: 400, boxShadow: '0 8px 40px rgba(0,0,0,0.1)' }}>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: '2rem', color: '#C9A84C', textAlign: 'center', marginBottom: 4 }}>SareeCo</div>
          <p style={{ color: '#8B6070', textAlign: 'center', marginBottom: 36, fontSize: '0.9rem' }}>Admin Panel</p>
          <form onSubmit={handleLogin}>
            <input type="password" placeholder="Enter admin password" value={password} onChange={e => setPassword(e.target.value)}
              style={{ width: '100%', padding: '12px 16px', border: '2px solid #E8D5D8', borderRadius: 10, fontSize: '0.95rem', marginBottom: 14, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} />
            {status && <p style={{ color: '#c0392b', fontSize: '0.85rem', marginBottom: 12 }}>{status}</p>}
            <button type="submit" style={{ width: '100%', padding: 13, background: '#7B1A2E', color: 'white', border: 'none', borderRadius: 10, fontSize: '1rem', fontWeight: 700, cursor: 'pointer' }}>Login →</button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FFF9F0' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#7B1A2E,#3D0D1A)', padding: '18px 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', color: '#C9A84C' }}>SareeCo Admin</div>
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

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 0, marginBottom: 24, border: '2px solid #E8D5D8', borderRadius: 10, overflow: 'hidden' }}>
              {[['single', 'Single Add'], ['bulk', 'Bulk Upload']].map(([key, label]) => (
                <button key={key} onClick={() => { setTab(key); setStatus('') }}
                  style={{ flex: 1, padding: '9px 0', border: 'none', background: tab === key ? '#7B1A2E' : 'white', color: tab === key ? 'white' : '#4A2030', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', transition: 'all 0.2s' }}>
                  {label}
                </button>
              ))}
            </div>

            {/* Single Add/Edit */}
            {tab === 'single' && (
              <form onSubmit={handleAdd}>
              {editId && (
                <div style={{ background: '#FFF3E0', borderRadius: 8, padding: '8px 14px', marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', color: '#E65100', fontWeight: 600 }}>✏️ Editing saree</span>
                  <button type="button" onClick={() => { setEditId(null); setForm({ name: '', category: '', price: '', description: '', color: '#C9A84C' }); setImagePreview(null); setImageFile(null); setStatus('') }}
                    style={{ background: 'none', border: 'none', color: '#E65100', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>Cancel Edit</button>
                </div>
              )}
                <div onClick={() => fileRef.current.click()}
                  style={{ height: 145, border: '2px dashed #E8D5D8', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginBottom: 16, overflow: 'hidden', background: '#FFF9F0' }}>
                  {imagePreview
                    ? <img src={imagePreview} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="preview" />
                    : <><div style={{ fontSize: '2rem', marginBottom: 4 }}>📷</div><p style={{ color: '#8B6070', fontSize: '0.83rem', margin: 0 }}>Click to upload photo</p></>}
                </div>
                <input ref={fileRef} type="file" accept="image/*" onChange={e => { const f = e.target.files[0]; if (f) { setImageFile(f); setImagePreview(URL.createObjectURL(f)) } }} style={{ display: 'none' }} />

                {[['Saree Name *', 'name', 'text'], ['Price (₹) *', 'price', 'number']].map(([label, key, type]) => (
                  <div key={key} style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>{label}</label>
                    <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                      style={{ width: '100%', padding: '9px 13px', border: '2px solid #E8D5D8', borderRadius: 8, fontSize: '0.91rem', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                ))}

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>Category</label>
                  <input list="cat-opts" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="Type or select"
                    style={{ width: '100%', padding: '9px 13px', border: '2px solid #E8D5D8', borderRadius: 8, fontSize: '0.91rem', outline: 'none', boxSizing: 'border-box' }} />
                  <datalist id="cat-opts">{categories.map(c => <option key={c} value={c} />)}</datalist>
                </div>

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>Description</label>
                  <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={2}
                    style={{ width: '100%', padding: '9px 13px', border: '2px solid #E8D5D8', borderRadius: 8, fontSize: '0.91rem', outline: 'none', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }} />
                </div>

                <div style={{ marginBottom: 18 }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>Card Color (if no photo)</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <input type="color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })}
                      style={{ width: 44, height: 36, border: '2px solid #E8D5D8', borderRadius: 8, cursor: 'pointer', padding: 2 }} />
                    <span style={{ fontSize: '0.83rem', color: '#8B6070' }}>{form.color}</span>
                  </div>
                </div>

                {status && <p style={{ color: status.startsWith('✓') ? '#2E7D32' : '#c0392b', fontSize: '0.83rem', marginBottom: 12, fontWeight: 500 }}>{status}</p>}
                <button type="submit" disabled={loading}
                  style={{ width: '100%', padding: 12, background: loading ? '#B08080' : '#7B1A2E', color: 'white', border: 'none', borderRadius: 10, fontSize: '0.95rem', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>
                  {loading ? (editId ? 'Saving...' : 'Adding...') : (editId ? '✓ Save Changes' : '+ Add Saree')}
                </button>
              </form>
            )}

            {/* Bulk Upload */}
            {tab === 'bulk' && (
              <form onSubmit={handleBulkUpload}>
                <div onClick={() => bulkFileRef.current.click()}
                  style={{ minHeight: 120, border: '2px dashed #E8D5D8', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginBottom: 16, background: '#FFF9F0', padding: 16 }}>
                  {bulkFiles.length > 0 ? (
                    <div style={{ width: '100%' }}>
                      <p style={{ color: '#2E7D32', fontWeight: 600, fontSize: '0.88rem', marginBottom: 10, textAlign: 'center' }}>✓ {bulkFiles.length} photos selected</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {bulkFiles.map((item, i) => (
                          <div key={i} style={{ position: 'relative' }}>
                            <img src={item.preview} style={{ width: 52, height: 52, objectFit: 'cover', borderRadius: 8, border: '2px solid #E8D5D8' }} alt={item.name} />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <><div style={{ fontSize: '2rem', marginBottom: 4 }}>📁</div>
                    <p style={{ color: '#8B6070', fontSize: '0.83rem', margin: 0, textAlign: 'center' }}>Click to select multiple photos</p>
                    <p style={{ color: '#B09090', fontSize: '0.75rem', margin: '4px 0 0', textAlign: 'center' }}>Names will be auto-filled from filenames</p></>
                  )}
                </div>
                <input ref={bulkFileRef} type="file" accept="image/*" multiple onChange={handleBulkFileChange} style={{ display: 'none' }} />

                {bulkFiles.length > 0 && (
                  <div style={{ background: '#FFF9F0', borderRadius: 10, padding: 12, marginBottom: 14 }}>
                    <p style={{ fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 8 }}>Edit names if needed:</p>
                    <div style={{ maxHeight: 140, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {bulkFiles.map((item, i) => (
                        <input key={i} value={item.name}
                          onChange={e => { const updated = [...bulkFiles]; updated[i] = { ...updated[i], name: e.target.value }; setBulkFiles(updated) }}
                          style={{ width: '100%', padding: '6px 10px', border: '1.5px solid #E8D5D8', borderRadius: 6, fontSize: '0.83rem', outline: 'none', boxSizing: 'border-box' }} />
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>Price (₹) * — applies to all</label>
                  <input type="number" value={bulkCommon.price} onChange={e => setBulkCommon({ ...bulkCommon, price: e.target.value })}
                    style={{ width: '100%', padding: '9px 13px', border: '2px solid #E8D5D8', borderRadius: 8, fontSize: '0.91rem', outline: 'none', boxSizing: 'border-box' }} />
                </div>

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>Category — applies to all</label>
                  <input list="cat-opts-bulk" value={bulkCommon.category} onChange={e => setBulkCommon({ ...bulkCommon, category: e.target.value })} placeholder="Type or select"
                    style={{ width: '100%', padding: '9px 13px', border: '2px solid #E8D5D8', borderRadius: 8, fontSize: '0.91rem', outline: 'none', boxSizing: 'border-box' }} />
                  <datalist id="cat-opts-bulk">{categories.map(c => <option key={c} value={c} />)}</datalist>
                </div>

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#4A2030', marginBottom: 4 }}>Description — applies to all</label>
                  <textarea value={bulkCommon.description} onChange={e => setBulkCommon({ ...bulkCommon, description: e.target.value })} rows={2}
                    style={{ width: '100%', padding: '9px 13px', border: '2px solid #E8D5D8', borderRadius: 8, fontSize: '0.91rem', outline: 'none', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }} />
                </div>

                {loading && bulkFiles.length > 0 && (
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#8B6070', marginBottom: 4 }}>
                      <span>Uploading...</span><span>{bulkProgress}/{bulkFiles.length}</span>
                    </div>
                    <div style={{ height: 6, background: '#E8D5D8', borderRadius: 3 }}>
                      <div style={{ height: '100%', background: '#7B1A2E', borderRadius: 3, width: `${(bulkProgress / bulkFiles.length) * 100}%`, transition: 'width 0.3s' }} />
                    </div>
                  </div>
                )}

                {status && <p style={{ color: status.startsWith('✓') ? '#2E7D32' : '#c0392b', fontSize: '0.83rem', marginBottom: 12, fontWeight: 500 }}>{status}</p>}

                <button type="submit" disabled={loading}
                  style={{ width: '100%', padding: 12, background: loading ? '#B08080' : '#7B1A2E', color: 'white', border: 'none', borderRadius: 10, fontSize: '0.95rem', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>
                  {loading ? `Uploading ${bulkProgress}/${bulkFiles.length}...` : `Upload ${bulkFiles.length || ''} Sarees`}
                </button>
              </form>
            )}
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
                        : <div style={{ width: '100%', height: '100%', background: s.color || '#C9A84C' }} />}
                      <button onClick={() => handleDelete(s.id, s.name)}
                        style={{ position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: '50%', background: 'rgba(200,40,40,0.88)', border: 'none', color: 'white', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        ✕
                      </button>
                      <button onClick={() => handleEdit(s)}
                        style={{ position: 'absolute', top: 8, left: 8, width: 28, height: 28, borderRadius: '50%', background: 'rgba(201,168,76,0.92)', border: 'none', color: 'white', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        ✏️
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
