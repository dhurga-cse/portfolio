import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaTrophy, FaUsers, FaStar, FaLightbulb, FaRocket } from 'react-icons/fa'
import { HiBadgeCheck } from 'react-icons/hi'
import { useReveal, fadeUp, fadeIn, stagger } from '../hooks/useMotion'

const achievements = [
  {
    title: 'Finalist — Reverse Coding X',
    org: 'Shaastra 2026, IIT Madras',
    year: '2026',
    desc: 'Selected as a finalist in Reverse Coding X at Shaastra, the prestigious annual technical festival of IIT Madras.',
    certificate: '/reverse-coding-certificate.png',
    icon: FaTrophy,
    highlight: true,
  },
  {
    title: 'Elite Her',
    org: 'Elite Her Program',
    year: '2026',
    desc: 'Recognized through the Elite Her program, celebrating excellence and achievement among women in technology and innovation.',
    certificate: '/elite-her-certificate.png',
    icon: FaStar,
  },
  {
    title: 'Hackathon Participant',
    org: 'Coimbatore Institute of Technology',
    year: '2026',
    desc: 'Participated in a national-level hackathon at CIT, building innovative solutions under tight deadlines.',
    certificate: '/cit-hackathon-certificate.png',
    icon: FaUsers,
  },
  {
    title: 'Design Thinking',
    org: 'Certification Program',
    year: '2026',
    desc: 'Completed a Design Thinking certification — human-centered problem solving, ideation, prototyping, and innovative solution design.',
    certificate: '/design-thinking-certificate.png',
    icon: FaLightbulb,
  },
  {
    title: 'Young Turks',
    org: 'Young Turks Program',
    year: '2025',
    desc: 'Selected for the Young Turks program, recognizing young innovators and emerging leaders in technology and entrepreneurship.',
    certificate: '/young-turks-certificate.png',
    icon: FaRocket,
  },
]

export default function Achievements() {
  const [modal, setModal] = useState(null)
  const header = useReveal()
  const list   = useReveal()

  return (
    <section id="achievements" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">

        <motion.div
          ref={header.ref}
          variants={stagger}
          initial="hidden"
          animate={header.inView ? 'visible' : 'hidden'}
        >
          <motion.p variants={fadeIn} className="label mb-4">Recognition</motion.p>
          <motion.h2 variants={fadeUp} className="section-title mb-16">Achievements</motion.h2>
        </motion.div>

        <motion.div
          ref={list.ref}
          variants={stagger}
          initial="hidden"
          animate={list.inView ? 'visible' : 'hidden'}
          className="flex flex-col"
        >
          {achievements.map(({ title, org, year, desc, certificate, icon: Icon, highlight }, i) => (
            <motion.div
              key={title}
              variants={fadeUp}
              className="grid md:grid-cols-[80px_1fr_160px] gap-0 group"
              style={{
                borderTop: '1px solid var(--border)',
                padding: '2rem 0',
                background: highlight ? 'rgba(182,245,66,0.03)' : 'transparent',
              }}
              whileHover={{ background: highlight ? 'rgba(182,245,66,0.05)' : 'rgba(255,255,255,0.01)' }}
              transition={{ duration: 0.15 }}
            >
              {/* Index + Icon */}
              <div className="flex flex-col items-start gap-3 pb-2 md:pb-0">
                <span className="font-mono text-xs tracking-widest" style={{ color: highlight ? 'var(--lime)' : 'var(--text-faint)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Icon className="text-base" style={{ color: highlight ? 'var(--lime)' : 'var(--text-faint)' }} />
              </div>

              {/* Content */}
              <div className="md:px-8">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h3 className="text-lg font-bold" style={{ color: highlight ? 'var(--lime)' : 'var(--text)' }}>
                    {title}
                  </h3>
                  {highlight && (
                    <span
                      className="font-mono text-xs px-2 py-0.5"
                      style={{ background: 'rgba(182,245,66,0.12)', color: 'var(--lime)', border: '1px solid rgba(182,245,66,0.3)' }}
                    >
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-sm mb-3 font-mono" style={{ color: 'var(--text-faint)' }}>
                  {org} · {year}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{desc}</p>
              </div>

              {/* Certificate */}
              <div className="mt-4 md:mt-0 flex items-start justify-end">
                {certificate && (
                  <motion.button
                    onClick={() => setModal(certificate)}
                    className="flex items-center gap-2 text-xs font-mono transition-colors whitespace-nowrap"
                    style={{ color: 'var(--text-faint)' }}
                    whileHover={{ color: 'var(--lime)', x: -2 }}
                  >
                    <HiBadgeCheck /> View Cert
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
          <div style={{ borderTop: '1px solid var(--border)' }} />
        </motion.div>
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
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setModal(null)} className="absolute -top-10 right-0 text-xl" style={{ color: 'var(--text-muted)' }}>
                <FaTimes />
              </button>
              <img src={modal} alt="Certificate" className="w-full" style={{ border: '1px solid var(--border)' }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
