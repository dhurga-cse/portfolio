import { FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-end section-pad pt-32 relative overflow-hidden"
    >
      {/* Subtle lime glow — top right */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 80% 10%, rgba(182,245,66,0.06) 0%, transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto w-full">

        {/* Status pill */}
        <div className="flex items-center gap-2 mb-10">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--lime)' }} />
          <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>
            Available for internships
          </span>
        </div>

        {/* Main heading — editorial large type */}
        <div className="mb-8">
          <h1
            className="font-black leading-[0.9] tracking-tight mb-4"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)', color: 'var(--text)' }}
          >
            Dhurga
          </h1>
          <h1
            className="font-black leading-[0.9] tracking-tight"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)', color: 'var(--lime)' }}
          >
            Ganesan
          </h1>
        </div>

        {/* Role + description row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <p className="text-lg md:text-xl font-light leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Full Stack Developer — MERN, Django, AI/ML.
              <br />
              Building production-grade software from UI to infrastructure.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>280+ LeetCode</span>
            <span style={{ color: 'var(--border-md)' }}>·</span>
            <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>1380+ Skillrack</span>
            <span style={{ color: 'var(--border-md)' }}>·</span>
            <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>6 Projects</span>
          </div>
        </div>

        {/* Divider */}
        <div className="divider mb-8" />

        {/* Bottom row — CTAs + socials */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-lime"
            >
              Download Resume <FaArrowRight className="text-xs" />
            </a>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-ghost"
            >
              Get In Touch
            </button>
          </div>

          <div className="flex items-center gap-5">
            <a href="https://github.com/dhurga-cse" target="_blank" rel="noreferrer"
              className="transition-colors text-lg"
              style={{ color: 'var(--text-faint)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
            >
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/dhurga-g-21932b328/" target="_blank" rel="noreferrer"
              className="transition-colors text-lg"
              style={{ color: 'var(--text-faint)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
            >
              <FaLinkedin />
            </a>
            <a href="mailto:dhurga.g2024cse@sece.ac.in"
              className="transition-colors text-lg"
              style={{ color: 'var(--text-faint)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
            >
              <HiMail />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
