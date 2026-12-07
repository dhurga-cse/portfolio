import { useEffect, useRef } from 'react'
import { FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'

/* ── Animated grid canvas background ── */
function GridCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let w, h

    const resize = () => {
      w = canvas.width  = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Dots grid with slow pulse
    let tick = 0
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const spacing = 48
      const cols = Math.ceil(w / spacing)
      const rows = Math.ceil(h / spacing)
      tick += 0.008

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * spacing
          const y = r * spacing
          // wave pulse from top-right
          const dist = Math.sqrt(Math.pow(c - cols, 2) + Math.pow(r, 2))
          const alpha = 0.04 + 0.06 * Math.abs(Math.sin(dist * 0.4 - tick))
          ctx.beginPath()
          ctx.arc(x, y, 1, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(182,245,66,${alpha})`
          ctx.fill()
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-between relative overflow-hidden"
      style={{ paddingTop: '7rem' }}
    >
      <GridCanvas />

      {/* Lime glow — top right corner */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: '50vw',
          height: '50vh',
          background: 'radial-gradient(circle at 90% 5%, rgba(182,245,66,0.07) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-16 lg:px-24 flex flex-col flex-1 justify-between py-12 relative z-10">

        {/* Top — name + role */}
        <div>
          {/* Status */}
          <div className="flex items-center gap-2 mb-10">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--lime)' }} />
            <span className="font-mono text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)' }}>
              Available for internships
            </span>
          </div>

          {/* Name */}
          <h1
            className="font-black tracking-tight leading-[0.88] mb-6"
            style={{ fontSize: 'clamp(4rem, 12vw, 10rem)', color: 'var(--text)' }}
          >
            DHURGA<span style={{ color: 'var(--lime)' }}> G</span>
          </h1>

          {/* Role line */}
          <p
            className="font-mono text-sm tracking-[0.25em] uppercase mb-10"
            style={{ color: 'var(--text-muted)' }}
          >
            Full Stack Developer&nbsp;&nbsp;|&nbsp;&nbsp;AI Enthusiast
          </p>

          {/* Divider */}
          <div className="w-full h-px mb-10" style={{ background: 'var(--border)' }} />

          {/* Main headline */}
          <p
            className="font-semibold leading-tight mb-6 max-w-3xl"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)', color: 'var(--text)' }}
          >
            Building useful software.{' '}
            <span style={{ color: 'var(--lime)' }}>Exploring intelligent systems.</span>
          </p>

          {/* Short intro */}
          <p
            className="text-base leading-relaxed max-w-xl"
            style={{ color: 'var(--text-muted)' }}
          >
            I'm a Computer Science Engineering student passionate about building full-stack applications and AI-powered solutions. I enjoy turning real-world problems into practical, scalable and user-friendly software.
          </p>
        </div>

        {/* Bottom — CTAs + photo + socials */}
        <div className="mt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-10">

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-lime"
            >
              View Projects <FaArrowRight className="text-xs" />
            </button>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-ghost">
              Download Resume
            </a>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-ghost"
            >
              Contact Me
            </button>
          </div>

          {/* Profile photo + socials */}
          <div className="flex items-end gap-8">
            {/* Photo */}
            <div className="relative flex-shrink-0">
              <div
                className="w-24 h-24 sm:w-32 sm:h-32 overflow-hidden"
                style={{ border: '1px solid var(--border-md)' }}
              >
                <img
                  src="/profile.jpeg"
                  alt="Dhurga G"
                  className="w-full h-full object-cover"
                  style={{ filter: 'grayscale(20%)' }}
                />
              </div>
              {/* Lime corner accent */}
              <div
                className="absolute -bottom-1 -right-1 w-4 h-4"
                style={{ background: 'var(--lime)' }}
              />
            </div>

            {/* Socials */}
            <div className="flex flex-col gap-3 pb-1">
              <a
                href="https://github.com/dhurga-cse"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-mono text-xs tracking-widest transition-colors group"
                style={{ color: 'var(--text-faint)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
              >
                <FaGithub /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/dhurga-g-21932b328/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-mono text-xs tracking-widest transition-colors"
                style={{ color: 'var(--text-faint)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
              >
                <FaLinkedin /> LinkedIn
              </a>
              <a
                href="mailto:dhurga.g2024cse@sece.ac.in"
                className="flex items-center gap-2 font-mono text-xs tracking-widest transition-colors"
                style={{ color: 'var(--text-faint)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
              >
                <HiMail /> Email
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 flex items-center gap-3">
          <div className="w-8 h-px" style={{ background: 'var(--lime)' }} />
          <span className="font-mono text-xs tracking-widest" style={{ color: 'var(--text-faint)' }}>
            scroll to explore
          </span>
        </div>

      </div>
    </section>
  )
}
