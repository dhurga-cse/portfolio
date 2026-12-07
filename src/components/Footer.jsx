import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { useReveal, fadeUp, fadeIn, stagger } from '../hooks/useMotion'

const socials = [
  { href: 'https://github.com/dhurga-cse',                   icon: FaGithub,   label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/dhurga-g-21932b328/', icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'mailto:dhurga.g2024cse@sece.ac.in',              icon: HiMail,     label: 'Email' },
]

export default function Footer() {
  const { ref, inView } = useReveal()

  return (
    <motion.footer
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="px-5 sm:px-8 md:px-16 lg:px-24 py-10"
      style={{ borderTop: '2px solid var(--cyan)', background: 'var(--bg)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

        <motion.div variants={fadeUp}>
          <p className="font-bold text-base mb-0.5" style={{ color: 'var(--cyan)' }}>Dhurga G.</p>
          <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Full Stack Developer</p>
          <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
            © {new Date().getFullYear()} Dhurga G. Built with React & Node.js.
          </p>
        </motion.div>

        <motion.div variants={fadeIn} className="flex items-center gap-6">
          {socials.map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              aria-label={label}
              className="text-lg transition-colors"
              style={{ color: 'var(--text-faint)' }}
              whileHover={{ color: 'var(--cyan)', y: -2 }}
              transition={{ duration: 0.15 }}
            >
              <Icon />
            </motion.a>
          ))}
          <motion.a
            href="/admin"
            className="font-mono text-xs transition-colors"
            style={{ color: 'var(--text-faint)' }}
            whileHover={{ color: 'var(--cyan)' }}
          >
            Admin
          </motion.a>
        </motion.div>

      </div>
    </motion.footer>
  )
}
