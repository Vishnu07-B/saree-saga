import { createClient } from '@supabase/supabase-js'
import nodemailer from 'nodemailer'
import { NextResponse } from 'next/server'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
})

export async function POST(request) {
  const { name, email, phone, saree_type, budget, details } = await request.json()

  if (!name || !email || !saree_type) {
    return NextResponse.json({ error: 'Please fill all required fields' }, { status: 400 })
  }

  const { error } = await supabase.from('contacts').insert({ name, email, phone, message: `Type: ${saree_type} | Budget: ${budget || 'Not specified'} | Details: ${details || 'None'}` })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  await transporter.sendMail({
    from: `"SareeSaga Requests" <${process.env.GMAIL_USER}>`,
    to: process.env.OWNER_EMAIL,
    subject: `🪡 Saree Request — ${name} — ${saree_type}`,
    html: `
      <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:#FFF9F0;border-radius:16px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#7B1A2E,#3D0D1A);padding:30px;text-align:center;">
          <h1 style="color:#C9A84C;font-family:Georgia,serif;margin:0;font-size:1.5rem;">New Saree Request</h1>
        </div>
        <div style="padding:36px;">
          <h3 style="color:#7B1A2E;font-family:Georgia,serif;margin-top:0;">Customer Details</h3>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px;color:#8B6070;width:130px;">Name</td><td style="padding:8px;font-weight:600;color:#1A0A0E;">${name}</td></tr>
            <tr><td style="padding:8px;color:#8B6070;">Email</td><td style="padding:8px;font-weight:600;color:#1A0A0E;">${email}</td></tr>
            <tr><td style="padding:8px;color:#8B6070;">Phone</td><td style="padding:8px;font-weight:600;color:#1A0A0E;">${phone || '—'}</td></tr>
          </table>

          <h3 style="color:#7B1A2E;font-family:Georgia,serif;margin-top:28px;">Request Details</h3>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px;color:#8B6070;width:130px;">Saree Type</td><td style="padding:8px;font-weight:600;color:#1A0A0E;">${saree_type}</td></tr>
            <tr><td style="padding:8px;color:#8B6070;">Budget</td><td style="padding:8px;font-weight:600;color:#1A0A0E;">${budget || 'Not specified'}</td></tr>
            <tr><td style="padding:8px;color:#8B6070;">Details</td><td style="padding:8px;color:#1A0A0E;">${details || '—'}</td></tr>
          </table>

          <div style="background:#FFF3E0;border-radius:12px;padding:16px;margin-top:24px;">
            <p style="color:#E65100;margin:0;font-weight:600;">⚡ Action Required</p>
            <p style="color:#4A2030;margin:6px 0 0;font-size:0.9rem;">Please contact <strong>${name}</strong> at <strong>${email}</strong>${phone ? ` or <strong>${phone}</strong>` : ''} to follow up on this request.</p>
          </div>
        </div>
      </div>
    `
  })

  return NextResponse.json({ success: true })
}
