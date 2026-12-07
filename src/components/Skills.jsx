import { FaReact, FaNodeJs, FaGitAlt, FaHtml5, FaCss3Alt, FaJava, FaPython } from 'react-icons/fa'
import { SiMongodb, SiExpress, SiDjango, SiPostman, SiMysql, SiCplusplus, SiC, SiSpringboot, SiPostgresql, SiIntellijidea, SiGooglecolab, SiJavascript } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const categories = [
  {
    title: 'Languages',
    skills: [
      { name: 'C',          icon: <SiC /> },
      { name: 'C++',        icon: <SiCplusplus /> },
      { name: 'Java',       icon: <FaJava /> },
      { name: 'Python',     icon: <FaPython /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'HTML',       icon: <FaHtml5 /> },
      { name: 'CSS',        icon: <FaCss3Alt /> },
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      { name: 'React.js',   icon: <FaReact /> },
      { name: 'Node.js',    icon: <FaNodeJs /> },
      { name: 'Express.js', icon: <SiExpress /> },
      { name: 'Django',     icon: <SiDjango /> },
      { name: 'SpringBoot', icon: <SiSpringboot /> },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MongoDB',    icon: <SiMongodb /> },
      { name: 'MySQL',      icon: <SiMysql /> },
      { name: 'PostgreSQL', icon: <SiPostgresql /> },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git & GitHub', icon: <FaGitAlt /> },
      { name: 'Postman',      icon: <SiPostman /> },
      { name: 'VS Code',      icon: <VscVscode /> },
      { name: 'IntelliJ',     icon: <SiIntellijidea /> },
      { name: 'Google Colab', icon: <SiGooglecolab /> },
    ],
  },
  {
    title: 'Concepts',
    skills: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Database Management Systems' },
      { name: 'Design & Analysis of Algorithms' },
      { name: 'REST API Design' },
      { name: 'JWT Authentication' },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="label mb-4">Tech Stack</p>
            <h2 className="section-title">Skills &<br /><span style={{ color: 'var(--lime)' }}>Technologies</span></h2>
          </div>
          <p className="text-sm max-w-xs" style={{ color: 'var(--text-faint)' }}>
            Tools and technologies I use to build production-grade software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ border: '1px solid var(--border)' }}>
          {categories.map(({ title, skills }) => (
            <div
              key={title}
              className="p-8"
              style={{ background: 'var(--bg-3)', borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
            >
              <p className="label mb-6">{title}</p>
              <div className="flex flex-col gap-3">
                {skills.map(({ name, icon }) => (
                  <div key={name} className="flex items-center gap-3">
                    {icon && (
                      <span className="text-base w-5 flex-shrink-0" style={{ color: 'var(--text-faint)' }}>
                        {icon}
                      </span>
                    )}
                    <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
