import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaTimes, FaArrowRight, FaChevronDown, FaChevronUp } from 'react-icons/fa'
import { fetchProjects } from '../services/api'
import { useReveal, fadeUp, fadeIn, stagger } from '../hooks/useMotion'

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
    architecture: 'Django backend serves REST endpoints consumed by a Leaflet.js frontend. MongoDB stores location data and user preferences. OpenRouteService API handles route computation.',
    contribution: 'Sole developer — designed the full system architecture, integrated the mapping APIs, built the Django backend, and implemented the responsive frontend.',
    features: ['Real-time route mapping with Leaflet.js', 'Accessibility-aware navigation options', 'Location-based information overlay', 'OpenRouteService API integration', 'Responsive Bootstrap UI'],
    previewAlt: 'Smart City Navigator - interactive city map with road networks, blue route lines, location markers, and navigation interface',
    previewClass: 'sm-city',
    bg: '#080E0E',
    accentColor: '#22D3EE',
    uiType: 'map',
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
    architecture: 'Python application using OpenCV for camera input, YOLOv8 for object detection, Tesseract for OCR, and a face recognition module. All outputs are converted to speech via a TTS engine.',
    contribution: 'Sole developer — integrated four independent AI/ML libraries into a single real-time pipeline and designed the accessibility-first interaction model.',
    features: ['Real-time object detection with YOLO', 'Text recognition via Tesseract OCR', 'Face recognition capability', 'Text-to-speech voice output', 'Designed for accessibility'],
    previewAlt: 'SeeSpeak - AI computer vision interface with object detection bounding boxes, text recognition preview, and camera-based detection visual',
    previewClass: 'see-speak',
    bg: '#080C14',
    accentColor: '#22D3EE',
    uiType: 'vision',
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
    architecture: 'React frontend communicates with an Express.js REST API backed by MongoDB Atlas. Component-based UI with React Router for navigation between dashboard views.',
    contribution: 'Sole developer — built the full MERN stack from scratch including database schema design, REST API, and the React dashboard UI.',
    features: ['Trip itinerary management', 'Route planning and optimization', 'Expense tracking dashboard', 'Travel recommendations', 'Full MERN stack architecture'],
    bg: '#0A0C14',
    accentColor: '#22D3EE',
    uiType: 'dashboard',
    previewAlt: 'WanderWise - travel planning interface with destination cards, landscape photography, itinerary previews, and map views',
    previewClass: 'wan-der',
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
    architecture: 'YOLOv8 model runs on edge hardware for low-latency inference. FastAPI serves the detection results to a web dashboard. Alert system triggers audio notifications in Tamil and English.',
    contribution: 'Sole developer — trained and deployed the detection model, built the FastAPI backend, implemented the multilingual alert system, and designed the analytics dashboard.',
    features: ['YOLOv8 real-time wildlife detection', 'Edge AI deployment (low latency)', 'Multilingual alerts — Tamil & English', 'Real-time siren & voice notifications', 'Analytics dashboard for incident tracking'],
    previewAlt: 'RuralGuard AI - edge AI wildlife detection dashboard with incident status cards, data visualization, and detection indicators',
    previewClass: 'rural-g',
    bg: '#0C0C10',
    accentColor: '#22D3EE',
    uiType: 'detection',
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

