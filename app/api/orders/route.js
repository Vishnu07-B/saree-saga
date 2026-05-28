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
  const { name, email, phone, items, total } = await request.json()

  if (!name || !phone || !items?.length) {
    return NextResponse.json({ error: 'Please fill all required fields' }, { status: 400 })
  }

  // Save order to Supabase
  const { error } = await supabase.from('orders').insert({
    customer_name: name,
    customer_email: email,
    customer_phone: phone,
    items,
    total,
  })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const formatPrice = (p) => '₹' + p.toLocaleString('en-IN')

  const itemsHtml = items.map(item => `
    <tr>
      <td style="padding:10px;border-bottom:1px solid #f0e6e8;">${item.name}</td>
      <td style="padding:10px;border-bottom:1px solid #f0e6e8;text-align:center;">${item.qty}</td>
      <td style="padding:10px;border-bottom:1px solid #f0e6e8;text-align:right;font-weight:600;color:#7B1A2E;">${formatPrice(item.price * item.qty)}</td>
    </tr>
  `).join('')

  try {
  // Email to customer (only if email provided)
  if (email) await transporter.sendMail({
    from: `"SareeCo" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: '🪡 Order Confirmed — SareeCo',

    html: `
      <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:#FFF9F0;border-radius:16px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#7B1A2E,#3D0D1A);padding:40px;text-align:center;">
          <h1 style="color:#C9A84C;font-family:Georgia,serif;font-size:2rem;margin:0;">SareeCo</h1>
          <p style="color:rgba(255,255,255,0.8);margin:8px 0 0;">Drape Your Story</p>
        </div>
        <div style="padding:40px;">
          <h2 style="color:#7B1A2E;font-family:Georgia,serif;">Order Confirmed! 🎉</h2>
          <p style="color:#4A2030;line-height:1.8;">Hi <strong>${name}</strong>,<br>Thank you for your order! We've received it and will call you shortly on <strong>${phone}</strong> to confirm delivery details.</p>

          <h3 style="color:#7B1A2E;margin-top:32px;font-family:Georgia,serif;">Order Summary</h3>
          <table style="width:100%;border-collapse:collapse;background:white;border-radius:12px;overflow:hidden;">
            <thead>
              <tr style="background:#7B1A2E;color:white;">
                <th style="padding:12px;text-align:left;">Item</th>
                <th style="padding:12px;text-align:center;">Qty</th>
                <th style="padding:12px;text-align:right;">Price</th>
              </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
            <tfoot>
              <tr style="background:#FFF9F0;">
                <td colspan="2" style="padding:14px;font-weight:700;color:#4A2030;">Total</td>
                <td style="padding:14px;text-align:right;font-weight:700;font-size:1.2rem;color:#7B1A2E;">${formatPrice(total)}</td>
              </tr>
            </tfoot>
          </table>

          <div style="background:#E8F5E9;border-radius:12px;padding:16px;margin-top:24px;">
            <p style="color:#2E7D32;margin:0;font-weight:600;">✓ Cash on Delivery Available</p>
            <p style="color:#4A2030;margin:6px 0 0;font-size:0.9rem;">We'll contact you within 24 hours to confirm your order and arrange delivery.</p>
          </div>

          <p style="color:#8B6070;font-size:0.85rem;margin-top:32px;">Questions? Reply to this email or call us at +91 98765 43210</p>
        </div>
        <div style="background:#5A1020;padding:20px;text-align:center;">
          <p style="color:rgba(255,255,255,0.5);font-size:0.8rem;margin:0;">© 2025 SareeCo. All rights reserved.</p>
        </div>
      </div>
    `
  })

  // Email to owner
  await transporter.sendMail({
    from: `"SareeCo Orders" <${process.env.GMAIL_USER}>`,
    to: process.env.OWNER_EMAIL,
    subject: `🛒 New Order — ${name} — ${formatPrice(total)}`,
    html: `
      <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:#FFF9F0;border-radius:16px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#7B1A2E,#3D0D1A);padding:30px;text-align:center;">
          <h1 style="color:#C9A84C;font-family:Georgia,serif;margin:0;">New Order Received!</h1>
        </div>
        <div style="padding:40px;">
          <h3 style="color:#7B1A2E;font-family:Georgia,serif;">Customer Details</h3>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px;color:#8B6070;width:120px;">Name</td><td style="padding:8px;font-weight:600;color:#1A0A0E;">${name}</td></tr>
            <tr><td style="padding:8px;color:#8B6070;">Email</td><td style="padding:8px;font-weight:600;color:#1A0A0E;">${email}</td></tr>
            <tr><td style="padding:8px;color:#8B6070;">Phone</td><td style="padding:8px;font-weight:600;color:#1A0A0E;">${phone}</td></tr>
          </table>

          <h3 style="color:#7B1A2E;margin-top:28px;font-family:Georgia,serif;">Items Ordered</h3>
          <table style="width:100%;border-collapse:collapse;background:white;border-radius:12px;overflow:hidden;">
            <thead>
              <tr style="background:#7B1A2E;color:white;">
                <th style="padding:12px;text-align:left;">Item</th>
                <th style="padding:12px;text-align:center;">Qty</th>
                <th style="padding:12px;text-align:right;">Price</th>
              </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
            <tfoot>
              <tr style="background:#FFF9F0;">
                <td colspan="2" style="padding:14px;font-weight:700;">Total</td>
                <td style="padding:14px;text-align:right;font-weight:700;font-size:1.2rem;color:#7B1A2E;">${formatPrice(total)}</td>
              </tr>
            </tfoot>
          </table>

          <div style="background:#FFF3E0;border-radius:12px;padding:16px;margin-top:24px;">
            <p style="color:#E65100;margin:0;font-weight:600;">⚡ Action Required</p>
            <p style="color:#4A2030;margin:6px 0 0;font-size:0.9rem;">Please call the customer at <strong>${phone}</strong> to confirm the order and arrange delivery.</p>
          </div>
        </div>
      </div>
    `
  })

  } catch (emailError) {
    console.error('Email error:', emailError.message)
    return NextResponse.json({ error: emailError.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
