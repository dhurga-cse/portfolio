import { SiLeetcode, SiCodechef, SiHackerrank } from 'react-icons/si'
import { FaCode, FaArrowRight, FaStar } from 'react-icons/fa'

const profiles = [
  {
    platform: 'LeetCode',
    stat: '280+',
    label: 'Problems Solved',
    extra: 'Global Rank: 489,551',
    badges: null,
    link: 'https://leetcode.com/u/dhurga_2024/',
    icon: SiLeetcode,
  },
  {
    platform: 'Skillrack',
    stat: '1380+',
    label: 'Problems Solved',
    extra: 'Rank: 11,063',
    badges: '15+ Certificates',
    link: 'http://www.skillrack.com/profile/514907/171756773b8fb0de775f20d5a44c4546fcf14a67',
    icon: FaCode,
  },
  {
    platform: 'CodeChef',
    stat: '580+',
    label: 'Problems Solved',
    extra: 'Global Rank: 108,351',
    badges: null,
    link: 'https://www.codechef.com/users/dhurgacse',
    icon: SiCodechef,
  },
  {
    platform: 'HackerRank',
    stat: '1265',
    label: 'Total Points',
    extra: null,
    badges: '5★ SQL · 3★ C · 3★ Python',
    stars: { SQL: 5, C: 3, Python: 3 },
    link: 'https://www.hackerrank.com/profile/dhurga_g2024cse',
    icon: SiHackerrank,
  },
]

function Stars({ count }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar
          key={i}
          className="text-xs"
          style={{ color: i < count ? 'var(--lime)' : 'var(--border-md)' }}
        />
      ))}
    </span>
  )
}

export default function CodingProfiles() {
  return (
    <section id="coding" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">

        <p className="label mb-4">Competitive Programming</p>
        <h2 className="section-title mb-4">Coding<br /><span style={{ color: 'var(--lime)' }}>Profiles</span></h2>

        {/* Total summary */}
        <p className="font-mono text-sm mb-16" style={{ color: 'var(--text-faint)' }}>
          2260+ problems solved across all platforms
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ border: '1px solid var(--border)' }}>
          {profiles.map(({ platform, stat, label, extra, badges, stars, link, icon: Icon }) => (
            <a
              key={platform}
              href={link}
              target="_blank"
              rel="noreferrer"
              className="group p-8 flex flex-col gap-6 transition-colors"
              style={{ background: 'var(--bg-3)', borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-4)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-3)'}
            >
              <div className="flex items-start justify-between">
                <Icon className="text-2xl" style={{ color: 'var(--text-faint)' }} />
                <FaArrowRight
                  className="text-xs transition-all duration-200 group-hover:translate-x-1"
                  style={{ color: 'var(--text-faint)' }}
                />
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-4xl font-black tracking-tight" style={{ color: 'var(--lime)' }}>{stat}</p>
                <p className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--text-faint)' }}>{label}</p>
              </div>

              <div className="flex flex-col gap-2 mt-auto">
                <p className="text-base font-bold" style={{ color: 'var(--text)' }}>{platform}</p>
                {extra && <p className="text-xs" style={{ color: 'var(--text-faint)' }}>{extra}</p>}
                {stars ? (
                  <div className="flex flex-col gap-1.5 mt-1">
                    {Object.entries(stars).map(([lang, count]) => (
                      <div key={lang} className="flex items-center gap-2">
                        <span className="font-mono text-xs w-14" style={{ color: 'var(--text-faint)' }}>{lang}</span>
                        <Stars count={count} />
                      </div>
                    ))}
                  </div>
                ) : badges ? (
                  <p className="text-xs font-mono" style={{ color: 'var(--lime)', opacity: 0.8 }}>{badges}</p>
                ) : null}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
