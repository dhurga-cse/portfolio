import { useState } from 'react'
import { FaTimes } from 'react-icons/fa'
import { HiBadgeCheck } from 'react-icons/hi'

const internships = [
  {
    role: 'Full Stack MERN Intern',
    company: 'Web Development Internship',
    period: '2025',
    description:
      'Developed and deployed a MERN-based web application with React frontend, Node.js/Express backend, MongoDB database, and JWT authentication. Managed API development, integration, and production deployment on Render.',
    skills: [
      { cat: 'Frontend', items: ['React.js', 'Responsive UI', 'React Hooks'] },
      { cat: 'Backend',  items: ['Node.js', 'Express.js', 'RESTful API', 'JWT Auth'] },
      { cat: 'Database', items: ['MongoDB Atlas'] },
    ],
    certificate: '/internship-certificate.png',
  },
]

export default function Internship() {
  const [modal, setModal] = useState(null)

  return (
    <section id="internship" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">

        <p className="label mb-4">Experience</p>
        <h2 className="section-title mb-16">Internship</h2>

        <div className="flex flex-col gap-0">
          {internships.map(({ role, company, period, description, skills, certificate }) => (
            <div
              key={role}
              className="grid md:grid-cols-[200px_1fr] gap-0"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              {/* Left — meta */}
              <div className="py-8 pr-8" style={{ borderRight: '1px solid var(--border)' }}>
                <p className="font-mono text-xs tracking-widest uppercase mb-2" style={{ color: 'var(--lime)' }}>{period}</p>
                <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{company}</p>
              </div>

              {/* Right — content */}
              <div className="py-8 pl-0 md:pl-12">
                <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--text)' }}>{role}</h3>
                <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>{description}</p>

                {/* Skills */}
                <div className="flex flex-col gap-3 mb-8">
                  {skills.map(({ cat, items }) => (
                    <div key={cat} className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs w-20 flex-shrink-0" style={{ color: 'var(--text-faint)' }}>{cat}</span>
                      {items.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-xs px-3 py-1"
                          style={{ border: '1px solid var(--border-md)', color: 'var(--text-muted)' }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>

                {/* Certificate */}
                {certificate && (
                  <button
                    onClick={() => setModal(certificate)}
                    className="flex items-center gap-2 text-sm font-medium transition-colors"
                    style={{ color: 'var(--lime)' }}
                  >
                    <HiBadgeCheck />
                    View Certificate
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.92)' }}
          onClick={() => setModal(null)}
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setModal(null)}
              className="absolute -top-10 right-0 text-xl transition-colors"
              style={{ color: 'var(--text-muted)' }}
            >
              <FaTimes />
            </button>
            <img src={modal} alt="Certificate" className="w-full" style={{ border: '1px solid var(--border)' }} />
          </div>
        </div>
      )}
    </section>
  )
}