/* ── Branded project preview visuals ── */
function SmartCityMap({ accent }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0a1620" stop-opacity="1" />
          <stop offset="1" stop-color="#080e14" stop-opacity="1" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill="url(#sky)" />
      {[0, 1, 2, 3, 4].map(r => (
        <g key={r} style={{ fill: 'rgba(255,255,255,0.03)' }}>
          {[0, 1, 2, 3, 4, 5].map(c => (
            <rect key={c} x={c * 70} y={r * 60} width={68} height={56} rx={2} />
          ))}
        </g>
      ))}
      <path d="M0 160 Q120 140 240 160 Q360 180 480 160" stroke="var(--cyan)" strokeWidth="8" fill="none" />
      <path d="M0 160 Q120 140 240 160 Q360 180 480 160" stroke="var(--cyan)" strokeWidth="1.5" fill="none" strokeOpacity="0.6" />
      <path d="M200 0 Q220 80 240 160 Q260 240 280 320" stroke="var(--cyan)" strokeWidth="5" fill="none" strokeOpacity="0.8" />
      <path d="M80 0 L100 320" stroke="var(--cyan)" strokeWidth="3" fill="none" strokeOpacity="0.5" />
      <path d="M380 0 L360 320" stroke="var(--cyan)" strokeWidth="3" fill="none" strokeOpacity="0.5" />
      <path
        d="M60 260 Q140 200 240 160 Q320 130 420 80"
        stroke={accent}
        strokeWidth="3"
        fill="none"
        strokeDasharray="8 4"
        opacity="0.9"
        style={{ strokeDasharray: '8 4', animation: 'routeDash 2s ease-in-out infinite alternate' }}
      />
      <circle cx="60" cy="260" r="8" fill={accent} opacity="0.9" />
      <circle cx="60" cy="260" r="14" fill={accent} opacity="0.15" />
      <circle cx="140" cy="220" r="6" fill={accent} opacity="0.7" />
      <circle cx="240" cy="160" r="5" fill="rgba(255,255,255,0.5)" />
      <circle cx="340" cy="100" r="5" fill="rgba(255,255,255,0.5)" />
      <circle cx="420" cy="80" r="8" fill={accent} opacity="0.9" />
      <circle cx="420" cy="80" r="14" fill={accent} opacity="0.15" />
      <circle cx="240" cy="160" r="5" fill="rgba(255,255,255,0.5)" />
      <circle cx="240" cy="160" r="10" fill="rgba(255,255,255,0.08)" />
      <rect x="16" y="16" width="140" height="56" rx="2" fill="rgba(8,9,12,0.85)" stroke="rgba(34,211,238,0.25)" strokeWidth="1" />
      <text x="28" y="36" fill={accent} fontSize="8" fontFamily="monospace" opacity="0.8">SMART CITY NAVIGATOR</text>
      <text x="28" y="52" fill="rgba(255,255,255,0.4)" fontSize="7" fontFamily="monospace">Leaflet.js · OpenRouteService</text>
      <text x="28" y="64" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">Django · MongoDB</text>
      <circle cx="448" cy="272" r="20" fill="rgba(10,10,10,0.7)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      <text x="448" y="267" fill={accent} fontSize="9" fontFamily="monospace" textAnchor="middle">N</text>
      <line x1="448" y1="256" x2="448" y2="262" stroke={accent} strokeWidth="1.5" />
      <line x1="448" y1="278" x2="448" y2="284" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
    </svg>
  )
}

function VisionScene({ accent }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
      {/* Camera frame */}
      <rect x="40" y="30" width="400" height="260" rx="2" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      {/* Corner brackets */}
      {[[40,30],[440,30],[40,290],[440,290]].map(([x,y],i) => {
        const dx = i%2===0?1:-1, dy = i<2?1:-1
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={x+dx*20} y2={y} stroke={accent} strokeWidth="2" opacity="0.8" />
            <line x1={x} y1={y} x2={x} y2={y+dy*20} stroke={accent} strokeWidth="2" opacity="0.8" />
          </g>
        )
      })}
      {/* Detection boxes */}
      <rect x="120" y="80" width="100" height="120" rx="1" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="4 2" opacity="0.7" />
      <rect x="260" y="100" width="80" height="90" rx="1" fill="none" stroke="rgba(255,200,100,0.7)" strokeWidth="1.5" strokeDasharray="4 2" />
      <rect x="160" y="190" width="120" height="60" rx="1" fill="none" stroke="rgba(100,200,255,0.6)" strokeWidth="1.5" strokeDasharray="4 2" />
      {/* Labels — no confidence scores */}
      <rect x="120" y="68" width="52" height="14" rx="1" fill={accent} opacity="0.9" />
      <text x="126" y="79" fill="#000" fontSize="8" fontFamily="monospace" fontWeight="bold">PERSON</text>
      <rect x="260" y="88" width="44" height="14" rx="1" fill="rgba(255,200,100,0.9)" />
      <text x="265" y="99" fill="#000" fontSize="8" fontFamily="monospace" fontWeight="bold">OBJECT</text>
      <rect x="160" y="178" width="36" height="14" rx="1" fill="rgba(100,200,255,0.9)" />
      <text x="165" y="189" fill="#000" fontSize="8" fontFamily="monospace" fontWeight="bold">TEXT</text>
      {/* Scan line - animated */}
      <line x1="40" y1="160" x2="440" y2="160" stroke={accent} strokeWidth="1" opacity="0.3" style={{ animation: 'scanLine 2s ease-in-out infinite' }} />
      {/* Status bar */}
      <rect x="40" y="256" width="400" height="34" fill="rgba(0,0,0,0.6)" />
      <text x="74" y="277" fill={accent} fontSize="8" fontFamily="monospace">YOLOv8 · Tesseract OCR · TTS</text>
      <text x="340" y="277" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="monospace">Python · OpenCV</text>
    </svg>
  )
}

