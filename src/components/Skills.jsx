import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaReact, FaNodeJs, FaGitAlt, FaHtml5, FaCss3Alt, FaJava, FaPython, FaGithub } from 'react-icons/fa'
import {
  SiMongodb, SiExpress, SiDjango, SiPostman, SiMysql,
  SiCplusplus, SiC, SiSpringboot, SiPostgresql,
  SiGooglecolab, SiJavascript, SiTailwindcss, SiFlask,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { useReveal, fadeUp, stagger } from '../hooks/useMotion'

const categories = [
  {
    label: '01', title: 'Programming Languages',
    skills: [
      { name: 'Java', icon: <FaJava /> }, { name: 'Python', icon: <FaPython /> },
      { name: 'C', icon: <SiC /> }, { name: 'C++', icon: <SiCplusplus /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
    ],
  },
  {
    label: '02', title: 'Frontend Development',
    skills: [
      { name: 'React.js', icon: <FaReact /> }, { name: 'HTML', icon: <FaHtml5 /> },
      { name: 'CSS', icon: <FaCss3Alt /> }, { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
    ],
  },
  {
    label: '03', title: 'Backend Development',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs /> }, { name: 'Express.js', icon: <SiExpress /> },
      { name: 'Django', icon: <SiDjango /> }, { name: 'Flask', icon: <SiFlask /> },
      { name: 'Spring Boot', icon: <SiSpringboot /> },
    ],
  },
  {
    label: '04', title: 'Databases',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb /> }, { name: 'MySQL', icon: <SiMysql /> },
      { name: 'PostgreSQL', icon: <SiPostgresql /> },
    ],
  },
  {
    label: '05', title: 'Developer Tools',
    skills: [
      { name: 'Git', icon: <FaGitAlt /> }, { name: 'GitHub', icon: <FaGithub /> },
      { name: 'VS Code', icon: <VscVscode /> }, { name: 'Postman', icon: <SiPostman /> },
      { name: 'Google Colab', icon: <SiGooglecolab /> },
    ],
  },
  {
    label: '06', title: 'Core Concepts',
    skills: [
      { name: 'Data Structures & Algorithms' }, { name: 'Object-Oriented Programming' },
      { name: 'Database Management Systems' }, { name: 'REST API Design' },
      { name: 'JWT Authentication' }, { name: 'Design & Analysis of Algorithms' },
    ],
  },
]

function SkillCard({ label, title, skills, index }) {
  const [hovered, setHovered] = useState(null)
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="p-8 flex flex-col gap-6 transition-colors duration-200"
      style={{
        background: 'var(--bg-3)',
        borderRight: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
      whileHover={{ background: 'var(--bg-4)', borderColor: 'var(--cyan-border)' }}
      transition={{ duration: 0.15 }}
    >
      <div className="flex items-start justify-between">
        <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{title}</p>
        <span className="font-mono text-xs" style={{ color: 'var(--cyan)', opacity: 0.6 }}>{label}</span>
      </div>
      <div className="h-px w-full" style={{ background: 'var(--border)' }} />
      <div className="flex flex-col gap-2.5">
        {skills.map(({ name, icon }) => (
          <div
            key={name}
            className="flex items-center gap-3 cursor-default"
            onMouseEnter={() => setHovered(name)}
            onMouseLeave={() => setHovered(null)}
          >
            {icon ? (
              <span
                className="text-base w-5 flex-shrink-0 transition-colors duration-150"
                style={{ color: hovered === name ? 'var(--cyan)' : 'var(--text-faint)' }}
              >
                {icon}
              </span>
            ) : (
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-150"
                style={{ background: hovered === name ? 'var(--cyan)' : 'var(--text-faint)' }}
              />
            )}
            <span
              className="text-sm transition-colors duration-150"
              style={{ color: hovered === name ? 'var(--text)' : 'var(--text-muted)' }}
            >
              {name}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const { ref, inView } = useReveal()
  const header = useReveal()

  return (
    <section id="skills" className="section-pad" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto">

        <motion.div
          ref={header.ref}
          variants={stagger}
          initial="hidden"
          animate={header.inView ? 'visible' : 'hidden'}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <motion.p variants={fadeUp} className="label mb-4">02 / Technical Expertise</motion.p>
            <motion.h2 variants={fadeUp} className="section-title">
              Technologies I <span style={{ color: 'var(--cyan)' }}>work with.</span>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="text-sm max-w-xs" style={{ color: 'var(--text-faint)' }}>
            Tools, languages and technologies I use to build practical digital experiences.
          </motion.p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          style={{ border: '1px solid var(--border)' }}
        >
          {categories.map((cat, i) => (
            <SkillCard key={cat.title} {...cat} index={i} />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
