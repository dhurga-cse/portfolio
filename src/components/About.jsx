import { motion } from 'framer-motion'
import { useReveal, fadeUp, fadeIn, stagger, slideRight } from '../hooks/useMotion'

const stats = [
  { value: '280+',  label: 'LeetCode Problems' },
  { value: '1380+', label: 'Skillrack Problems' },
  { value: '6+',    label: 'Projects Built' },
  { value: '3+',    label: 'Hackathons' },
]

const areas = [
  'Full Stack Web Development (MERN, Django)',
  'AI & Computer Vision (YOLO, OpenCV)',
  'Data Structures & Algorithms',
  'REST API Design & JWT Authentication',
  'Cloud Deployment (Vercel, Render, MongoDB Atlas)',
]

export default function About() {
  const left  = useReveal()
  const right = useReveal()

  return (
    <section id="about" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1fr_400px] gap-16 md:gap-24 items-start">

          {/* Left */}
          <motion.div
            ref={left.ref}
            variants={stagger}
            initial="hidden"
            animate={left.inView ? 'visible' : 'hidden'}
          >
            <motion.p variants={fadeIn} className="label mb-6">About</motion.p>
            <motion.h2 variants={fadeUp} className="section-title mb-10">
              Who I<br /><span style={{ color: 'var(--lime)' }}>Am</span>
            </motion.h2>

            <motion.div variants={stagger} className="flex flex-col gap-4 max-w-lg">
              {[
                'Third-year Computer Science Engineering student with hands-on experience in full-stack development and AI-powered applications.',
                'I focus on building practical, scalable software — from REST APIs and database design to responsive frontends and machine learning integrations.',
                'Outside of projects, I actively practice DSA on LeetCode and Skillrack, and participate in hackathons to sharpen problem-solving under pressure.',
              ].map((text) => (
                <motion.p key={text} variants={fadeUp} className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {text}
                </motion.p>
              ))}
            </motion.div>

            <motion.div variants={stagger} className="mt-10 flex flex-col gap-3">
              {areas.map((item) => (
                <motion.div key={item} variants={slideRight} className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--lime)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right */}
          <motion.div
            ref={right.ref}
            variants={stagger}
            initial="hidden"
            animate={right.inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-px"
            style={{ border: '1px solid var(--border)' }}
          >
            {stats.map(({ value, label }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="px-8 py-7 flex items-center justify-between"
                style={{ background: 'var(--bg-3)', borderBottom: '1px solid var(--border)' }}
                whileHover={{ background: 'var(--bg-4)' }}
                transition={{ duration: 0.15 }}
              >
                <p className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--text-faint)' }}>{label}</p>
                <p className="text-3xl font-black tracking-tight" style={{ color: 'var(--lime)' }}>{value}</p>
              </motion.div>
            ))}
            <motion.div variants={fadeUp} className="px-8 py-7" style={{ background: 'var(--bg-3)' }}>
              <p className="label mb-3">Education</p>
              <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text)' }}>
                B.E. Computer Science Engineering
              </p>
              <p className="text-xs font-mono" style={{ color: 'var(--text-faint)' }}>
                Sri Eshwar College of Engineering · 2024–2028
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
