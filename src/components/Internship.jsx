import { useState } from 'react'
import { FaTimes } from 'react-icons/fa'
import { HiBadgeCheck } from 'react-icons/hi'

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

  return (
    <section id="internship" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">

        <p className="label mb-4">Experience</p>
        <h2 className="section-title mb-16">Internship</h2>

        {/* Timeline entry */}
        <div style={{ borderTop: '1px solid var(--border)' }}>
          <div className="grid md:grid-cols-[220px_1fr] gap-0">

            {/* Left — meta column */}
            <div
              className="py-10 pr-10 flex flex-col gap-4"
              style={{ borderRight: '1px solid var(--border)' }}
            >
              <div>
                <p className="font-mono text-xs tracking-[0.2em] uppercase mb-1" style={{ color: 'var(--lime)' }}>
                  {internship.period}
                </p>
                <p className="text-xs" style={{ color: 'var(--text-faint)' }}>Duration: 1 Month</p>
              </div>

              <div className="h-px w-full" style={{ background: 'var(--border)' }} />

              <div>
                <p className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--text-faint)' }}>Type</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{internship.company}</p>
              </div>

              {/* Certificate button */}
              {internship.certificate && (
                <button
                  onClick={() => setModal(true)}
                  className="flex items-center gap-2 text-xs font-mono mt-2 transition-colors w-fit"
                  style={{ color: 'var(--text-faint)' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
                >
                  <HiBadgeCheck className="text-sm" />
                  View Certificate
                </button>
              )}
            </div>

            {/* Right — content */}
            <div className="py-10 pl-0 md:pl-12">

              {/* Role */}
              <h3
                className="text-2xl font-bold mb-2"
                style={{ color: 'var(--text)' }}
              >
                {internship.role}
              </h3>

              {/* Lime accent line */}
              <div className="w-10 h-0.5 mb-6" style={{ background: 'var(--lime)' }} />

              {/* Description */}
              <p className="text-base leading-relaxed mb-10" style={{ color: 'var(--text-muted)' }}>
                {internship.description}
              </p>

              {/* Responsibilities */}
              <div className="mb-10">
                <p className="label mb-5">Key Responsibilities</p>
                <div className="flex flex-col gap-3">
                  {internship.responsibilities.map((r) => (
                    <div key={r} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: 'var(--lime)' }}
                      />
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{r}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech stack used */}
              <div>
                <p className="label mb-4">Tech Used</p>
                <div className="flex flex-wrap gap-2">
                  {internship.stack.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-3 py-1.5 transition-colors duration-150"
                      style={{ border: '1px solid var(--border-md)', color: 'var(--text-muted)' }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--lime)'
                        e.currentTarget.style.color = 'var(--lime)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--border-md)'
                        e.currentTarget.style.color = 'var(--text-muted)'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Certificate modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.92)' }}
          onClick={() => setModal(false)}
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setModal(false)}
              className="absolute -top-10 right-0 text-xl transition-colors"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              <FaTimes />
            </button>
            <img
              src={internship.certificate}
              alt="Internship Certificate"
              className="w-full"
              style={{ border: '1px solid var(--border)' }}
            />
          </div>
        </div>
      )}
    </section>
  )
}