function TravelScene({ accent }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
      {/* Top nav */}
      <rect x="0" y="0" width="480" height="40" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <circle cx="20" cy="20" r="6" fill={accent} opacity="0.8" />
      <text x="34" y="24" fill="rgba(255,255,255,0.7)" fontSize="9" fontFamily="monospace" fontWeight="bold">WanderWise</text>
      <text x="340" y="24" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="monospace">Dashboard · Trips · Budget</text>
      {/* Stat cards */}
      {[ ['Trips', 'Itineraries', 60], ['Budget', 'Tracker', 200], ['Routes', 'Planner', 340] ].map(([val, lbl, x]) => (
        <g key={lbl}>
          <rect x={x} y="52" width="110" height="56" rx="2" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
          <text x={x+12} y="74" fill={accent} fontSize="12" fontFamily="monospace" fontWeight="bold">{val}</text>
          <text x={x+12} y="90" fill="rgba(255,255,255,0.35)" fontSize="7" fontFamily="monospace">{lbl}</text>
        </g>
      ))}
      {/* Bar chart */}
      <text x="60" y="136" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">MONTHLY EXPENSES</text>
      { [65, 80, 45, 90, 55, 70, 85].map((h, i) => (
        <g key={i}>
          <rect x={60 + i * 42} y={220 - h * 0.7} width="28" height={h * 0.7} rx="1"
            fill={i === 3 ? accent : 'rgba(34,211,238,0.18)'} opacity={i === 3 ? 0.9 : 0.7} />
        </g>
      ))}
      <line x1="52" y1="220" x2="360" y2="220" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      {/* Trip list */}
      <rect x="380" y="120" width="88" height="160" rx="2" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <text x="392" y="138" fill={accent} fontSize="7" fontFamily="monospace">ITINERARY</text>
      {['Trip 1', 'Trip 2', 'Trip 3'].map((t, i) => (
        <g key={t}>
          <line x1="388" y1={152 + i * 32} x2="460" y2={152 + i * 32} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <circle cx="394" cy={162 + i * 32} r="3" fill={accent} opacity="0.4" />
          <text x="402" y={166 + i * 32} fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">{t}</text>
        </g>
      ))}
      {/* Bottom status */}
      <rect x="0" y="280" width="480" height="40" fill="rgba(0,0,0,0.4)" />
      <text x="60" y="304" fill="rgba(255,255,255,0.25)" fontSize="7" fontFamily="monospace">MongoDB · Express · React · Node.js</text>
      <text x="360" y="304" fill={accent} fontSize="7" fontFamily="monospace" opacity="0.6">MERN Stack</text>
    </svg>
  )
}

