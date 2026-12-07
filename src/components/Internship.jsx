import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaTimes } from 'react-icons/fa'
import { HiBadgeCheck } from 'react-icons/hi'
import { useReveal, fadeUp, fadeIn, stagger, slideRight } from '../hooks/useMotion'

const internship = {
  role: 'Full Stack MERN Intern',
  company: 'Web Development Internship',
  period: '2025',
  description:
    'Developed and deployed a MERN-based web application using React, Node.js, Express.js and MongoDB. Worked on REST API development, JWT authentication, frontend-backend integration and deployment.',
  stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'REST API', 'Render'],
  responsibilities: [
    'Built and integrated RESTful APIs with Express.js and MongoDB Atlas',
    'Implemented JWT-based authentication and protected route middleware',
    'Developed responsive React frontend with component-based architecture',
    'Managed production deployment on Render with environment configuration',
  ],
  certificate: '/internship-certificate.png',
}

export default function Internship() {
  const [modal, setModal] = useState(false)
  const left  = useReveal()
  const right = useReveal()

  return (
    <section id="internship" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">

        <motion.div
          ref={left.ref}
          variants={stagger}
          initial="hidden"
          animate={left.inView ? 'visible' : 'hidden'}
        >
          <motion.p variants={fadeIn} className="label mb-4">Experience</motion.p>
          <motion.h2 variants={fadeUp} className="section-title mb-16">Internship</motion.h2>
        </motion.div>

        <div style={{ borderTop: '1px solid var(--border)' }}>
          <div className="grid md:grid-cols-[220px_1fr] gap-0">

            {/* Left meta */}
            <motion.div
              ref={left.ref}
              variants={stagger}
              initial="hidden"
              animate={left.inView ? 'visible' : 'hidden'}
              className="py-10 pr-10 flex flex-col gap-4"
              style={{ borderRight: '1px solid var(--border)' }}
            >
              <motion.div variants={fadeUp}>
                <p className="font-mono text-xs tracking-[0.2em] uppercase mb-1" style={{ color: 'var(--lime)' }}>
                  {internship.period}
                </p>
                <p className="text-xs" style={{ color: 'var(--text-faint)' }}>Duration: 1 Month</p>
              </motion.div>
              <div className="h-px w-full" style={{ background: 'var(--border)' }} />
              <motion.div variants={fadeUp}>
                <p className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--text-faint)' }}>Type</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{internship.company}</p>
              </motion.div>
              {internship.certificate && (
                <motion.button
                  variants={fadeIn}
                  onClick={() => setModal(true)}
                  className="flex items-center gap-2 text-xs font-mono mt-2 transition-colors w-fit"
                  style={{ color: 'var(--text-faint)' }}
                  whileHover={{ color: 'var(--lime)', x: 2 }}
                >
                  <HiBadgeCheck className="text-sm" /> View Certificate
                </motion.button>
              )}
            </motion.div>

            {/* Right content */}
            <motion.div
              ref={right.ref}
              variants={stagger}
              initial="hidden"
              animate={right.inView ? 'visible' : 'hidden'}
              className="py-10 pl-0 md:pl-12"
            >
              <motion.h3 variants={fadeUp} className="text-2xl font-bold mb-2" style={{ color: 'var(--text)' }}>
                {internship.role}
              </motion.h3>
              <motion.div
                variants={{ hidden: { width: 0 }, visible: { width: 40, transition: { duration: 0.5, delay: 0.2 } } }}
                className="h-0.5 mb-6"
                style={{ background: 'var(--lime)' }}
              />
              <motion.p variants={fadeUp} className="text-base leading-relaxed mb-10" style={{ color: 'var(--text-muted)' }}>
                {internship.description}
              </motion.p>

              <motion.div variants={stagger} className="mb-10">
                <motion.p variants={fadeIn} className="label mb-5">Key Responsibilities</motion.p>
                <div className="flex flex-col gap-3">
                  {internship.responsibilities.map((r) => (
                    <motion.div key={r} variants={slideRight} className="flex items-start gap-3">
                      <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--lime)' }} />
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{r}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={stagger}>
                <motion.p variants={fadeIn} className="label mb-4">Tech Used</motion.p>
                <motion.div variants={stagger} className="flex flex-wrap gap-2">
                  {internship.stack.map((t) => (
                    <motion.span
                      key={t}
                      variants={fadeIn}
                      className="font-mono text-xs px-3 py-1.5 transition-colors duration-150 cursor-default"
                      style={{ border: '1px solid var(--border-md)', color: 'var(--text-muted)' }}
                      whileHover={{ borderColor: 'var(--lime)', color: 'var(--lime)' }}
                    >
                      {t}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.92)' }}
          onClick={() => setModal(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative max-w-3xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(false)}
              className="absolute -top-10 right-0 text-xl transition-colors"
              style={{ color: 'var(--text-muted)' }}
            >
              <FaTimes />
            </button>
            <img src={internship.certificate} alt="Internship Certificate" className="w-full" style={{ border: '1px solid var(--border)' }} />
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
