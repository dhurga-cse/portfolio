const nodemailer = require('nodemailer')
const Contact = require('../models/Contact')

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
})

const sendMessage = async (req, res) => {
  const { name, email, subject, message } = req.body
  if (!name || !email || !subject || !message)
    return res.status(400).json({ success: false, message: 'All fields are required' })

  const contact = await Contact.create({ name, email, subject, message })

  // Email to admin
  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `📬 New Message: ${subject}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px;background:#1a1a2e;color:#e2e8f0;border-radius:12px">
          <h2 style="color:#a78bfa">New Portfolio Message</h2>
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <hr style="border-color:#334155;margin:16px 0"/>
          <p style="white-space:pre-wrap">${message}</p>
        </div>`,
    })
    // Auto-reply to sender
    await transporter.sendMail({
      from: `"Dhurga G" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `✅ Thanks for reaching out, ${name}!`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px;background:#1a1a2e;color:#e2e8f0;border-radius:12px">
          <h2 style="color:#a78bfa">Hey ${name}! 👋</h2>
          <p>Thanks for your message — I've received it and will get back to you soon!</p>
          <p style="color:#94a3b8;font-size:14px">— Dhurga G | Full Stack Developer</p>
        </div>`,
    })
  } catch (e) {
    console.error('Email send error:', e.message)
  }

  res.status(201).json({ success: true, message: 'Message sent successfully!', data: contact })
}

const getMessages = async (req, res) => {
  const messages = await Contact.find().sort({ createdAt: -1 })
  res.json({ success: true, data: messages })
}

const markRead = async (req, res) => {
  const msg = await Contact.findByIdAndUpdate(req.params.id, { read: true }, { new: true })
  if (!msg) return res.status(404).json({ success: false, message: 'Message not found' })
  res.json({ success: true, data: msg })
}

const deleteMessage = async (req, res) => {
  const msg = await Contact.findByIdAndDelete(req.params.id)
  if (!msg) return res.status(404).json({ success: false, message: 'Message not found' })
  res.json({ success: true, message: 'Deleted' })
}

module.exports = { sendMessage, getMessages, markRead, deleteMessage }
