import { useState } from 'react'
import { FaBriefcase, FaExternalLinkAlt, FaTimes, FaSearchPlus } from 'react-icons/fa'
import { HiChip, HiBadgeCheck } from 'react-icons/hi'

const internships = [
  {
    role: 'Full Stack MERN Intern',
    company: 'Web Development Internship',
    period: '2025',
    link: '#',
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
    <section id="internship" className="section-padding bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">
          Internship <span className="gradient-text">Experience</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mb-10" />

        <div className="flex flex-col gap-6">
          {internships.map(({ role, company, period, link, description, skills, certificate }) => (
            <div
              key={role}
              className="relative bg-surface border border-violet-500/20 rounded-2xl p-6 sm:p-8 hover:border-violet-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/10 group"
            >
              {/* Top row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center flex-shrink-0">
                    <FaBriefcase className="text-violet-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg" style={{ color: 'var(--text-heading)' }}>{role}</h3>
                    <p className="text-slate-400 text-sm">{company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs px-3 py-1 bg-violet-500/10 border border-violet-500/30 text-violet-500 rounded-full">{period}</span>
                  <a href={link} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-violet-500 transition-colors">
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-6">{description}</p>

              {/* Skills acquired */}
              <div style={{ borderTop: '1px solid var(--border-subtle)' }} className="pt-5 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <HiChip className="text-violet-500" />
                  <span className="text-xs text-slate-400 uppercase tracking-widest">Skills Acquired</span>
                </div>
                <div className="flex flex-col gap-3">
                  {skills.map(({ cat, items }) => (
                    <div key={cat} className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-slate-400 w-16 shrink-0">{cat}:</span>
                      {items.map((item) => (
                        <span
                          key={item}
                          className="text-xs px-2.5 py-1 rounded-full"
                          style={{
                            backgroundColor: 'var(--tag-bg)',
                            border: '1px solid var(--border-medium)',
                            color: 'var(--text-base)',
                          }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Certificate section */}
              <div style={{ borderTop: '1px solid var(--border-subtle)' }} className="pt-5">
                <div className="flex items-center gap-2 mb-4">
                  <HiBadgeCheck className="text-violet-500" />
                  <span className="text-xs text-slate-400 uppercase tracking-widest">Internship Certificate</span>
                </div>

                {certificate ? (
                  <button
                    onClick={() => setModal(certificate)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-violet-500/30 hover:border-violet-500 hover:bg-violet-500/10 transition-all duration-200 group/cert"
                    style={{ backgroundColor: 'var(--tag-bg)' }}
                  >
                    <HiBadgeCheck className="text-violet-500 text-base flex-shrink-0" />
                    <span className="text-xs font-medium text-violet-500">View Certificate</span>
                    <FaSearchPlus className="text-violet-400 text-xs ml-auto opacity-60 group-hover/cert:opacity-100 transition-opacity" />
                  </button>
                ) : (
                  <div
                    className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-violet-500/30 p-8 text-center"
                    style={{ maxWidth: '320px', backgroundColor: 'var(--tag-bg)' }}
                  >
                    <HiBadgeCheck className="text-violet-400 text-3xl mb-2" />
                    <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                      Certificate coming soon
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Place image in <code className="text-violet-500">/public/</code> and update the path
                    </p>
                  </div>
                )}
              </div>

              {/* Glow line */}
              <div className="absolute left-0 top-8 bottom-8 w-1 bg-gradient-to-b from-violet-500 to-cyan-500 rounded-r-full opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}
          onClick={() => setModal(null)}
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setModal(null)}
              className="absolute -top-10 right-0 text-white hover:text-violet-400 transition-colors text-2xl"
            >
              <FaTimes />
            </button>
            <img src={modal} alt="Certificate" className="w-full rounded-2xl shadow-2xl" />
          </div>
        </div>
      )}
    </section>
  )
}
