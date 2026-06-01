import { useState } from 'react'
import { FaTrophy, FaRocket, FaTimes, FaSearchPlus, FaLightbulb, FaStar, FaBolt } from 'react-icons/fa'
import { HiBadgeCheck } from 'react-icons/hi'

const achievements = [
  {
    icon: <FaTrophy className="text-yellow-400 text-2xl" />,
    title: 'Finalist — Reverse Coding X',
    org: 'Shaastra 2026, IIT Madras',
    year: '2026',
    desc: 'Selected as a finalist in Reverse Coding X at Shaastra, the prestigious annual technical festival of IIT Madras.',
    border: 'border-yellow-500/30 hover:border-yellow-500/60',
    badge: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30',
    glow: 'from-yellow-500/10',
    shadow: 'hover:shadow-yellow-500/10',
    certificate: '/reverse-coding-certificate.png',
  },

  {
    icon: <FaRocket className="text-violet-500 text-2xl" />,
    title: 'Hackathon Participant',
    org: 'Coimbatore Institute of Technology',
    year: '2026',
    desc: 'Participated in a national-level hackathon at CIT, building innovative solutions under tight deadlines.',
    border: 'border-violet-500/30 hover:border-violet-500/60',
    badge: 'bg-violet-500/10 text-violet-500 border-violet-500/30',
    glow: 'from-violet-500/10',
    shadow: 'hover:shadow-violet-500/10',
    certificate: '/cit-hackathon-certificate.png',
  },

  {
    icon: <FaStar className="text-purple-400 text-2xl" />,
    title: 'Elite Her',
    org: 'Elite Her Program',
    year: '2026',
    desc: 'Recognized through the Elite Her program, celebrating excellence and achievement among women in technology and innovation.',
    border: 'border-purple-500/30 hover:border-purple-500/60',
    badge: 'bg-purple-500/10 text-purple-500 border-purple-500/30',
    glow: 'from-purple-500/10',
    shadow: 'hover:shadow-purple-500/10',
    certificate: '/elite-her-certificate.png',
  },
  {
    icon: <FaLightbulb className="text-orange-400 text-2xl" />,
    title: 'Design Thinking',
    org: 'Certification Program',
    year: '2026',
    desc: 'Completed a Design Thinking certification, gaining skills in human-centered problem solving, ideation, prototyping, and innovative solution design.',
    border: 'border-orange-500/30 hover:border-orange-500/60',
    badge: 'bg-orange-500/10 text-orange-500 border-orange-500/30',
    glow: 'from-orange-500/10',
    shadow: 'hover:shadow-orange-500/10',
    certificate: '/design-thinking-certificate.png',
  },
  {
    icon: <FaBolt className="text-green-400 text-2xl" />,
    title: 'Young Turks',
    org: 'Young Turks Program',
    year: '2025',
    desc: 'Selected for the Young Turks program, recognizing young innovators and emerging leaders in technology and entrepreneurship.',
    border: 'border-green-500/30 hover:border-green-500/60',
    badge: 'bg-green-500/10 text-green-500 border-green-500/30',
    glow: 'from-green-500/10',
    shadow: 'hover:shadow-green-500/10',
    certificate: '/young-turks-certificate.png',
  },
]

export default function Achievements() {
  const [modal, setModal] = useState(null)

  return (
    <section id="achievements" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">
          <span className="gradient-text">Achievements</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {achievements.map(({ icon, title, org, year, desc, border, badge, glow, shadow, certificate }, i) => (
            <div
              key={title}
              className={`relative bg-surface border ${border} rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${shadow} overflow-hidden group flex flex-col`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Background glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${glow} to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: 'var(--icon-bg)' }}
                >
                  {icon}
                </div>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${badge}`}>{year}</span>
              </div>

              <h3 className="font-bold text-base sm:text-lg mb-1" style={{ color: 'var(--text-heading)' }}>{title}</h3>
              <p className="text-violet-500 text-xs font-medium mb-3">{org}</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{desc}</p>

              {/* Certificate */}
              <div className="mt-auto" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
                <div className="flex items-center gap-1.5 mb-3">
                  <HiBadgeCheck className="text-violet-500 text-sm" />
                  <span className="text-xs text-slate-400 uppercase tracking-widest">Certificate</span>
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
                    className="flex items-center gap-2 rounded-lg border border-dashed border-violet-500/25 px-3 py-2.5"
                    style={{ backgroundColor: 'var(--tag-bg)' }}
                  >
                    <HiBadgeCheck className="text-violet-400 text-base flex-shrink-0" />
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Certificate coming soon
                    </span>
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
