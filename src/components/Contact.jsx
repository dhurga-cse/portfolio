import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { sendContact } from '../services/api'
import { useReveal, fadeUp, fadeIn, stagger, slideRight } from '../hooks/useMotion'

const INIT = { name: '', email: '', subject: '', message: '' }

const contactLinks = [
  { href: 'mailto:dhurga.g2024cse@sece.ac.in', icon: HiMail,     label: 'Email',    value: 'dhurga.g2024cse@sece.ac.in' },
  { href: 'https://www.linkedin.com/in/dhurga-g-21932b328/', icon: FaLinkedin, label: 'LinkedIn', value: 'dhurga-g-21932b328' },
  { href: 'https://github.com/dhurga-cse',      icon: FaGithub,   label: 'GitHub',   value: 'dhurga-cse' },
]

const inputStyle = {
  background: 'var(--bg-4)',
  border: '1px solid var(--border-md)',
  color: 'var(--text)',
}

export default function Contact() {
  const [form, setForm]     = useState(INIT)
  const [status, setStatus] = useState(null)
  const [error, setError]   = useState('')
  const left  = useReveal()
  const right = useReveal()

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

        <motion.div
          ref={left.ref}
          variants={stagger}
          initial="hidden"
          animate={left.inView ? 'visible' : 'hidden'}
        >
          <motion.p variants={fadeIn} className="label mb-4">Contact</motion.p>
          <motion.h2 variants={fadeUp} className="section-title mb-4">
            Let's Work<br /><span style={{ color: 'var(--lime)' }}>Together</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-base mb-16 max-w-lg" style={{ color: 'var(--text-muted)' }}>
            Open to internships, collaborations, and interesting projects. Reach out and I'll get back to you.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-px" style={{ border: '1px solid var(--border)' }}>

          {/* Left — contact info */}
          <motion.div
            ref={left.ref}
            variants={stagger}
            initial="hidden"
            animate={left.inView ? 'visible' : 'hidden'}
            className="p-10 flex flex-col gap-8"
            style={{ background: 'var(--bg-3)', borderRight: '1px solid var(--border)' }}
          >
            <div>
              <motion.p variants={fadeIn} className="label mb-6">Direct Contact</motion.p>
              <div className="flex flex-col gap-5">
                {contactLinks.map(({ href, icon: Icon, label, value }) => (
                  <motion.a
                    key={label}
                    variants={slideRight}
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer"
                    className="flex items-center gap-4 group"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Icon className="text-xl flex-shrink-0" style={{ color: 'var(--lime)' }} />
                    <div>
                      <p className="font-mono text-xs mb-0.5" style={{ color: 'var(--text-faint)' }}>{label}</p>
                      <p className="text-sm font-medium transition-colors group-hover:text-[var(--lime)]" style={{ color: 'var(--text)' }}>
                        {value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div variants={fadeUp} style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
              <p className="label mb-3">Availability</p>
              <div className="flex items-center gap-2 mb-2">
                <motion.span
                  className="w-2 h-2 rounded-full"
                  style={{ background: 'var(--lime)', boxShadow: '0 0 6px var(--lime)' }}
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm font-mono" style={{ color: 'var(--lime)' }}>Open to opportunities</span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Internships · Collaborations · Projects</p>
              <p className="text-xs mt-2 font-mono" style={{ color: 'var(--text-faint)' }}>Response within 24 hours.</p>
            </motion.div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            ref={right.ref}
            variants={stagger}
            initial="hidden"
            animate={right.inView ? 'visible' : 'hidden'}
            onSubmit={onSubmit}
            className="p-10 flex flex-col gap-5"
            style={{ background: 'var(--bg-3)' }}
          >
            <motion.p variants={fadeIn} className="label mb-2">Send a Message</motion.p>

            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'name',  type: 'text',  placeholder: 'Your name',       label: 'Name' },
                { name: 'email', type: 'email', placeholder: 'your@email.com',  label: 'Email' },
              ].map(({ name, type, placeholder, label }) => (
                <div key={name}>
                  <label className="font-mono text-xs mb-2 block" style={{ color: 'var(--text-faint)' }}>{label}</label>
                  <input
                    name={name} type={type} value={form[name]} onChange={onChange} required
                    placeholder={placeholder}
                    className="w-full px-4 py-3 text-sm outline-none transition-colors"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--lime)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border-md)'}
                  />
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp}>
              <label className="font-mono text-xs mb-2 block" style={{ color: 'var(--text-faint)' }}>Subject</label>
              <input
                name="subject" value={form.subject} onChange={onChange} required
                placeholder="What's this about?"
                className="w-full px-4 py-3 text-sm outline-none transition-colors"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--lime)'}
                onBlur={e => e.target.style.borderColor = 'var(--border-md)'}
              />
            </motion.div>

            <motion.div variants={fadeUp}>
              <label className="font-mono text-xs mb-2 block" style={{ color: 'var(--text-faint)' }}>Message</label>
              <textarea
                name="message" value={form.message} onChange={onChange} required rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="w-full px-4 py-3 text-sm outline-none resize-none transition-colors"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--lime)'}
                onBlur={e => e.target.style.borderColor = 'var(--border-md)'}
              />
            </motion.div>

            {status === 'success' && (
              <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-mono" style={{ color: 'var(--lime)' }}>
                Message sent successfully.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-mono" style={{ color: '#ff6b6b' }}>
                {error || 'Something went wrong.'}
              </motion.p>
            )}

            <motion.div variants={fadeUp}>
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                className="btn-lime self-start disabled:opacity-50"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </motion.button>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
