import { useState, useEffect } from 'react'
import { FaGithub, FaExternalLinkAlt, FaSearch } from 'react-icons/fa'
import { fetchProjects } from '../services/api'

const staticProjects = [
  {
    title: 'Smart City Navigator',
    description: 'A Django web application using MongoDB and Leaflet.js for real-time route mapping, accessibility features, and smart urban mobility using OpenRouteService API.',
    tech: ['Python', 'Django', 'MongoDB', 'Leaflet.js', 'Bootstrap', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80',
    github: 'https://github.com/dhurga-cse/Smart_City_Navigator',
    live: '#',
    color: 'from-violet-500/20 to-blue-500/20',
    year: '2025',
  },
  {
    title: 'SeeSpeak',
    description: 'AI-powered assistive tool using YOLO, OpenCV, Tesseract OCR, and Face Recognition to detect objects, read text, and convert to speech — aiding visually impaired users.',
    tech: ['Python', 'OpenCV', 'YOLO', 'Tesseract OCR', 'Face Recognition', 'TTS'],
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
    github: 'https://github.com/dhurga-cse/SeeSpeak',
    live: '#',
    color: 'from-cyan-500/20 to-emerald-500/20',
    year: '2025',
  },
  {
    title: 'WanderWise — Smart Travel Planner',
    description: 'A MERN stack web app that allows users to plan trips, optimize routes, track expenses, and get personalized hotel recommendations.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript', 'Bootstrap'],
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80',
    github: 'https://github.com/dhurga-cse/WanderWise',
    live: '#',
    color: 'from-pink-500/20 to-orange-500/20',
    year: '2026',
  },
  {
    title: 'CyberCrime Logger',
    description: 'A Java-based cybercrime logging and tracking system to record, manage, and analyze cybercrime incidents with case management, status tracking, and reporting features.',
    tech: ['Java', 'JDBC', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80',
    github: 'https://github.com/dhurga-cse/CyberCrimeLogger',
    live: '#',
    color: 'from-red-500/20 to-orange-500/20',
    year: '2025',
  },
  {
    title: 'KanbanBoard',
    description: 'A full-stack Kanban Board application built with Java Spring Boot featuring task management, drag-and-drop board columns, REST API backend, and PostgreSQL database integration.',
    tech: ['Java', 'SpringBoot', 'PostgreSQL', 'REST API', 'HTML', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&q=80',
    github: 'https://github.com/SECE-24-28/javadb-projectleap-practiceproject-dhurga-cse',
    live: '#',
    color: 'from-blue-500/20 to-indigo-500/20',
    year: '2025',
  },
  {
    title: 'RuralGuard AI',
    description: 'Edge AI-based wildlife detection system using YOLOv8 and OpenCV with multilingual alerts, real-time siren & voice notifications, FastAPI backend, and an analytics dashboard.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'FastAPI', 'Edge AI', 'Tamil/English NLP'],
    image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600&q=80',
    github: 'https://github.com/dhurga-cse/RuralGuardAI',
    live: '#',
    color: 'from-green-500/20 to-emerald-500/20',
    year: '2026',
  },
]

export default function Projects() {
  const [projects, setProjects] = useState(staticProjects)
  const [search, setSearch] = useState('')
  const [techFilter, setTechFilter] = useState('')

  const allTechs = [...new Set(staticProjects.flatMap((p) => p.tech))].sort()

  useEffect(() => {
    // Try to fetch from API, fall back to static data
    fetchProjects()
      .then((res) => { if (res.data?.length) setProjects(res.data) })
      .catch(() => {})
  }, [])

  const filtered = projects.filter((p) => {
    const matchSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    const matchTech =
      !techFilter || p.tech.some((t) => t.toLowerCase().includes(techFilter.toLowerCase()))
    return matchSearch && matchTech
  })

  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">Featured <span className="gradient-text">Projects</span></h2>
        <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mb-8" />

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500/50 transition"
              style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }}
            />
          </div>
          <select
            value={techFilter}
            onChange={(e) => setTechFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500/50 transition"
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }}
          >
            <option value="">All Technologies</option>
            {allTechs.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {filtered.length === 0 ? (
          <p className="text-slate-400 text-center py-12">No projects found for "{search || techFilter}"</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map(({ _id, title, description, tech, image, github, live, color, year }) => (
              <div
                key={_id || title}
                className="group bg-surface border border-white/5 rounded-2xl overflow-hidden card-hover flex flex-col"
              >
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${color} to-transparent opacity-70`} />
                  <span
                    className="absolute top-3 right-3 text-xs px-2.5 py-1 backdrop-blur-sm rounded-full border year-badge"
                    style={{ backgroundColor: 'var(--year-bg)', color: 'var(--year-text)', borderColor: 'var(--border-medium)' }}
                  >
                    {year}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <h3 className="text-base sm:text-lg font-bold mb-2" style={{ color: 'var(--text-heading)' }}>{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{description}</p>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5">
                    {tech.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTechFilter(t)}
                        className="text-xs px-2.5 py-1 rounded-full tag-pill transition-all hover:scale-105"
                        style={{ backgroundColor: 'var(--tag-bg)', border: '1px solid rgba(124,58,237,0.25)', color: 'var(--text-muted)' }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <a href={github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-violet-500 transition-colors font-medium">
                      <FaGithub /> GitHub
                    </a>
                    {live && live !== '#' && (
                      <a href={live} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-500 transition-colors font-medium">
                        <FaExternalLinkAlt /> Live Demo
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
