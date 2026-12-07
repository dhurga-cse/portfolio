import { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { sendContact } from '../services/api'

const INIT = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm]     = useState(INIT)
  const [status, setStatus] = useState(null)
  const [error, setError]   = useState('')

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
    <section id="contact" className="section-pad" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto">

        <p className="label mb-4">Contact</p>
        <h2 className="section-title mb-4">Let's Work<br /><span style={{ color: 'var(--lime)' }}>Together</span></h2>
        <p className="text-base mb-16 max-w-lg" style={{ color: 'var(--text-muted)' }}>
          Open to internships, collaborations, and interesting projects. Reach out and I'll get back to you.
        </p>

        <div className="grid md:grid-cols-2 gap-px" style={{ border: '1px solid var(--border)' }}>

          {/* Left — contact info */}
          <div className="p-10 flex flex-col gap-8" style={{ background: 'var(--bg-3)', borderRight: '1px solid var(--border)' }}>
            <div>
              <p className="label mb-6">Direct Contact</p>
              <div className="flex flex-col gap-5">
                <a
                  href="mailto:dhurga.g2024cse@sece.ac.in"
                  className="flex items-center gap-4 group"
                >
                  <HiMail className="text-xl flex-shrink-0" style={{ color: 'var(--lime)' }} />
                  <div>
                    <p className="font-mono text-xs mb-0.5" style={{ color: 'var(--text-faint)' }}>Email</p>
                    <p className="text-sm font-medium transition-colors group-hover:text-[var(--lime)]" style={{ color: 'var(--text)' }}>
                      dhurga.g2024cse@sece.ac.in
                    </p>
                  </div>
                </a>
                <a
                  href="https://www.linkedin.com/in/dhurga-g-21932b328/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <FaLinkedin className="text-xl flex-shrink-0" style={{ color: 'var(--lime)' }} />
                  <div>
                    <p className="font-mono text-xs mb-0.5" style={{ color: 'var(--text-faint)' }}>LinkedIn</p>
                    <p className="text-sm font-medium transition-colors group-hover:text-[var(--lime)]" style={{ color: 'var(--text)' }}>
                      dhurga-g-21932b328
                    </p>
                  </div>
                </a>
                <a
                  href="https://github.com/dhurga-cse"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <FaGithub className="text-xl flex-shrink-0" style={{ color: 'var(--lime)' }} />
                  <div>
                    <p className="font-mono text-xs mb-0.5" style={{ color: 'var(--text-faint)' }}>GitHub</p>
                    <p className="text-sm font-medium transition-colors group-hover:text-[var(--lime)]" style={{ color: 'var(--text)' }}>
                      dhurga-cse
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
              <p className="label mb-3">Availability</p>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full" style={{ background: 'var(--lime)', boxShadow: '0 0 6px var(--lime)' }} />
                <span className="text-sm font-mono" style={{ color: 'var(--lime)' }}>Open to opportunities</span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Internships · Collaborations · Projects</p>
              <p className="text-xs mt-2 font-mono" style={{ color: 'var(--text-faint)' }}>Response within 24 hours.</p>
            </div>
          </div>

          {/* Right — form */}
          <form onSubmit={onSubmit} className="p-10 flex flex-col gap-5" style={{ background: 'var(--bg-3)' }}>
            <p className="label mb-2">Send a Message</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-xs mb-2 block" style={{ color: 'var(--text-faint)' }}>Name</label>
                <input
                  name="name" value={form.name} onChange={onChange} required
                  placeholder="Your name"
                  className="w-full px-4 py-3 text-sm outline-none transition-colors"
                  style={{ background: 'var(--bg-4)', border: '1px solid var(--border-md)', color: 'var(--text)' }}
                  onFocus={e => e.target.style.borderColor = 'var(--lime)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-md)'}
                />
              </div>
              <div>
                <label className="font-mono text-xs mb-2 block" style={{ color: 'var(--text-faint)' }}>Email</label>
                <input
                  name="email" type="email" value={form.email} onChange={onChange} required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 text-sm outline-none transition-colors"
                  style={{ background: 'var(--bg-4)', border: '1px solid var(--border-md)', color: 'var(--text)' }}
                  onFocus={e => e.target.style.borderColor = 'var(--lime)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-md)'}
                />
              </div>
            </div>

            <div>
              <label className="font-mono text-xs mb-2 block" style={{ color: 'var(--text-faint)' }}>Subject</label>
              <input
                name="subject" value={form.subject} onChange={onChange} required
                placeholder="What's this about?"
                className="w-full px-4 py-3 text-sm outline-none transition-colors"
                style={{ background: 'var(--bg-4)', border: '1px solid var(--border-md)', color: 'var(--text)' }}
                onFocus={e => e.target.style.borderColor = 'var(--lime)'}
                onBlur={e => e.target.style.borderColor = 'var(--border-md)'}
              />
            </div>

            <div>
              <label className="font-mono text-xs mb-2 block" style={{ color: 'var(--text-faint)' }}>Message</label>
              <textarea
                name="message" value={form.message} onChange={onChange} required rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="w-full px-4 py-3 text-sm outline-none resize-none transition-colors"
                style={{ background: 'var(--bg-4)', border: '1px solid var(--border-md)', color: 'var(--text)' }}
                onFocus={e => e.target.style.borderColor = 'var(--lime)'}
                onBlur={e => e.target.style.borderColor = 'var(--border-md)'}
              />
            </div>

            {status === 'success' && (
              <p className="text-sm font-mono" style={{ color: 'var(--lime)' }}>Message sent successfully.</p>
            )}
            {status === 'error' && (
              <p className="text-sm font-mono" style={{ color: '#ff6b6b' }}>{error || 'Something went wrong.'}</p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-lime self-start disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
