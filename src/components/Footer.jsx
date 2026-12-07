import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'

export default function Footer() {
  return (
    <footer
      className="px-5 sm:px-8 md:px-16 lg:px-24 py-12"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

        <div>
          <p className="font-mono text-sm font-semibold mb-1" style={{ color: 'var(--lime)' }}>DG.</p>
          <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
            © {new Date().getFullYear()} Dhurga Ganesan. Built with React & Node.js.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://github.com/dhurga-cse" target="_blank" rel="noreferrer"
            className="text-lg transition-colors"
            style={{ color: 'var(--text-faint)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
          >
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/dhurga-g-21932b328/" target="_blank" rel="noreferrer"
            className="text-lg transition-colors"
            style={{ color: 'var(--text-faint)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
          >
            <FaLinkedin />
          </a>
          <a href="mailto:dhurga.g2024cse@sece.ac.in"
            className="text-lg transition-colors"
            style={{ color: 'var(--text-faint)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
          >
            <HiMail />
          </a>
          <a
            href="/admin"
            className="font-mono text-xs transition-colors"
            style={{ color: 'var(--text-faint)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
          >
            Admin
          </a>
        </div>

      </div>
    </footer>
  )
}
