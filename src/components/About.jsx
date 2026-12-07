import { motion } from 'framer-motion'
import { useReveal, fadeUp, fadeIn, stagger, slideRight } from '../hooks/useMotion'
import { FaMapMarkerAlt, FaGraduationCap, FaLightbulb } from 'react-icons/fa'

const stats = [
  { value: '280+',  label: 'LeetCode Problems' },
  { value: '1380+', label: 'Skillrack Problems' },
  { value: '6+',    label: 'Projects Built' },
  { value: '3+',    label: 'Hackathons' },
]

const interests = ['Full Stack Development', 'AI & GenAI', 'Problem Solving']

const infoCards = [
  { icon: FaGraduationCap, title: 'CSE Student', sub: 'Sri Eshwar College of Engineering' },
  { icon: FaMapMarkerAlt,  title: 'Coimbatore, TN', sub: 'Tamil Nadu, India' },
  { icon: FaLightbulb,     title: 'Build & Innovate', sub: 'Full Stack · AI · Cloud' },
]

export default function About() {
  const left  = useReveal()
  const right = useReveal()

  return (
    <section id="about" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1fr_420px] gap-16 md:gap-20 items-start">

          {/* Left */}
          <motion.div
            ref={left.ref}
            variants={stagger}
            initial="hidden"
            animate={left.inView ? 'visible' : 'hidden'}
          >
            <motion.p variants={fadeIn} className="label mb-3">01 / About Me</motion.p>
            <motion.h2 variants={fadeUp} className="section-title mb-8">
              About <span style={{ color: 'var(--cyan)' }}>Me.</span>
            </motion.h2>

            <motion.div variants={stagger} className="flex flex-col gap-4 max-w-lg mb-8">
              {[
                "I'm a Computer Science Engineering student at Sri Eshwar College of Engineering. I love building full-stack applications, working with AI and cloud technologies, and solving real-world problems.",
                'I focus on building practical, scalable software — from REST APIs and database design to responsive frontends and machine learning integrations.',
                'Outside of projects, I actively practice DSA on LeetCode and Skillrack, and participate in hackathons to sharpen problem-solving under pressure.',
              ].map((text) => (
                <motion.p key={text} variants={fadeUp} className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {text}
                </motion.p>
              ))}
            </motion.div>

            {/* Key interests */}
            <motion.div variants={fadeIn} className="mb-10">
              <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--text-faint)' }}>Key Interests</p>
              <div className="flex flex-wrap gap-2">
                {interests.map(i => (
                  <span
                    key={i}
                    className="font-mono text-xs px-3 py-1.5"
                    style={{ border: '1px solid var(--cyan-border)', color: 'var(--cyan)', background: 'var(--cyan-dim)' }}
                  >
                    {i}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div variants={fadeUp} className="p-5" style={{ border: '1px solid var(--border)', background: 'var(--bg-3)' }}>
              <p className="label mb-2">Education</p>
              <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text)' }}>B.E. Computer Science Engineering</p>
              <p className="text-xs font-mono" style={{ color: 'var(--text-faint)' }}>Sri Eshwar College of Engineering · 2024–2028</p>
            </motion.div>
          </motion.div>

          {/* Right */}
          <motion.div
            ref={right.ref}
            variants={stagger}
            initial="hidden"
            animate={right.inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-4"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-px" style={{ border: '1px solid var(--border)' }}>
              {stats.map(({ value, label }) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  className="px-6 py-6 flex flex-col gap-1"
                  style={{ background: 'var(--bg-3)', borderBottom: '1px solid var(--border)' }}
                  whileHover={{ background: 'var(--bg-4)' }}
                  transition={{ duration: 0.15 }}
                >
                  <p className="text-2xl font-black tracking-tight" style={{ color: 'var(--cyan)' }}>{value}</p>
                  <p className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>{label}</p>
                </motion.div>
              ))}
            </div>

            {/* Info cards */}
            <div className="flex flex-col gap-3">
              {infoCards.map(({ icon: Icon, title, sub }) => (
                <motion.div
                  key={title}
                  variants={slideRight}
                  className="flex items-center gap-4 p-4"
                  style={{ border: '1px solid var(--border)', background: 'var(--bg-3)' }}
                  whileHover={{ borderColor: 'var(--cyan-border)', background: 'var(--bg-4)' }}
                  transition={{ duration: 0.15 }}
                >
                  <div
                    className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                    style={{ background: 'var(--cyan-dim)', border: '1px solid var(--cyan-border)' }}
                  >
                    <Icon className="text-sm" style={{ color: 'var(--cyan)' }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{title}</p>
                    <p className="text-xs font-mono" style={{ color: 'var(--text-faint)' }}>{sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
