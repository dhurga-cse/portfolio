import { useState, useEffect } from 'react'
import { FaGithub, FaExternalLinkAlt, FaSearch } from 'react-icons/fa'
import { fetchProjects } from '../services/api'

const staticProjects = [
  {
    title: 'Smart City Navigator',
    description: 'Django web application using MongoDB and Leaflet.js for real-time route mapping, accessibility features, and smart urban mobility using OpenRouteService API.',
    tech: ['Python', 'Django', 'MongoDB', 'Leaflet.js', 'Bootstrap', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80',
    github: 'https://github.com/dhurga-cse/Smart_City_Navigator',
    live: '#',
    year: '2025',
  },
  {
    title: 'SeeSpeak',
    description: 'AI-powered assistive tool using YOLO, OpenCV, Tesseract OCR, and Face Recognition to detect objects, read text, and convert to speech for visually impaired users.',
    tech: ['Python', 'OpenCV', 'YOLO', 'Tesseract OCR', 'Face Recognition', 'TTS'],
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
    github: 'https://github.com/dhurga-cse/SeeSpeak',
    live: '#',
    year: '2025',
  },
  {
    title: 'WanderWise',
    description: 'MERN stack travel planner — trip planning, route optimization, expense tracking, and personalized hotel recommendations.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript', 'Bootstrap'],
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80',
    github: 'https://github.com/dhurga-cse/WanderWise',
    live: '#',
    year: '2026',
  },
  {
    title: 'CyberCrime Logger',
    description: 'Java-based cybercrime logging and tracking system with case management, status tracking, and reporting features.',
    tech: ['Java', 'JDBC', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80',
    github: 'https://github.com/dhurga-cse/CyberCrimeLogger',
    live: '#',
    year: '2025',
  },
  {
    title: 'KanbanBoard',
    description: 'Full-stack Kanban Board with Java Spring Boot, drag-and-drop columns (To Do, In Progress, Done), REST API backend, and PostgreSQL integration.',
    tech: ['Java', 'SpringBoot', 'PostgreSQL', 'REST API', 'HTML', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&q=80',
    github: 'https://github.com/SECE-24-28/javadb-projectleap-practiceproject-dhurga-cse',
    live: '#',
    year: '2025',
  },
  {
    title: 'RuralGuard AI',
    description: 'Edge AI wildlife detection using YOLOv8 and OpenCV with multilingual alerts (Tamil/English), real-time siren notifications, FastAPI backend, and analytics dashboard.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'FastAPI', 'Edge AI', 'Tamil/English NLP'],
    image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600&q=80',
    github: 'https://github.com/dhurga-cse/RuralGuardAI',
    live: '#',
    year: '2026',
  },
]

export default function Projects() {
  const [projects, setProjects]     = useState(staticProjects)
  const [search, setSearch]         = useState('')
  const [techFilter, setTechFilter] = useState('')

  const allTechs = [...new Set(staticProjects.flatMap((p) => p.tech))].sort()

  useEffect(() => {
    fetchProjects()
      .then((res) => { if (res.data?.length) setProjects(res.data) })
      .catch(() => {})
  }, [])

  const filtered = projects.filter((p) => {
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
    const matchTech   = !techFilter || p.tech.some((t) => t.toLowerCase().includes(techFilter.toLowerCase()))
    return matchSearch && matchTech
  })

  return (
    <section id="projects" className="section-pad" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <p className="label mb-4">Work</p>
            <h2 className="section-title">Selected<br /><span style={{ color: 'var(--lime)' }}>Projects</span></h2>
          </div>

          {/* Search + filter */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto md:max-w-sm">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: 'var(--text-faint)' }} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full pl-8 pr-4 py-2.5 text-sm outline-none font-mono"
                style={{ background: 'var(--bg-3)', border: '1px solid var(--border-md)', color: 'var(--text)' }}
              />
            </div>
            <select
              value={techFilter}
              onChange={(e) => setTechFilter(e.target.value)}
              className="px-4 py-2.5 text-sm outline-none font-mono"
              style={{ background: 'var(--bg-3)', border: '1px solid var(--border-md)', color: 'var(--text-muted)' }}
            >
              <option value="">All Tech</option>
              {allTechs.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm py-16 text-center" style={{ color: 'var(--text-faint)' }}>No projects match "{search || techFilter}"</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ border: '1px solid var(--border)' }}>
            {filtered.map(({ _id, title, description, tech, image, github, live, year }) => (
              <div
                key={_id || title}
                className="group flex flex-col"
                style={{ background: 'var(--bg-3)', borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ filter: 'brightness(0.7)' }}
                  />
                  <span
                    className="absolute top-4 left-4 font-mono text-xs px-2 py-1"
                    style={{ background: 'rgba(0,0,0,0.7)', color: 'var(--lime)', border: '1px solid var(--lime-border)' }}
                  >
                    {year}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-base font-bold mb-2" style={{ color: 'var(--text)' }}>{title}</h3>
                  <p className="text-sm leading-relaxed flex-1 mb-5" style={{ color: 'var(--text-muted)' }}>{description}</p>

                  {/* Tech — minimal */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {tech.slice(0, 4).map((t) => (
                      <button
                        key={t}
                        onClick={() => setTechFilter(t)}
                        className="font-mono text-xs px-2 py-0.5 transition-colors"
                        style={{ border: '1px solid var(--border)', color: 'var(--text-faint)' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--lime)'; e.currentTarget.style.color = 'var(--lime)' }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-faint)' }}
                      >
                        {t}
                      </button>
                    ))}
                    {tech.length > 4 && (
                      <span className="font-mono text-xs px-2 py-0.5" style={{ color: 'var(--text-faint)' }}>+{tech.length - 4}</span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                    <a href={github} target="_blank" rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono transition-colors"
                      style={{ color: 'var(--text-faint)' }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
                    >
                      <FaGithub /> GitHub
                    </a>
                    {live && live !== '#' && (
                      <a href={live} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-mono transition-colors"
                        style={{ color: 'var(--text-faint)' }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
                      >
                        <FaExternalLinkAlt /> Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