function DetectionScene({ accent }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
      {/* Feed area */}
      <rect x="20" y="20" width="260" height="180" rx="2" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      {/* Grid overlay */}
      {[1,2,3].map(r => <line key={`h${r}`} x1="20" y1={20+r*45} x2="280" y2={20+r*45} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>) }
      {[1,2,3,4].map(c => <line key={`v${c}`} x1={20+c*52} y1="20" x2={20+c*52} y2="200" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>)}
      {/* Detection box */}
      <rect x="80" y="50" width="120" height="120" rx="1" fill="none" stroke={accent} strokeWidth="2" opacity="0.85" />
      {/* Corner ticks */}
      {[[80,50],[200,50],[80,170],[200,170]].map(([x,y],i) => {
        const dx = i % 2 === 0 ? 1 : -1, dy = i < 2 ? 1 : -1
        return <g key={i}>
          <line x1={x} y1={y} x2={x+dx*12} y2={y} stroke={accent} strokeWidth="2"/>
          <line x1={x} y1={y} x2={x} y2={y+dy*12} stroke={accent} strokeWidth="2"/>
        </g>
      })}
      {/* Label — no confidence score */}
      <rect x="80" y="36" width="68" height="16" rx="1" fill={accent} />
      <text x="86" y="48" fill="#000" fontSize="8" fontFamily="monospace" fontWeight="bold">DETECTION</text>
      {/* Alert panel — no invented timestamps */}
      <rect x="296" y="20" width="164" height="180" rx="2" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      <text x="308" y="40" fill={accent} fontSize="8" fontFamily="monospace">ALERT LOG</text>
      {[ ['Event 1', 'Wildlife detected', accent],['Event 2', 'Motion detected', 'rgba(255,200,100,0.8)'],['Event 3', 'Area clear', 'rgba(255,255,255,0.3)']].map(([t,msg,c],i) => (
        <g key={i}>
          <line x1="300" y1={52+i*40} x2="456" y2={52+i*40} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <text x="308" y={66+i*40} fill="rgba(255,255,255,0.25)" fontSize="7" fontFamily="monospace">{t}</text>
          <text x="308" y={78+i*40} fill={c} fontSize="7" fontFamily="monospace">{msg}</text>
        </g>
      ))}
      {/* Analytics bar */}
      <rect x="20" y="216" width="440" height="84" rx="2" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
      <text x="32" y="234" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">INCIDENTS THIS WEEK</text>
      {[8,3,12,5,9,14,6].map((h,i) => (
        <rect key={i} x={32+i*56} y={290-h*3} width="36" height={h*3} rx="1"
          fill={i===5?accent:'rgba(34,211,238,0.2)'} opacity={i===5?0.9:0.7} />
      ))}
      <text x="380" y="290" fill={accent} fontSize="7" fontFamily="monospace" opacity="0.7">YOLOv8 · FastAPI</text>
    </svg>
  )
}

function ProjectVisual({ project }) {
  const { uiType, bg, accentColor, title, previewClass } = project
  return (
    <div className="w-full h-full relative overflow-hidden rounded-12" style={{ background: bg }}>
      <div className="absolute inset-0 rounded-12 overflow-hidden" style={{
        borderRadius: '12px',
        background: `linear-gradient(135deg, rgba(34,211,238,0.15), rgba(59,130,246,0.15), rgba(139,92,246,0.15))`,
        animation: 'gradientBorder 3s ease infinite',
        border: '1px solid rgba(34,211,238,0.3)'
      }}>
        {uiType === 'map'       && <SmartCityMap accent={accentColor} />}
        {uiType === 'vision'    && <VisionScene accent={accentColor} />}
        {uiType === 'dashboard' && <TravelScene accent={accentColor} />}
        {uiType === 'detection' && <DetectionScene accent={accentColor} />}
      </div>
      {/* Index watermark */}
      <span
        className="absolute bottom-3 right-4 font-black leading-none select-none pointer-events-none"
        style={{ fontSize: '5rem', color: 'rgba(34,211,238,0.05)' }}
      >
        {project.index}
      </span>
    </div>
  )
}

