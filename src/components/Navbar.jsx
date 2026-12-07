import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX, HiDownload } from 'react-icons/hi'

const links = [
  { label: 'Home',         id: 'hero' },
  { label: 'About',        id: 'about' },
  { label: 'Experience',   id: 'internship' },
  { label: 'Projects',     id: 'projects' },
  { label: 'Skills',       id: 'skills' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact',      id: 'contact' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive]   = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const offsets = links.map(({ id }) => {
        const el = document.getElementById(id)
        return el ? { id, top: el.getBoundingClientRect().top } : null
      }).filter(Boolean)
      const current = offsets.filter(o => o.top <= 120).at(-1)
      setActive(current?.id ?? '')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header
      className="fixed top-0 w-full z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(8,9,12,0.96)' : 'rgba(8,9,12,0.7)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 md:px-16 lg:px-24 py-4 flex items-center justify-between">

        {/* Logo */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-bold text-base tracking-tight"
          style={{ color: 'var(--cyan)' }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Dhurga G.
        </motion.button>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-7">
          {links.map(({ label, id }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className="relative text-xs font-medium tracking-wide transition-colors duration-200"
                style={{ color: active === id ? 'var(--cyan)' : 'var(--text-muted)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
                onMouseLeave={e => e.currentTarget.style.color = active === id ? 'var(--cyan)' : 'var(--text-muted)'}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-px"
                    style={{ background: 'var(--cyan)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Resume CTA + hamburger */}
        <div className="flex items-center gap-4">
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200"
            style={{ border: '1px solid var(--cyan)', color: 'var(--cyan)' }}
            whileHover={{ background: 'rgba(34,211,238,0.1)', y: -1 }}
            whileTap={{ scale: 0.97 }}
          >
            <HiDownload /> Resume
          </motion.a>
          <button
            className="lg:hidden text-xl transition-colors p-1"
            style={{ color: 'var(--text-muted)' }}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{ display: 'block' }}
              >
                {open ? <HiX /> : <HiMenuAlt3 />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden"
            style={{ background: 'rgba(8,9,12,0.98)', borderTop: '1px solid var(--border)' }}
          >
            <div className="px-5 pb-8 pt-4 flex flex-col gap-1">
              {links.map(({ label, id }, i) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  onClick={() => scrollTo(id)}
                  className="text-left py-3.5 text-sm font-medium tracking-wide transition-colors"
                  style={{
                    color: active === id ? 'var(--cyan)' : 'var(--text-muted)',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <span className="font-mono text-xs mr-3" style={{ color: 'var(--text-faint)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {label}
                </motion.button>
              ))}
              <motion.a
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: links.length * 0.04 }}
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex items-center justify-center gap-2 py-3 text-sm font-semibold transition-all"
                style={{ border: '1px solid var(--cyan)', color: 'var(--cyan)' }}
              >
                <HiDownload /> Download Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
