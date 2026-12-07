import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { stagger, fadeUp, fadeIn, slideRight } from '../hooks/useMotion'

/* ── Animated dot-grid canvas ── */
function GridCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId, w, h, tick = 0
    const resize = () => {
      w = canvas.width  = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const spacing = 48
      const cols = Math.ceil(w / spacing)
      const rows = Math.ceil(h / spacing)
      tick += 0.008
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const dist = Math.sqrt(Math.pow(c - cols, 2) + Math.pow(r, 2))
          const alpha = 0.04 + 0.06 * Math.abs(Math.sin(dist * 0.4 - tick))
          ctx.beginPath()
          ctx.arc(c * spacing, r * spacing, 1, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(34,211,238,${alpha})`
          ctx.fill()
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.55 }}
    />
  )
}

const socialLinks = [
  { href: 'https://github.com/dhurga-cse',                    icon: FaGithub,   label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/dhurga-g-21932b328/', icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'mailto:dhurga.g2024cse@sece.ac.in',               icon: HiMail,     label: 'Email' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-between relative overflow-hidden"
      style={{ paddingTop: '7rem' }}
    >
      <GridCanvas />

      {/* Lime glow */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: '50vw', height: '50vh',
          background: 'radial-gradient(circle at 90% 5%, rgba(34,211,238,0.07) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-16 lg:px-24 flex flex-col flex-1 justify-between py-12 relative z-10">

        {/* Top */}
        <motion.div variants={stagger} initial="hidden" animate="visible">

          {/* Status badge */}
          <motion.div variants={fadeIn} className="flex items-center gap-2 mb-10">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--lime)' }} />
            <span className="font-mono text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)' }}>
              Available for internships
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={fadeUp}
            className="font-black tracking-tight leading-[0.88] mb-6"
            style={{ fontSize: 'clamp(3.5rem, 11vw, 10rem)', color: 'var(--text)' }}
          >
            DHURGA<span style={{ color: 'var(--lime)' }}> G</span>
          </motion.h1>

          {/* Role */}
          <motion.p
            variants={fadeUp}
            className="font-mono text-sm tracking-[0.25em] uppercase mb-10"
            style={{ color: 'var(--text-muted)' }}
          >
            Full Stack Developer&nbsp;&nbsp;|&nbsp;&nbsp;AI Enthusiast
          </motion.p>

          <motion.div variants={fadeIn} className="w-full h-px mb-10" style={{ background: 'var(--border)' }} />

          {/* Headline */}
          <motion.p
            variants={fadeUp}
            className="font-semibold leading-tight mb-6 max-w-3xl"
            style={{ fontSize: 'clamp(1.3rem, 2.8vw, 2.1rem)', color: 'var(--text)' }}
          >
            Building useful software.{' '}
            <span style={{ color: 'var(--lime)' }}>Exploring intelligent systems.</span>
          </motion.p>

          {/* Intro */}
          <motion.p
            variants={fadeUp}
            className="text-base leading-relaxed max-w-xl"
            style={{ color: 'var(--text-muted)' }}
          >
            I'm a Computer Science Engineering student passionate about building full-stack applications and AI-powered solutions. I enjoy turning real-world problems into practical, scalable and user-friendly software.
          </motion.p>
        </motion.div>

        {/* Bottom — CTAs + photo + socials */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="mt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
        >
          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 flex-wrap">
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
              Download Resume
            </motion.a>
            <motion.button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-ghost"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Contact Me
            </motion.button>
          </motion.div>

          {/* Photo + socials */}
          <motion.div variants={fadeIn} className="flex items-end gap-8">
            {/* Photo */}
            <div className="relative flex-shrink-0">
              <motion.div
                className="w-24 h-24 sm:w-32 sm:h-32 overflow-hidden"
                style={{ border: '1px solid var(--border-md)' }}
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <img
                  src="/profile.jpeg"
                  alt="Dhurga G"
                  className="w-full h-full object-cover"
                  style={{ filter: 'grayscale(20%)' }}
                />
              </motion.div>
              {/* Lime corner accent — animated */}
              <motion.div
                className="absolute -bottom-1 -right-1 w-4 h-4"
                style={{ background: 'var(--lime)' }}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            {/* Socials */}
            <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-3 pb-1">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  variants={slideRight}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="flex items-center gap-2 font-mono text-xs tracking-widest transition-colors"
                  style={{ color: 'var(--text-faint)' }}
                  whileHover={{ x: 4, color: 'var(--lime)' }}
                >
                  <Icon /> {label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-10 flex items-center gap-3"
        >
          <motion.div
            className="h-px"
            style={{ background: 'var(--lime)' }}
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ delay: 1.4, duration: 0.5 }}
          />
          <span className="font-mono text-xs tracking-widest" style={{ color: 'var(--text-faint)' }}>
            scroll to explore
          </span>
        </motion.div>

      </div>
    </section>
  )
}
