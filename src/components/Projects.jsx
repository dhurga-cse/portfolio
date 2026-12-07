import { useState, useEffect } from 'react'
import { FaGithub, FaTimes, FaArrowRight, FaChevronDown, FaChevronUp } from 'react-icons/fa'
import { fetchProjects } from '../services/api'

/* ─── Project data ─────────────────────────────────────────── */
const featured = [
  {
    id: 'smart-city',
    index: '01',
    title: 'Smart City Navigator',
    tagline: 'Urban mobility & accessibility platform',
    description: 'A smart urban navigation application that provides route mapping, accessibility features and location-based information using OpenRouteService and mapping technologies.',
    tech: ['Python', 'Django', 'MongoDB', 'Leaflet.js', 'Bootstrap', 'JavaScript'],
    github: 'https://github.com/dhurga-cse/Smart_City_Navigator',
    year: '2025',
    problem: 'Urban navigation tools often lack accessibility features and real-time route optimization for diverse user needs.',
    solution: 'Built a Django web application integrating Leaflet.js maps with OpenRouteService API to provide intelligent, accessible route planning.',
    features: ['Real-time route mapping with Leaflet.js', 'Accessibility-aware navigation options', 'Location-based information overlay', 'OpenRouteService API integration', 'Responsive Bootstrap UI'],
    accent: '#B6F542',
  },
  {
    id: 'seespeak',
    index: '02',
    title: 'SeeSpeak',
    tagline: 'AI assistive tool for visually impaired users',
    description: 'An AI-powered assistive application that detects objects, recognizes text and converts information into voice output to support visually impaired users.',
    tech: ['Python', 'OpenCV', 'YOLO', 'Tesseract OCR', 'Face Recognition', 'Text-to-Speech'],
    github: 'https://github.com/dhurga-cse/SeeSpeak',
    year: '2025',
    problem: 'Visually impaired individuals face significant barriers in independently interpreting their physical environment.',
    solution: 'Combined YOLO object detection, Tesseract OCR for text recognition, and TTS output into a unified assistive pipeline.',
    features: ['Real-time object detection with YOLO', 'Text recognition via Tesseract OCR', 'Face recognition capability', 'Text-to-speech voice output', 'Designed for accessibility'],
    accent: '#B6F542',
  },
  {
    id: 'wanderwise',
    index: '03',
    title: 'WanderWise',
    tagline: 'Full-stack smart travel planner',
    description: 'A full-stack travel planning application that helps users organize trips, plan routes, manage expenses and explore travel recommendations.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript'],
    github: 'https://github.com/dhurga-cse/WanderWise',
    year: '2026',
    problem: 'Travel planning is fragmented across multiple tools — itineraries, budgets, and recommendations are rarely unified.',
    solution: 'Built a complete MERN stack application with a unified dashboard for trip planning, expense tracking, and recommendations.',
    features: ['Trip itinerary management', 'Route planning and optimization', 'Expense tracking dashboard', 'Travel recommendations', 'Full MERN stack architecture'],
    accent: '#B6F542',
  },
  {
    id: 'ruralguard',
    index: '04',
    title: 'RuralGuard AI',
    tagline: 'Edge AI wildlife detection system',
    description: 'An edge AI-based wildlife detection system featuring multilingual alerts, real-time notifications and an analytics dashboard.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'FastAPI', 'Edge AI'],
    github: 'https://github.com/dhurga-cse/RuralGuardAI',
    year: '2026',
    problem: 'Rural farming communities face crop and property damage from wildlife with no affordable real-time detection system.',
    solution: 'Deployed YOLOv8 on edge hardware with FastAPI backend, multilingual alert system (Tamil/English), and analytics dashboard.',
    features: ['YOLOv8 real-time wildlife detection', 'Edge AI deployment (low latency)', 'Multilingual alerts — Tamil & English', 'Real-time siren & voice notifications', 'Analytics dashboard for incident tracking'],
    accent: '#B6F542',
  },
]

