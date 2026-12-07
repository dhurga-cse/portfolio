import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { useReveal, fadeUp, fadeIn, stagger } from '../hooks/useMotion'

const socials = [
  { href: 'https://github.com/dhurga-cse',                    icon: FaGithub,   label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/dhurga-g-21932b328/', icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'mailto:dhurga.g2024cse@sece.ac.in',               icon: HiMail,     label: 'Email' },
]

export default function Footer() {
  const { ref, inView } = useReveal()

  return (
    <motion.footer
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="px-5 sm:px-8 md:px-16 lg:px-24 py-12"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

        <motion.div variants={fadeUp}>
          <p className="font-mono text-sm font-semibold mb-1" style={{ color: 'var(--lime)' }}>DG.</p>
          <p className="text-xs font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>Dhurga G — Full Stack Developer</p>
          <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
            © {new Date().getFullYear()} Dhurga Ganesan. Built with React &amp; Node.js.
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
              whileHover={{ color: 'var(--lime)', y: -2 }}
              transition={{ duration: 0.15 }}
            >
              <Icon />
            </motion.a>
          ))}
          <motion.a
            href="/admin"
            className="font-mono text-xs transition-colors"
            style={{ color: 'var(--text-faint)' }}
            whileHover={{ color: 'var(--lime)' }}
          >
            Admin
          </motion.a>
        </motion.div>

      </div>
    </motion.footer>
  )
}
