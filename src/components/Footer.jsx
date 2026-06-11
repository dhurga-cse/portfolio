import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'

export default function Footer() {
  return (
    <footer
      className="py-8 px-6 text-center"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-secondary) 50%, transparent)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <p className="font-mono text-violet-500 font-bold text-lg mb-3">Dhurga G</p>
      <div className="flex justify-center gap-6 mb-4">
        <a href="https://github.com/dhurga-cse" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-violet-500 transition-colors text-xl"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/dhurga-g-21932b328/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-violet-500 transition-colors text-xl"><FaLinkedin /></a>
        <a href="mailto:dhurga.g2024cse@sece.ac.in" className="text-slate-400 hover:text-violet-500 transition-colors text-xl"><HiMail /></a>
      </div>
      <p className="text-sm" style={{ color: 'var(--text-faint)' }}>
        © {new Date().getFullYear()} Dhurga. Built with React & Tailwind CSS.
      </p>
      <a
        href="/admin"
        className="text-xs text-slate-600 hover:text-violet-500 transition-colors mt-2 inline-block"
        title="Admin Panel"
      >
        ⚙ Admin
      </a>
    </footer>
  )
}
