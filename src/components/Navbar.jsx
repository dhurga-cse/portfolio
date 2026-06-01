import { useState, useEffect } from 'react'
import { HiMenuAlt3, HiX, HiMoon, HiSun } from 'react-icons/hi'
import { useTheme } from '../App'

const links = ['About', 'Skills', 'Internship', 'Projects', 'Achievements', 'Certificates', 'Coding', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { dark, setDark } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  const scrolledStyle = scrolled
    ? { backgroundColor: 'var(--navbar-scrolled)', backdropFilter: 'blur(12px)', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }
    : {}

  return (
    <header style={scrolledStyle} className="fixed top-0 w-full z-50 transition-all duration-300">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <span
          className="font-mono text-lg sm:text-xl font-bold gradient-text cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Dhurga G
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-6 lg:gap-8">
          {links.map((l) => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                className="text-slate-400 hover:text-violet-500 transition-colors duration-200 text-sm font-medium"
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme toggle */}
          <button
            onClick={() => setDark(!dark)}
            title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-violet-500/40 text-slate-400 hover:text-violet-500 hover:border-violet-500 transition-all duration-200 text-lg"
          >
            {dark ? <HiSun /> : <HiMoon />}
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-slate-400 text-2xl hover:text-violet-500 transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          style={{ backgroundColor: 'var(--mobile-menu-bg)', backdropFilter: 'blur(12px)' }}
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-1 border-t border-white/5"
        >
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className="text-slate-400 hover:text-violet-500 text-left py-2.5 text-sm font-medium transition-colors border-b border-white/5 last:border-0"
            >
              {l}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
