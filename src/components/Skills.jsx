import { useState } from 'react'
import { FaReact, FaNodeJs, FaGitAlt, FaHtml5, FaCss3Alt, FaJava, FaPython, FaGithub } from 'react-icons/fa'
import {
  SiMongodb, SiExpress, SiDjango, SiPostman, SiMysql,
  SiCplusplus, SiC, SiSpringboot, SiPostgresql,
  SiGooglecolab, SiJavascript, SiTailwindcss, SiFlask,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const categories = [
  {
    label: '01',
    title: 'Programming Languages',
    skills: [
      { name: 'Java',       icon: <FaJava /> },
      { name: 'Python',     icon: <FaPython /> },
      { name: 'C',          icon: <SiC /> },
      { name: 'C++',        icon: <SiCplusplus /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
    ],
  },
  {
    label: '02',
    title: 'Frontend',
    skills: [
      { name: 'React.js',     icon: <FaReact /> },
      { name: 'HTML',         icon: <FaHtml5 /> },
      { name: 'CSS',          icon: <FaCss3Alt /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
    ],
  },
  {
    label: '03',
    title: 'Backend',
    skills: [
      { name: 'Node.js',    icon: <FaNodeJs /> },
      { name: 'Express.js', icon: <SiExpress /> },
      { name: 'Django',     icon: <SiDjango /> },
      { name: 'Flask',      icon: <SiFlask /> },
      { name: 'Spring Boot',icon: <SiSpringboot /> },
    ],
  },
  {
    label: '04',
    title: 'Database',
    skills: [
      { name: 'MongoDB',    icon: <SiMongodb /> },
      { name: 'MySQL',      icon: <SiMysql /> },
      { name: 'PostgreSQL', icon: <SiPostgresql /> },
    ],
  },
  {
    label: '05',
    title: 'Tools',
    skills: [
      { name: 'Git',          icon: <FaGitAlt /> },
      { name: 'GitHub',       icon: <FaGithub /> },
      { name: 'VS Code',      icon: <VscVscode /> },
      { name: 'Postman',      icon: <SiPostman /> },
      { name: 'Google Colab', icon: <SiGooglecolab /> },
    ],
  },
  {
    label: '06',
    title: 'Core Concepts',
    skills: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Database Management Systems' },
      { name: 'REST API Design' },
      { name: 'JWT Authentication' },
      { name: 'Design & Analysis of Algorithms' },
    ],
  },
]

function SkillCard({ label, title, skills }) {
  const [hovered, setHovered] = useState(null)

  return (
    <div
      className="p-8 flex flex-col gap-6 group transition-colors duration-200"
      style={{
        background: 'var(--bg-3)',
        borderRight: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-4)'}
      onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-3)'}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{title}</p>
        <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>{label}</span>
      </div>

      {/* Divider */}
      <div className="h-px w-full" style={{ background: 'var(--border)' }} />

      {/* Skills list */}
      <div className="flex flex-col gap-2.5">
        {skills.map(({ name, icon }) => (
          <div
            key={name}
            className="flex items-center gap-3 cursor-default transition-all duration-150"
            onMouseEnter={() => setHovered(name)}
            onMouseLeave={() => setHovered(null)}
          >
            {icon && (
              <span
                className="text-base w-5 flex-shrink-0 transition-colors duration-150"
                style={{ color: hovered === name ? 'var(--lime)' : 'var(--text-faint)' }}
              >
                {icon}
              </span>
            )}
            {!icon && (
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-150"
                style={{ background: hovered === name ? 'var(--lime)' : 'var(--text-faint)' }}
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
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="label mb-4">Tech Stack</p>
            <h2 className="section-title">
              Skills &amp; <br />
              <span style={{ color: 'var(--lime)' }}>Technologies</span>
            </h2>
          </div>
          <p className="text-sm max-w-xs" style={{ color: 'var(--text-faint)' }}>
            Tools and technologies I use to build production-grade software.
          </p>
        </div>

        {/* Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          style={{ border: '1px solid var(--border)' }}
        >
          {categories.map((cat) => (
            <SkillCard key={cat.title} {...cat} />
          ))}
        </div>

      </div>
    </section>
  )
}
