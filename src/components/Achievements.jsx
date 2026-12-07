import { useState } from 'react'
import { FaTimes, FaTrophy, FaUsers, FaStar, FaLightbulb, FaRocket } from 'react-icons/fa'
import { HiBadgeCheck } from 'react-icons/hi'

const achievements = [
  {
    title: 'Finalist — Reverse Coding X',
    org: 'Shaastra 2026, IIT Madras',
    year: '2026',
    desc: 'Selected as a finalist in Reverse Coding X at Shaastra, the prestigious annual technical festival of IIT Madras.',
    certificate: '/reverse-coding-certificate.png',
    icon: FaTrophy,
    highlight: true,
  },
  {
    title: 'Elite Her',
    org: 'Elite Her Program',
    year: '2026',
    desc: 'Recognized through the Elite Her program, celebrating excellence and achievement among women in technology and innovation.',
    certificate: '/elite-her-certificate.png',
    icon: FaStar,
    highlight: false,
  },
  {
    title: 'Hackathon Participant',
    org: 'Coimbatore Institute of Technology',
    year: '2026',
    desc: 'Participated in a national-level hackathon at CIT, building innovative solutions under tight deadlines.',
    certificate: '/cit-hackathon-certificate.png',
    icon: FaUsers,
    highlight: false,
  },
  {
    title: 'Design Thinking',
    org: 'Certification Program',
    year: '2026',
    desc: 'Completed a Design Thinking certification — human-centered problem solving, ideation, prototyping, and innovative solution design.',
    certificate: '/design-thinking-certificate.png',
    icon: FaLightbulb,
    highlight: false,
  },
  {
    title: 'Young Turks',
    org: 'Young Turks Program',
    year: '2025',
    desc: 'Selected for the Young Turks program, recognizing young innovators and emerging leaders in technology and entrepreneurship.',
    certificate: '/young-turks-certificate.png',
    icon: FaRocket,
    highlight: false,
  },
]

export default function Achievements() {
  const [modal, setModal] = useState(null)

  return (
    <section id="achievements" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">

        <p className="label mb-4">Recognition</p>
        <h2 className="section-title mb-16">Achievements</h2>

        <div className="flex flex-col">
          {achievements.map(({ title, org, year, desc, certificate, icon: Icon, highlight }, i) => (
            <div
              key={title}
              className="grid md:grid-cols-[80px_1fr_160px] gap-0 group"
              style={{
                borderTop: '1px solid var(--border)',
                padding: '2rem 0',
                background: highlight ? 'rgba(182,245,66,0.03)' : 'transparent',
              }}
            >
              {/* Index + Icon */}
              <div className="flex flex-col items-start gap-3 pb-2 md:pb-0">
                <span
                  className="font-mono text-xs tracking-widest"
                  style={{ color: highlight ? 'var(--lime)' : 'var(--text-faint)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Icon
                  className="text-base"
                  style={{ color: highlight ? 'var(--lime)' : 'var(--text-faint)' }}
                />
              </div>

              {/* Content */}
              <div className="md:px-8">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h3
                    className="text-lg font-bold"
                    style={{ color: highlight ? 'var(--lime)' : 'var(--text)' }}
                  >
                    {title}
                  </h3>
                  {highlight && (
                    <span
                      className="font-mono text-xs px-2 py-0.5"
                      style={{ background: 'rgba(182,245,66,0.12)', color: 'var(--lime)', border: '1px solid rgba(182,245,66,0.3)' }}
                    >
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-sm mb-3 font-mono" style={{ color: 'var(--text-faint)' }}>
                  {org} · {year}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{desc}</p>
              </div>

              {/* Certificate */}
              <div className="mt-4 md:mt-0 flex items-start justify-end">
                {certificate && (
                  <button
                    onClick={() => setModal(certificate)}
                    className="flex items-center gap-2 text-xs font-mono transition-colors whitespace-nowrap"
                    style={{ color: 'var(--text-faint)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--lime)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
                  >
                    <HiBadgeCheck /> View Cert
                  </button>
                )}
              </div>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--border)' }} />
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
              className="absolute -top-10 right-0 text-xl"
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
