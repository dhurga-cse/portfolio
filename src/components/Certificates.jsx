import { useState } from 'react'
import { HiBadgeCheck } from 'react-icons/hi'
import { FaTimes } from 'react-icons/fa'

const categories = [
  {
    label: 'Languages',
    items: [
      { title: 'Completion of CPP Training',   issuer: 'IIT Bombay',  year: '2025', certificate: '/cpp-certificate.png' },
      { title: 'Completion of C Training',     issuer: 'IIT Bombay',  year: '2024', certificate: '/c-certificate.png' },
      { title: 'C and C++ — Intermediate',     issuer: 'Sololearn',   year: '2025', certificate: '/cpp-intermediate-certificate.png' },
      { title: 'Python — Intermediate',        issuer: 'Sololearn',   year: '2025', certificate: '/python-intermediate-certificate.png' },
      { title: 'JavaScript — Intermediate',    issuer: 'Sololearn',   year: '2025', certificate: '/javascript-intermediate-certificate.png' },
    ],
  },
  {
    label: 'Data Structures & Algorithms',
    items: [
      { title: 'Mastering DSA Using C and C++', issuer: 'Udemy',      year: '2025', certificate: '/dsa-certificate.png' },
    ],
  },
  {
    label: 'Database',
    items: [
      { title: 'SQL Certificate (Basic / Intermediate)', issuer: 'HackerRank', year: '2025', certificate: ['/sql-basic-certificate.png', '/sql-intermediate-certificate.png'] },
      { title: 'Top DBMS Interview Questions',           issuer: 'CodeChef',   year: '2024', certificate: '/dbms-certificate.png' },
    ],
  },
]

export default function Certificates() {
  const [modal, setModal] = useState(null)

  return (
    <section id="certificates" className="section-pad" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto">

        <p className="label mb-4">Credentials</p>
        <h2 className="section-title mb-16">Certificates</h2>

        <div className="flex flex-col gap-12">
          {categories.map(({ label, items }) => (
            <div key={label}>
              {/* Category header */}
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--lime)' }}>{label}</span>
                <div className="flex-1" style={{ height: '1px', background: 'var(--border)' }} />
                <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>{items.length}</span>
              </div>

              {/* Items */}
              <div className="flex flex-col">
                {items.map(({ title, issuer, year, certificate }) => (
                  <div
                    key={title}
                    className="grid grid-cols-[1fr_auto] items-center group cursor-pointer"
                    style={{ borderTop: '1px solid var(--border)', padding: '1.25rem 0' }}
                    onClick={() => certificate && setModal(certificate)}
                  >
                    <div className="flex items-center gap-4">
                      <HiBadgeCheck className="text-base flex-shrink-0" style={{ color: 'var(--text-faint)' }} />
                      <div>
                        <p
                          className="text-sm font-semibold transition-colors group-hover:text-[var(--lime)]"
                          style={{ color: 'var(--text)' }}
                        >
                          {title}
                        </p>
                        <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--text-faint)' }}>
                          {issuer} · {year}
                        </p>
                      </div>
                    </div>
                    <span
                      className="font-mono text-xs transition-colors group-hover:text-[var(--lime)] ml-8"
                      style={{ color: 'var(--text-faint)' }}
                    >
                      View{Array.isArray(certificate) ? ' (2)' : ''} →
                    </span>
                  </div>
                ))}
                <div style={{ borderTop: '1px solid var(--border)' }} />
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
          <div className="relative max-w-3xl w-full flex flex-col gap-4" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setModal(null)}
              className="absolute -top-10 right-0 text-xl"
              style={{ color: 'var(--text-muted)' }}
            >
              <FaTimes />
            </button>
            {Array.isArray(modal)
              ? modal.map((src, i) => <img key={i} src={src} alt={`Certificate ${i + 1}`} className="w-full" style={{ border: '1px solid var(--border)' }} />)
              : <img src={modal} alt="Certificate" className="w-full" style={{ border: '1px solid var(--border)' }} />
            }
          </div>
        </div>
      )}
    </section>
  )
}
