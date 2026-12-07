import { SiLeetcode, SiCodechef, SiHackerrank } from 'react-icons/si'
import { FaCode, FaArrowRight } from 'react-icons/fa'

const profiles = [
  {
    platform: 'LeetCode',
    stat: '280+',
    label: 'Problems Solved',
    extra: 'Global Rank: 489,551',
    link: 'https://leetcode.com/u/dhurga_2024/',
    icon: <SiLeetcode />,
  },
  {
    platform: 'Skillrack',
    stat: '1380+',
    label: 'Problems Solved',
    extra: 'Rank: 11,063 · 15+ Certificates',
    link: 'http://www.skillrack.com/profile/514907/171756773b8fb0de775f20d5a44c4546fcf14a67',
    icon: <FaCode />,
  },
  {
    platform: 'CodeChef',
    stat: '580+',
    label: 'Problems Solved',
    extra: 'Global Rank: 108,351',
    link: 'https://www.codechef.com/users/dhurgacse',
    icon: <SiCodechef />,
  },
  {
    platform: 'HackerRank',
    stat: '1265',
    label: 'Total Points',
    extra: '5★ SQL · 3★ C · 3★ Python',
    link: 'https://www.hackerrank.com/profile/dhurga_g2024cse',
    icon: <SiHackerrank />,
  },
]

export default function CodingProfiles() {
  return (
    <section id="coding" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">

        <p className="label mb-4">Competitive Programming</p>
        <h2 className="section-title mb-16">Coding<br /><span style={{ color: 'var(--lime)' }}>Profiles</span></h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ border: '1px solid var(--border)' }}>
          {profiles.map(({ platform, stat, label, extra, link, icon }) => (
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
                <span className="text-2xl" style={{ color: 'var(--text-faint)' }}>{icon}</span>
                <FaArrowRight
                  className="text-xs transition-all duration-200 group-hover:translate-x-1"
                  style={{ color: 'var(--text-faint)' }}
                />
              </div>
              <div>
                <p className="text-4xl font-black tracking-tight mb-1" style={{ color: 'var(--lime)' }}>{stat}</p>
                <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--text-faint)' }}>{label}</p>
                <p className="text-base font-bold" style={{ color: 'var(--text)' }}>{platform}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>{extra}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