/* ── Detail modal ── */
function ProjectModal({ project, onClose }) {
  if (!project) return null
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
        style={{ background: 'rgba(0,0,0,0.92)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="relative w-full max-w-2xl my-8"
          style={{ background: 'var(--bg-3)', border: '1px solid var(--border)' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Preview strip */}
          <div className="w-full h-48 overflow-hidden" style={{ borderBottom: '1px solid var(--border)' }}>
            <ProjectVisual project={project} />
          </div>

          {/* Header */}
          <div className="flex items-start justify-between p-8 pb-6" style={{ borderBottom: '1px solid var(--border)' }}>
            <div>
              <p className="font-mono text-xs mb-2" style={{ color: 'var(--cyan)' }}>{project.index} · {project.year}</p>
              <h3 className="text-2xl font-black" style={{ color: 'var(--text)' }}>{project.title}</h3>
              <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{project.tagline}</p>
            </div>
            <button
              onClick={onClose}
              className="text-xl ml-4 flex-shrink-0 transition-colors"
              style={{ color: 'var(--text-faint)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
            >
              <FaTimes />
            </button>
          </div>

          <div className="p-8 flex flex-col gap-8">
            <div>
              <p className="label mb-3">Problem Statement</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{project.problem}</p>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
              <p className="label mb-3">Solution</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{project.solution}</p>
            </div>
            {project.architecture && (
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                <p className="label mb-3">Architecture</p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{project.architecture}</p>
              </div>
            )}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
              <p className="label mb-4">Key Features</p>
              <div className="flex flex-col gap-2.5">
                {project.features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--cyan)' }} />
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{f}</p>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
              <p className="label mb-4">Technologies</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="font-mono text-xs px-3 py-1.5" style={{ border: '1px solid var(--cyan-border)', color: 'var(--cyan)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            {project.contribution && (
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                <p className="label mb-3">My Contribution</p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{project.contribution}</p>
              </div>
            )}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold transition-colors btn-ghost"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                <FaGithub /> View on GitHub <FaArrowRight className="text-xs" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ── Main component ── */
export default function Projects() {
  const [apiProjects, setApiProjects] = useState([])
  const [selected, setSelected]       = useState(null)
  const [showAll, setShowAll]         = useState(false)
  const [search, setSearch]           = useState('')
  const header = useReveal()
  const list   = useReveal()
  const more   = useReveal()

  useEffect(() => {
    fetchProjects()
      .then((res) => { if (res.data?.length) setApiProjects(res.data) })
      .catch(() => {})
  }, [])

  const extraProjects = apiProjects.length
    ? apiProjects.filter(p => !featured.find(f => f.title === p.title))
    : secondary

  const filteredFeatured = featured.filter(p =>
    !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
  )

  const filteredExtra = extraProjects.filter(p =>
    !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section id="projects" className="section-pad" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          ref={header.ref}
          variants={stagger}
          initial="hidden"
          animate={header.inView ? 'visible' : 'hidden'}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div>
            <motion.p variants={fadeIn} className="label mb-4">04 / Featured Projects</motion.p>
            <motion.h2 variants={fadeUp} className="section-title">
              Featured <span style={{ color: 'var(--cyan)' }}>Projects.</span>
            </motion.h2>
          </div>
          <motion.div variants={fadeUp} className="relative w-full md:w-56">
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="w-full px-4 py-2.5 text-sm outline-none font-mono pr-8"
              style={{ background: 'var(--bg-3)', border: '1px solid var(--border-md)', color: 'var(--text)' }}
              onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
              onBlur={e => e.target.style.borderColor = 'var(--border-md)'}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs"
                style={{ color: 'var(--text-faint)' }}
              >✕</button>
            )}
          </motion.div>
        </motion.div>

        {filteredFeatured.length === 0 && (
          <p className="text-sm py-12 text-center" style={{ color: 'var(--text-faint)' }}>
            No projects match "{search || techFilter}"
          </p>
        )}

        {/* Featured projects */}
        <motion.div
          ref={list.ref}
          variants={stagger}
          initial="hidden"
          animate={list.inView ? 'visible' : 'hidden'}
          className="flex flex-col gap-px"
          style={{ border: filteredFeatured.length ? '1px solid var(--border)' : 'none' }}
        >
          {filteredFeatured.map((project, i) => {
            const isEven = i % 2 === 0
            return (
              <motion.div
                key={project.id}
                variants={fadeUp}
                className="grid md:grid-cols-2 gap-0 group cursor-pointer"
                style={{ borderBottom: '1px solid var(--border)' }}
                onClick={() => setSelected(project)}
              >
                {/* Visual panel */}
                <motion.div
                  className={`relative h-64 md:h-80 overflow-hidden ${isEven ? 'md:order-1' : 'md:order-2'}`}
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectVisual project={project} />
                  {/* Lime overlay on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                    style={{ background: 'rgba(34,211,238,0.04)', mixBlendMode: 'screen' }}
                  />
                  {/* "No screenshot" notice */}
                  <div
                    className="absolute bottom-3 left-3 font-mono text-xs px-2 py-1 pointer-events-none"
                    style={{ background: 'rgba(0,0,0,0.6)', color: 'rgba(255,255,255,0.25)', fontSize: '0.6rem' }}
                  >
                    UI Preview
                  </div>
                </motion.div>

                {/* Content panel */}
                <div
                  className={`p-8 md:p-12 flex flex-col justify-between ${isEven ? 'md:order-2' : 'md:order-1'}`}
                  style={{
                    background: 'var(--bg-3)',
                    borderLeft:  isEven ? '1px solid var(--border)' : 'none',
                    borderRight: isEven ? 'none' : '1px solid var(--border)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs" style={{ color: 'var(--cyan)' }}>{project.index}</span>
                      <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>{project.year}</span>
                    </div>
                    <h3
                      className="text-2xl md:text-3xl font-black mb-2 transition-colors duration-200 group-hover:text-[#22D3EE]"
                      style={{ color: 'var(--text)', lineHeight: 1.1 }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm mb-6 font-mono" style={{ color: 'var(--cyan)' }}>{project.tagline}</p>
                    <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map(t => (
                        <span key={t} className="font-mono text-xs px-2.5 py-1" style={{ border: '1px solid var(--border)', color: 'var(--text-faint)' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-6 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
                    <button className="flex items-center gap-2 text-xs font-mono transition-colors" style={{ color: 'var(--cyan)' }}>
                      View Details <FaArrowRight className="text-xs" />
                    </button>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs font-mono transition-colors"
                      style={{ color: 'var(--text-faint)' }}
                      onClick={e => e.stopPropagation()}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
                    >
                      <FaGithub /> GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Secondary projects */}
        {filteredExtra.length > 0 && (
          <motion.div
            ref={more.ref}
            variants={stagger}
            initial="hidden"
            animate={more.inView ? 'visible' : 'hidden'}
            className="mt-16"
          >
            <motion.div variants={fadeIn} className="flex items-center justify-between mb-8">
              <p className="label">More Projects</p>
              <button
                onClick={() => setShowAll(!showAll)}
                className="flex items-center gap-2 font-mono text-xs transition-colors"
                style={{ color: 'var(--text-faint)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
              >
                {showAll ? <><FaChevronUp /> Collapse</> : <><FaChevronDown /> Show All</>}
              </button>
            </motion.div>

            <motion.div
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 gap-px"
              style={{ border: '1px solid var(--border)' }}
            >
              {(showAll ? filteredExtra : filteredExtra.slice(0, 2)).map((p) => (
                <motion.div
                  key={p._id || p.id || p.title}
                  variants={fadeUp}
                  className="p-8 flex flex-col gap-5 transition-colors duration-200"
                  style={{ background: 'var(--bg-3)', borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
                  whileHover={{ background: 'var(--bg-4)' }}
                  transition={{ duration: 0.15 }}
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
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
                  >
                    <FaGithub /> GitHub
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

