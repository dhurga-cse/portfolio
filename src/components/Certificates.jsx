import { useState } from 'react'
import { HiBadgeCheck } from 'react-icons/hi'
import { FaSearchPlus, FaTimes } from 'react-icons/fa'

const certificates = [
  { title: 'Completion of CPP Training',            issuer: 'IIT Bombay',  year: '2025', color: 'text-orange-400', border: 'border-orange-500/20 hover:border-orange-500/50', certificate: '/cpp-certificate.png' },
  { title: 'SQL Certificate (Basic / Intermediate)', issuer: 'HackerRank', year: '2025', color: 'text-emerald-400', border: 'border-emerald-500/20 hover:border-emerald-500/50', certificate: ['/sql-basic-certificate.png', '/sql-intermediate-certificate.png'] },
  { title: 'Mastering DSA Using C and C++',          issuer: 'Udemy',       year: '2025', color: 'text-violet-500', border: 'border-violet-500/20 hover:border-violet-500/50', certificate: '/dsa-certificate.png' },
  { title: 'Completion of C Training',               issuer: 'IIT Bombay',  year: '2024', color: 'text-blue-400',   border: 'border-blue-500/20 hover:border-blue-500/50', certificate: '/c-certificate.png' },
  { title: 'Top DBMS Interview Questions',           issuer: 'CodeChef',    year: '2024', color: 'text-amber-400',  border: 'border-amber-500/20 hover:border-amber-500/50', certificate: '/dbms-certificate.png' },
  { title: 'C and C++ — Intermediate',               issuer: 'Sololearn',   year: '2025', color: 'text-cyan-400',   border: 'border-cyan-500/20 hover:border-cyan-500/50', certificate: '/cpp-intermediate-certificate.png' },
  { title: 'Python — Intermediate',                   issuer: 'Sololearn',   year: '2025', color: 'text-yellow-400', border: 'border-yellow-500/20 hover:border-yellow-500/50', certificate: '/python-intermediate-certificate.png' },
  { title: 'JavaScript — Intermediate',               issuer: 'Sololearn',   year: '2025', color: 'text-orange-400', border: 'border-orange-500/20 hover:border-orange-500/50', certificate: '/javascript-intermediate-certificate.png' },
]

export default function Certificates() {
  const [modal, setModal] = useState(null)

  return (
    <section id="certificates" className="section-padding bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">
          <span className="gradient-text">Certificates</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {certificates.map(({ title, issuer, year, color, border, certificate }, i) => (
            <div
              key={title}
              className={`group bg-surface border ${border} rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col gap-3`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between">
                <HiBadgeCheck className={`text-2xl ${color} mt-0.5 flex-shrink-0`} />
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: 'var(--tag-bg)', color: 'var(--text-faint)' }}
                >
                  {year}
                </span>
              </div>
              <p className="font-semibold text-sm leading-snug" style={{ color: 'var(--text-heading)' }}>{title}</p>
              <p className={`text-xs font-medium ${color}`}>{issuer}</p>

              {/* Certificate button */}
              <div className="mt-auto pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                {certificate ? (
                  <button
                    onClick={() => setModal(certificate)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-violet-500/30 hover:border-violet-500 hover:bg-violet-500/10 transition-all duration-200 w-full group/cert"
                    style={{ backgroundColor: 'var(--tag-bg)' }}
                  >
                    <HiBadgeCheck className="text-violet-500 text-sm flex-shrink-0" />
                    <span className="text-xs font-medium text-violet-500">View Certificate{Array.isArray(certificate) ? 's' : ''}</span>
                    <FaSearchPlus className="text-violet-400 text-xs ml-auto opacity-60 group-hover/cert:opacity-100 transition-opacity" />
                  </button>
                ) : (
                  <div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-dashed border-white/10"
                    style={{ backgroundColor: 'var(--tag-bg)' }}
                  >
                    <HiBadgeCheck className="text-slate-400 text-sm flex-shrink-0" />
                    <span className="text-xs" style={{ color: 'var(--text-faint)' }}>Certificate coming soon</span>
                  </div>
                )}
              </div>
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
          <div className="relative max-w-3xl w-full flex flex-col gap-4" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setModal(null)}
              className="absolute -top-10 right-0 text-white hover:text-violet-400 transition-colors text-2xl"
            >
              <FaTimes />
            </button>
            {Array.isArray(modal)
              ? modal.map((src, i) => (
                  <img key={i} src={src} alt={`Certificate ${i + 1}`} className="w-full rounded-2xl shadow-2xl" />
                ))
              : <img src={modal} alt="Certificate" className="w-full rounded-2xl shadow-2xl" />
            }
          </div>
        </div>
      )}
    </section>
  )
}
