import { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { sendContact } from '../services/api'

const contacts = [
  {
    icon: <HiMail className="text-3xl text-violet-500" />,
    label: 'Email',
    value: 'dhurga.g2024cse@sece.ac.in',
    href: 'mailto:dhurga.g2024cse@sece.ac.in',
  },
  {
    icon: <FaLinkedin className="text-3xl text-blue-500" />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/dhurga-g-21932b328/',
    href: 'https://www.linkedin.com/in/dhurga-g-21932b328/',
  },
  {
    icon: <FaGithub className="text-3xl text-slate-400" />,
    label: 'GitHub',
    value: 'github.com/dhurga-cse',
    href: 'https://github.com/dhurga-cse',
  },
]

const INIT = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INIT)
  const [status, setStatus] = useState(null) // 'sending' | 'success' | 'error'
  const [error, setError] = useState('')

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      await sendContact(form)
      setStatus('success')
      setForm(INIT)
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-2">Get In <span className="gradient-text">Touch</span></h2>
        <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mb-4 mx-auto" />
        <p className="text-slate-400 mb-10 sm:mb-12 max-w-xl mx-auto text-sm sm:text-base">
          I'm open to internships, collaborations, and exciting projects. Feel free to reach out — I'd love to connect!
        </p>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {contacts.map(({ icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="bg-surface border border-white/5 rounded-2xl p-5 sm:p-6 flex flex-col items-center gap-3 card-hover group"
            >
              {icon}
              <p className="text-xs text-slate-400 uppercase tracking-widest">{label}</p>
              <p className="text-sm font-medium group-hover:text-violet-500 transition-colors break-all" style={{ color: 'var(--text-base)' }}>
                {value}
              </p>
            </a>
          ))}
        </div>

        {/* Contact form */}
        <form
          onSubmit={onSubmit}
          className="bg-surface border border-white/5 rounded-2xl p-6 sm:p-8 text-left"
        >
          <h3 className="text-xl font-bold mb-6" style={{ color: 'var(--text-heading)' }}>Send a Message</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500/50 transition"
              style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }}
            />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="Your Email"
              required
              className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500/50 transition"
              style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }}
            />
          </div>

          <input
            name="subject"
            value={form.subject}
            onChange={onChange}
            placeholder="Subject"
            required
            className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500/50 transition mb-4"
            style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }}
          />

          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            placeholder="Your message..."
            rows={5}
            required
            className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500/50 transition mb-5 resize-none"
            style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }}
          />

          {status === 'success' && (
            <p className="text-emerald-400 text-sm mb-4">✅ Message sent! I'll get back to you soon.</p>
          )}
          {status === 'error' && (
            <p className="text-red-400 text-sm mb-4">❌ {error || 'Something went wrong. Try emailing directly.'}</p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-primary inline-flex items-center gap-2 text-sm sm:text-base px-6 py-3 disabled:opacity-60"
          >
            <HiMail className="text-lg" />
            {status === 'sending' ? 'Sending...' : 'Send Message 🚀'}
          </button>
        </form>
      </div>
    </section>
  )
}
