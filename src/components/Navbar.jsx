import { useState, useEffect } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const links = ['About', 'Skills', 'Internship', 'Projects', 'Achievements', 'Certificates', 'Coding', 'Contact']

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header
      className="fixed top-0 w-full z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 md:px-16 lg:px-24 py-5 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-mono text-sm font-semibold tracking-widest transition-colors"
          style={{ color: 'var(--lime)' }}
        >
          DG.
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                className="text-xs font-mono tracking-widest uppercase transition-colors duration-200"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={e => e.target.style.color = 'var(--lime)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-4">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex btn-lime text-xs tracking-widest"
          >
            Resume
          </a>
          <button
            className="md:hidden text-xl transition-colors"
            style={{ color: 'var(--text-muted)' }}
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden px-5 pb-8 pt-2 flex flex-col gap-1"
          style={{ background: 'rgba(10,10,10,0.98)', borderTop: '1px solid var(--border)' }}
        >
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className="text-left py-3 text-sm font-mono tracking-widest uppercase transition-colors"
              style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}
            >
              {l}
            </button>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-lime mt-4 text-xs tracking-widest justify-center">
            Resume
          </a>
        </div>
      )}
    </header>
  )
}
