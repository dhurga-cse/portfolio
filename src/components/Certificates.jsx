import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiBadgeCheck } from 'react-icons/hi'
import { FaTimes } from 'react-icons/fa'
import { useReveal, fadeUp, fadeIn, stagger } from '../hooks/useMotion'

const categories = [
  {
    label: 'Languages',
    items: [
      { title: 'Completion of CPP Training',   issuer: 'IIT Bombay',  year: '2025', certificate: '/cpp-certificate.png' },
      { title: 'Completion of C Training',     issuer: 'IIT Bombay',  year: '2024', certificate: '/c-certificate.png' },
      { title: 'C and C++ — Intermediate',     issuer: 'Sololearn',   year: '2025', certificate: '/cpp-intermediate-certificate.png' },
      { title: 'Python — Intermediate',        issuer: 'Sololearn',   year: '2025', certificate: '/python-intermediate-certificate.png' },
      { title: 'JavaScript — Intermediate',    issuer: 'Sololearn',   year: '2025', certificate: '/javascript-intermediate-certificate.png' },
    ],
  },
  {
    label: 'Data Structures & Algorithms',
    items: [
      { title: 'Mastering DSA Using C and C++', issuer: 'Udemy', year: '2025', certificate: '/dsa-certificate.png' },
    ],
  },
  {
    label: 'Database',
    items: [
      { title: 'SQL Certificate (Basic / Intermediate)', issuer: 'HackerRank', year: '2025', certificate: ['/sql-basic-certificate.png', '/sql-intermediate-certificate.png'] },
      { title: 'Top DBMS Interview Questions',           issuer: 'CodeChef',   year: '2024', certificate: '/dbms-certificate.png' },
    ],
  },
]

function CertCategory({ label, items, onView, defaultCollapsed }) {
  const [expanded, setExpanded] = useState(!defaultCollapsed)
  const { ref, inView } = useReveal()
  const visible = expanded ? items : items.slice(0, 3)
  const hasMore = items.length > 3

  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      <motion.div variants={fadeIn} className="flex items-center gap-4 mb-6">
        <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--cyan)' }}>{label}</span>
        <div className="flex-1" style={{ height: '1px', background: 'var(--border)' }} />
        <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>{items.length}</span>
      </motion.div>
      <div className="flex flex-col">
        {visible.map(({ title, issuer, year, certificate }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            className="grid grid-cols-[1fr_auto] items-center group cursor-pointer"
            style={{ borderTop: '1px solid var(--border)', padding: '1.1rem 0' }}
            onClick={() => certificate && onView(certificate)}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15 }}
          >
            <div className="flex items-center gap-4">
              <HiBadgeCheck
                className="text-base flex-shrink-0 transition-colors duration-150 group-hover:text-[#22D3EE]"
                style={{ color: 'var(--text-faint)' }}
              />
              <div>
                <p className="text-sm font-semibold transition-colors duration-150 group-hover:text-[#22D3EE]" style={{ color: 'var(--text)' }}>
                  {title}
                </p>
                <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--text-faint)' }}>
                  {issuer} · {year}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs transition-colors duration-150 group-hover:text-[#22D3EE] ml-8" style={{ color: 'var(--text-faint)' }}>
              View{Array.isArray(certificate) ? ' (2)' : ''} →
            </span>
          </motion.div>
        ))}
        {hasMore && (
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
            <button
              onClick={() => setExpanded(!expanded)}
              className="font-mono text-xs transition-colors flex items-center gap-2"
              style={{ color: 'var(--text-faint)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
            >
              {expanded ? `− Show less` : `+ Show ${items.length - 3} more`}
            </button>
          </div>
        )}
        {!hasMore && <div style={{ borderTop: '1px solid var(--border)' }} />}
      </div>
    </motion.div>
  )
}

export default function Certificates() {
  const [modal, setModal] = useState(null)
  const header = useReveal()

  return (
    <section id="certificates" className="section-pad" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto">

        <motion.div
          ref={header.ref}
          variants={stagger}
          initial="hidden"
          animate={header.inView ? 'visible' : 'hidden'}
        >
          <motion.p variants={fadeIn} className="label mb-4">06 / Certificates</motion.p>
          <motion.h2 variants={fadeUp} className="section-title mb-16">Certificates<span style={{ color: 'var(--cyan)' }}>.</span></motion.h2>
        </motion.div>

        <div className="flex flex-col gap-12">
          {categories.map(({ label, items }, i) => (
            <CertCategory key={label} label={label} items={items} onView={setModal} defaultCollapsed={i === 0} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.92)' }}
            onClick={() => setModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative max-w-3xl w-full flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setModal(null)} className="absolute -top-10 right-0 text-xl" style={{ color: 'var(--text-muted)' }}>
                <FaTimes />
              </button>
              {Array.isArray(modal)
                ? modal.map((src, i) => <img key={i} src={src} alt={`Certificate ${i + 1}`} className="w-full" style={{ border: '1px solid var(--border)' }} />)
                : <img src={modal} alt="Certificate" className="w-full" style={{ border: '1px solid var(--border)' }} />
              }
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
