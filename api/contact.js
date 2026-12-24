import nodemailer from 'nodemailer'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function cleanHeader(value, max = 150) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max)
}

function cleanBody(value, max = 3000) {
  return String(value || '').trim().slice(0, max)
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload' })
    }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'Invalid request body' })
  }

  // Honeypot trap
  if (body._honey) {
    return res.status(200).json({ ok: true, ackSent: false })
  }

  const name = cleanHeader(body.name, 100)
  const email = cleanHeader(body.email, 254)
  const organization = cleanHeader(body.organization, 150)
  const interest = cleanHeader(body.interest, 120) || 'General inquiry'
  const message = cleanBody(body.message, 3000)

  if (!name) {
    return res.status(400).json({ ok: false, error: 'Please enter your name.' })
  }
  if (!email || !EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' })
  }
  if (!message) {
    return res.status(400).json({ ok: false, error: 'Please enter a message.' })
  }

  const smtpHost = process.env.ZOHO_SMTP_HOST || 'smtp.zoho.in'
  const smtpPort = Number(process.env.ZOHO_SMTP_PORT || 465)
  const smtpUser = process.env.ZOHO_SMTP_USER || 'origolabs-business@origolabs.in'
  const smtpPass = process.env.ZOHO_SMTP_PASS
  const toEmail = process.env.CONTACT_TO_EMAIL || smtpUser

  if (!smtpPass) {
    return res.status(500).json({
      ok: false,
      error: 'Mail server credentials are not configured yet.',
    })
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeOrg = escapeHtml(organization || '—')
  const safeInterest = escapeHtml(interest)
  const safeMsgHtml = escapeHtml(message).replace(/\n/g, '<br/>')

  try {
    await transporter.sendMail({
      from: `"Indra Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: `"${name}" <${email}>`,
      subject: `Indra Inquiry (${interest}) — ${name}`,
      text: [
        `New inquiry from Origo Labs Website`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Organization: ${organization || '—'}`,
        `Interested in: ${interest}`,
        ``,
        `Message:`,
        message,
      ].join('\n'),
      html: `
        <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:620px;margin:0 auto;color:#0f172a">
          <h2 style="margin:0 0 12px;font-size:18px;color:#09090b">New Indra Website Inquiry</h2>
          <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px">
            <tr><td style="padding:6px 10px;border:1px solid #e2e8f0;font-weight:600;width:140px">Name</td><td style="padding:6px 10px;border:1px solid #e2e8f0">${safeName}</td></tr>
            <tr><td style="padding:6px 10px;border:1px solid #e2e8f0;font-weight:600">Email</td><td style="padding:6px 10px;border:1px solid #e2e8f0"><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
            <tr><td style="padding:6px 10px;border:1px solid #e2e8f0;font-weight:600">Organization</td><td style="padding:6px 10px;border:1px solid #e2e8f0">${safeOrg}</td></tr>
            <tr><td style="padding:6px 10px;border:1px solid #e2e8f0;font-weight:600">Interested in</td><td style="padding:6px 10px;border:1px solid #e2e8f0">${safeInterest}</td></tr>
          </table>
          <div style="padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;font-size:14px;line-height:1.55">
            ${safeMsgHtml}
          </div>
        </div>
      `,
    })
  } catch (err) {
    console.error('Zoho SMTP send error:', err?.message || err)
    return res.status(502).json({
      ok: false,
      error: 'Could not deliver message via mail server.',
    })
  }

  // Send automatic acknowledgment email to the sender (best-effort; primary inquiry already succeeded)
  let ackSent = false
  try {
    await transporter.sendMail({
      from: `"Origo Labs" <${smtpUser}>`,
      to: email,
      replyTo: toEmail,
      subject: 'We received your message — Indra by Origo Labs',
      text: [
        `Hi ${name},`,
        ``,
        `Thanks for reaching out to Origo Labs. We've received your inquiry regarding "${interest}" and our team (Mihir, Kaivalya, and Divya) will get back to you shortly.`,
        ``,
        `Copy of your message:`,
        message,
        ``,
        `— Origo Labs`,
        `${toEmail}`,
      ].join('\n'),
      html: `
        <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;color:#0f172a;line-height:1.6">
          <h2 style="margin:0 0 12px;font-size:18px;color:#09090b">Thanks for reaching out, ${safeName}.</h2>
          <p style="margin:0 0 12px;font-size:14px">
            We've received your inquiry regarding <strong>${safeInterest}</strong> at
            <a href="mailto:${escapeHtml(toEmail)}">${escapeHtml(toEmail)}</a>. Our founders will review it and reply shortly.
          </p>
          <div style="padding:12px 14px;background:#f8fafc;border-left:3px solid #6c72ff;font-size:13px;color:#334155;margin:16px 0">
            ${safeMsgHtml}
          </div>
          <p style="margin:16px 0 0;font-size:12px;color:#64748b">
            Indra by Origo Labs · Local-first AI Workstation for Windows<br/>
            <a href="mailto:${escapeHtml(toEmail)}">${escapeHtml(toEmail)}</a>
          </p>
        </div>
      `,
    })
    ackSent = true
  } catch (ackErr) {
    console.warn('Ack email failed:', ackErr?.message || ackErr)
  }

  return res.status(200).json({ ok: true, ackSent })
}
