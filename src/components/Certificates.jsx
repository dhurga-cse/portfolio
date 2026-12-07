import { useState } from 'react'
import { HiBadgeCheck } from 'react-icons/hi'
import { FaTimes } from 'react-icons/fa'

const certificates = [
  { title: 'Completion of CPP Training',             issuer: 'IIT Bombay',  year: '2025', certificate: '/cpp-certificate.png' },
  { title: 'SQL Certificate (Basic / Intermediate)', issuer: 'HackerRank',  year: '2025', certificate: ['/sql-basic-certificate.png', '/sql-intermediate-certificate.png'] },
  { title: 'Mastering DSA Using C and C++',          issuer: 'Udemy',       year: '2025', certificate: '/dsa-certificate.png' },
  { title: 'Completion of C Training',               issuer: 'IIT Bombay',  year: '2024', certificate: '/c-certificate.png' },
  { title: 'Top DBMS Interview Questions',           issuer: 'CodeChef',    year: '2024', certificate: '/dbms-certificate.png' },
  { title: 'C and C++ — Intermediate',               issuer: 'Sololearn',   year: '2025', certificate: '/cpp-intermediate-certificate.png' },
  { title: 'Python — Intermediate',                  issuer: 'Sololearn',   year: '2025', certificate: '/python-intermediate-certificate.png' },
  { title: 'JavaScript — Intermediate',              issuer: 'Sololearn',   year: '2025', certificate: '/javascript-intermediate-certificate.png' },
]

export default function Certificates() {
  const [modal, setModal] = useState(null)

  return (
    <section id="certificates" className="section-pad" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto">

        <p className="label mb-4">Credentials</p>
        <h2 className="section-title mb-16">Certificates</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ border: '1px solid var(--border)' }}>
          {certificates.map(({ title, issuer, year, certificate }) => (
            <div
              key={title}
              className="p-6 flex flex-col gap-4 group cursor-pointer"
              style={{ background: 'var(--bg-3)', borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
              onClick={() => certificate && setModal(certificate)}
            >
              <div className="flex items-start justify-between">
                <HiBadgeCheck className="text-xl flex-shrink-0" style={{ color: 'var(--lime)' }} />
                <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>{year}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold leading-snug mb-2" style={{ color: 'var(--text)' }}>{title}</p>
                <p className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>{issuer}</p>
              </div>
              <div
                className="text-xs font-mono transition-colors"
                style={{ color: 'var(--text-faint)', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}
              >
                <span
                  className="group-hover:text-[var(--lime)] transition-colors"
                  style={{ color: 'var(--text-faint)' }}
                >
                  View Certificate{Array.isArray(certificate) ? 's' : ''} →
                </span>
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