const secondary = [
  {
    id: 'cybercrime',
    title: 'CyberCrime Logger',
    description: 'Java-based cybercrime logging and tracking system with case management, status tracking, and reporting features.',
    tech: ['Java', 'JDBC', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/dhurga-cse/CyberCrimeLogger',
    year: '2025',
  },
  {
    id: 'kanban',
    title: 'KanbanBoard',
    description: 'Full-stack Kanban Board with Java Spring Boot, drag-and-drop task columns (To Do, In Progress, Done), REST API backend, and PostgreSQL integration.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/SECE-24-28/javadb-projectleap-practiceproject-dhurga-cse',
    year: '2025',
  },
]

/* ─── Project preview — abstract code visual ──────────────── */
function ProjectVisual({ index, title }) {
  const lines = [
    `// ${title}`,
    `const project = {`,
    `  status: "production",`,
    `  stack: "full-stack",`,
    `  index: "${index}",`,
    `}`,
    ``,
    `export default project`,
  ]
  return (
    <div
      className="w-full h-full flex flex-col justify-center p-8 font-mono text-xs leading-6 select-none"
      style={{ background: 'var(--bg-4)' }}
    >
      {lines.map((line, i) => (
        <div key={i} className="flex gap-4">
          <span style={{ color: 'var(--text-faint)', minWidth: '1.5rem', textAlign: 'right' }}>{i + 1}</span>
          <span style={{
            color: line.startsWith('//') ? 'var(--text-faint)'
              : line.includes('project') || line.includes('export') ? 'var(--lime)'
              : line.includes('"') ? '#a8d8a8'
              : 'var(--text-muted)',
          }}>
            {line}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ─── Detail modal ────────────────────────────────────────── */
function ProjectModal({ project, onClose }) {
  if (!project) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: 'rgba(0,0,0,0.92)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl my-8"
        style={{ background: 'var(--bg-3)', border: '1px solid var(--border)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-8 pb-6" style={{ borderBottom: '1px solid var(--border)' }}>
          <div>
            <p className="font-mono text-xs mb-2" style={{ color: 'var(--lime)' }}>{project.index} · {project.year}</p>
            <h3 className="text-2xl font-black" style={{ color: 'var(--text)' }}>{project.title}</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{project.tagline}</p>
          </div>
          <button
            onClick={onClose}
            className="text-xl ml-4 flex-shrink-0 transition-colors"
            style={{ color: 'var(--text-faint)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
          >
            <FaTimes />
          </button>
        </div>

        <div className="p-8 flex flex-col gap-8">
          {/* Problem */}
          <div>
            <p className="label mb-3">Problem</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{project.problem}</p>
          </div>

          {/* Solution */}
          <div>
            <p className="label mb-3">Solution</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{project.solution}</p>
          </div>

          {/* Features */}
          <div>
            <p className="label mb-4">Key Features</p>
            <div className="flex flex-col gap-2.5">
              {project.features.map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--lime)' }} />
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{f}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech */}
          <div>
            <p className="label mb-4">Technologies</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1.5"
                  style={{ border: '1px solid var(--lime-border)', color: 'var(--lime)' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* GitHub */}
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-semibold self-start transition-colors"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            <FaGithub /> View on GitHub <FaArrowRight className="text-xs" />
          </a>
        </div>
      </div>
    </div>
  )
}

/* ─── Main component ──────────────────────────────────────── */
export default function Projects() {
  const [apiProjects, setApiProjects] = useState([])
  const [selected, setSelected]       = useState(null)
  const [showAll, setShowAll]         = useState(false)
  const [search, setSearch]           = useState('')
  const [techFilter, setTechFilter]   = useState('')

  useEffect(() => {
    fetchProjects()
      .then((res) => { if (res.data?.length) setApiProjects(res.data) })
      .catch(() => {})
  }, [])

  // Merge API projects (admin-added) with secondary list
  const extraProjects = apiProjects.length
    ? apiProjects.filter(p => !featured.find(f => f.title === p.title))
    : secondary

  const allTechs = [...new Set([...featured, ...secondary].flatMap(p => p.tech))].sort()

  const filteredFeatured = featured.filter(p => {
    const ms = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
    const mt = !techFilter || p.tech.some(t => t.toLowerCase().includes(techFilter.toLowerCase()))
    return ms && mt
  })

  const filteredExtra = extraProjects.filter(p => {
    const ms = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
    const mt = !techFilter || p.tech.some(t => t.toLowerCase().includes(techFilter.toLowerCase()))
    return ms && mt
  })

  return (
    <section id="projects" className="section-pad" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <p className="label mb-4">Work</p>
            <h2 className="section-title">
              Featured<br />
              <span style={{ color: 'var(--lime)' }}>Projects</span>
            </h2>
          </div>

          {/* Search + filter */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="px-4 py-2.5 text-sm outline-none font-mono w-full sm:w-48"
              style={{ background: 'var(--bg-3)', border: '1px solid var(--border-md)', color: 'var(--text)' }}
              onFocus={e => e.target.style.borderColor = 'var(--lime)'}
              onBlur={e => e.target.style.borderColor = 'var(--border-md)'}
            />
            <select
              value={techFilter}
              onChange={e => setTechFilter(e.target.value)}
              className="px-4 py-2.5 text-sm outline-none font-mono"
              style={{ background: 'var(--bg-3)', border: '1px solid var(--border-md)', color: 'var(--text-muted)' }}
            >
              <option value="">All Tech</option>
              {allTechs.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        {/* ── Featured 4 — large editorial layout ── */}
        {filteredFeatured.length === 0 && (
          <p className="text-sm py-12 text-center" style={{ color: 'var(--text-faint)' }}>
            No projects match "{search || techFilter}"
          </p>
        )}

        <div className="flex flex-col gap-px" style={{ border: filteredFeatured.length ? '1px solid var(--border)' : 'none' }}>
          {filteredFeatured.map((project, i) => {
            const isEven = i % 2 === 0
            return (
              <div
                key={project.id}
                className="grid md:grid-cols-2 gap-0 group cursor-pointer"
                style={{ borderBottom: '1px solid var(--border)' }}
                onClick={() => setSelected(project)}
              >
                {/* Visual — alternates left/right */}
                <div
                  className={`relative h-64 md:h-80 overflow-hidden ${isEven ? 'md:order-1' : 'md:order-2'}`}
                  style={{ background: 'var(--bg-4)' }}
                >
                  <ProjectVisual index={project.index} title={project.title} />
                  {/* Lime overlay on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ background: 'rgba(182,245,66,0.03)' }}
                  />
                  {/* Index watermark */}
                  <span
                    className="absolute bottom-4 right-4 font-black text-6xl leading-none select-none pointer-events-none"
                    style={{ color: 'rgba(182,245,66,0.06)', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {project.index}
                  </span>
                </div>

                {/* Content */}
                <div
                  className={`p-8 md:p-12 flex flex-col justify-between ${isEven ? 'md:order-2' : 'md:order-1'}`}
                  style={{
                    background: 'var(--bg-3)',
                    borderLeft: isEven ? '1px solid var(--border)' : 'none',
                    borderRight: isEven ? 'none' : '1px solid var(--border)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs" style={{ color: 'var(--lime)' }}>{project.index}</span>
                      <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>{project.year}</span>
                    </div>

                    <h3
                      className="text-2xl md:text-3xl font-black mb-2 transition-colors duration-200"
                      style={{ color: 'var(--text)', lineHeight: 1.1 }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm mb-6 font-mono" style={{ color: 'var(--lime)' }}>{project.tagline}</p>
                    <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
                      {project.description}
                    </p>

                    {/* Tech */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map(t => (
                        <span
                          key={t}
                          className="font-mono text-xs px-2.5 py-1"
                          style={{ border: '1px solid var(--border)', color: 'var(--text-faint)' }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-6 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
                    <button
                      className="flex items-center gap-2 text-xs font-mono transition-colors"
                      style={{ color: 'var(--lime)' }}
                    >
                      View Details <FaArrowRight className="text-xs" />
                    </button>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs font-mono transition-colors"
                      style={{ color: 'var(--text-faint)' }}
                      onClick={e => e.stopPropagation()}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
                    >
                      <FaGithub /> GitHub
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── Secondary projects ── */}
        {filteredExtra.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <p className="label">More Projects</p>
              <button
                onClick={() => setShowAll(!showAll)}
                className="flex items-center gap-2 font-mono text-xs transition-colors"
                style={{ color: 'var(--text-faint)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
              >
                {showAll ? <><FaChevronUp /> Collapse</> : <><FaChevronDown /> Show All</>}
              </button>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-px"
              style={{ border: '1px solid var(--border)' }}
            >
              {(showAll ? filteredExtra : filteredExtra.slice(0, 2)).map((p) => (
                <div
                  key={p._id || p.id || p.title}
                  className="p-8 flex flex-col gap-5 group transition-colors duration-200"
                  style={{
                    background: 'var(--bg-3)',
                    borderRight: '1px solid var(--border)',
                    borderBottom: '1px solid var(--border)',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-4)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-3)'}
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>{p.title}</h3>
                    <span className="font-mono text-xs flex-shrink-0 ml-4" style={{ color: 'var(--text-faint)' }}>{p.year}</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{p.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(p.tech || []).slice(0, 4).map(t => (
                      <span key={t} className="font-mono text-xs px-2 py-0.5" style={{ border: '1px solid var(--border)', color: 'var(--text-faint)' }}>{t}</span>
                    ))}
                    {(p.tech || []).length > 4 && (
                      <span className="font-mono text-xs px-2 py-0.5" style={{ color: 'var(--text-faint)' }}>+{p.tech.length - 4}</span>
                    )}
                  </div>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-xs font-mono transition-colors self-start mt-auto pt-4"
                    style={{ color: 'var(--text-faint)', borderTop: '1px solid var(--border)', width: '100%' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Detail modal */}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
