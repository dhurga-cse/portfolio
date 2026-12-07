import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { stagger, fadeUp, fadeIn, slideRight } from '../hooks/useMotion'

const socialLinks = [
  { href: 'https://github.com/dhurga-cse',                   icon: FaGithub,   label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/dhurga-g-21932b328/', icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'mailto:dhurga.g2024cse@sece.ac.in',              icon: HiMail,     label: 'Email' },
]

function HeroVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Cyan geometric background */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
        {/* Outer ring */}
        <circle cx="250" cy="250" r="220" fill="none" stroke="rgba(34,211,238,0.08)" strokeWidth="1"/>
        <circle cx="250" cy="250" r="180" fill="none" stroke="rgba(34,211,238,0.06)" strokeWidth="1"/>
        {/* Arc segments */}
        <path d="M 250 30 A 220 220 0 0 1 470 250" fill="none" stroke="rgba(34,211,238,0.25)" strokeWidth="1.5"/>
        <path d="M 30 250 A 220 220 0 0 1 250 470" fill="none" stroke="rgba(34,211,238,0.15)" strokeWidth="1"/>
        {/* Corner brackets */}
        <line x1="60" y1="60" x2="100" y2="60" stroke="rgba(34,211,238,0.4)" strokeWidth="1.5"/>
        <line x1="60" y1="60" x2="60" y2="100" stroke="rgba(34,211,238,0.4)" strokeWidth="1.5"/>
        <line x1="440" y1="60" x2="400" y2="60" stroke="rgba(34,211,238,0.4)" strokeWidth="1.5"/>
        <line x1="440" y1="60" x2="440" y2="100" stroke="rgba(34,211,238,0.4)" strokeWidth="1.5"/>
        <line x1="60" y1="440" x2="100" y2="440" stroke="rgba(34,211,238,0.4)" strokeWidth="1.5"/>
        <line x1="60" y1="440" x2="60" y2="400" stroke="rgba(34,211,238,0.4)" strokeWidth="1.5"/>
        <line x1="440" y1="440" x2="400" y2="440" stroke="rgba(34,211,238,0.4)" strokeWidth="1.5"/>
        <line x1="440" y1="440" x2="440" y2="400" stroke="rgba(34,211,238,0.4)" strokeWidth="1.5"/>
        {/* Dots */}
        <circle cx="250" cy="30" r="3" fill="rgba(34,211,238,0.5)"/>
        <circle cx="470" cy="250" r="3" fill="rgba(34,211,238,0.5)"/>
        <circle cx="250" cy="470" r="3" fill="rgba(34,211,238,0.3)"/>
        <circle cx="30" cy="250" r="3" fill="rgba(34,211,238,0.3)"/>
        {/* Scan lines */}
        <line x1="80" y1="250" x2="420" y2="250" stroke="rgba(34,211,238,0.05)" strokeWidth="1"/>
        <line x1="250" y1="80" x2="250" y2="420" stroke="rgba(34,211,238,0.05)" strokeWidth="1"/>
        {/* Glow center */}
        <radialGradient id="cg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(34,211,238,0.12)"/>
          <stop offset="100%" stopColor="rgba(34,211,238,0)"/>
        </radialGradient>
        <circle cx="250" cy="250" r="200" fill="url(#cg)"/>
      </svg>

      {/* Profile photo */}
      <div className="relative z-10" style={{ width: 260, height: 320 }}>
        <div
          className="w-full h-full overflow-hidden"
          style={{
            border: '2px solid rgba(34,211,238,0.35)',
            background: 'var(--bg-4)',
            clipPath: 'polygon(0 0, 92% 0, 100% 8%, 100% 100%, 8% 100%, 0 92%)',
          }}
        >
          <img
            src="/profile.jpeg"
            alt="Dhurga G"
            className="w-full h-full object-cover object-top"
            style={{ filter: 'grayscale(10%) contrast(1.05)' }}
          />
        </div>
        {/* Cyan corner accent */}
        <div
          className="absolute top-0 right-0 w-8 h-8"
          style={{
            background: 'var(--cyan)',
            clipPath: 'polygon(100% 0, 0 0, 100% 100%)',
            opacity: 0.9,
          }}
        />
        {/* Bottom label */}
        <div
          className="absolute -bottom-4 left-0 right-0 flex justify-center"
        >
          <span
            className="font-mono text-xs tracking-widest px-4 py-1.5"
            style={{ background: 'var(--bg-4)', border: '1px solid var(--border)', color: 'var(--cyan)' }}
          >
            DHURGA G · CSE
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen relative overflow-hidden flex items-center"
      style={{ paddingTop: '5rem', background: 'var(--bg)' }}
    >
      {/* Subtle radial glow top-right */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: '60vw', height: '60vh',
          background: 'radial-gradient(ellipse at 80% 10%, rgba(34,211,238,0.06) 0%, transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-16 lg:px-24 py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* LEFT — text content */}
          <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-6">

            {/* Label */}
            <motion.div variants={fadeIn} className="flex items-center gap-3">
              <span className="w-2 h-px" style={{ background: 'var(--cyan)' }} />
              <span className="font-mono text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--cyan)' }}>
                Full Stack Developer · AI Enthusiast
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.div variants={fadeUp}>
              <h1
                className="font-black leading-tight"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', color: 'var(--text)', letterSpacing: '-0.02em' }}
              >
                Building useful<br />software.
              </h1>
              <h1
                className="font-black leading-tight"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', letterSpacing: '-0.02em', color: 'var(--cyan)' }}
              >
                Exploring intelligent<br />systems.
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed max-w-lg"
              style={{ color: 'var(--text-muted)' }}
            >
              I'm a Computer Science Engineering student passionate about building full-stack applications and AI-powered solutions. I enjoy turning real-world problems into practical, scalable and user-friendly software.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
              <motion.button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-lime"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                View Projects <FaArrowRight className="text-xs" />
              </motion.button>
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaDownload className="text-xs" /> Download Resume
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div variants={stagger} className="flex items-center gap-6 pt-2">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  variants={slideRight}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="flex items-center gap-2 font-mono text-xs tracking-widest transition-colors"
                  style={{ color: 'var(--text-faint)' }}
                  whileHover={{ color: 'var(--cyan)', y: -1 }}
                >
                  <Icon className="text-base" /> {label}
                </motion.a>
              ))}
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="flex items-center gap-3 pt-4"
            >
              <motion.div
                className="h-px"
                style={{ background: 'var(--cyan)' }}
                initial={{ width: 0 }}
                animate={{ width: 32 }}
                transition={{ delay: 1.6, duration: 0.5 }}
              />
              <span className="font-mono text-xs tracking-widest" style={{ color: 'var(--text-faint)' }}>
                scroll to explore
              </span>
            </motion.div>
          </motion.div>

          {/* RIGHT — profile photo */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="flex items-center justify-center lg:justify-end"
            style={{ minHeight: 400 }}
          >
            <HeroVisual />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
