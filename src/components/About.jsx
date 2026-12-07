export default function About() {
  const stats = [
    { value: '280+',  label: 'LeetCode' },
    { value: '1380+', label: 'Skillrack' },
    { value: '6+',    label: 'Projects' },
    { value: '3+',    label: 'Hackathons' },
  ]

  return (
    <section id="about" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">

          {/* Left — text */}
          <div>
            <p className="label mb-6">About</p>
            <h2 className="section-title mb-8">
              Engineer.<br />
              <span style={{ color: 'var(--lime)' }}>Builder.</span><br />
              Problem Solver.
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
              Third-year Computer Science Engineering student with a focus on full-stack web development and AI-powered systems. I build complete products — from pixel-precise frontends to scalable backend architectures.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              When not building, I'm solving algorithmic problems on LeetCode, competing in hackathons, or exploring computer vision and machine learning.
            </p>

            {/* Stack tags */}
            <div className="flex flex-wrap gap-2 mt-8">
              {['React', 'Node.js', 'Express', 'MongoDB', 'Django', 'Python', 'Java'].map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1.5 tracking-wide"
                  style={{ border: '1px solid var(--border-md)', color: 'var(--text-muted)' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right — stats */}
          <div>
            <div className="grid grid-cols-2 gap-px" style={{ border: '1px solid var(--border)' }}>
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="p-8 flex flex-col gap-2"
                  style={{ background: 'var(--bg-3)', borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
                >
                  <p className="text-4xl font-black tracking-tight" style={{ color: 'var(--lime)' }}>{value}</p>
                  <p className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--text-faint)' }}>{label}</p>
                </div>
              ))}
            </div>

            {/* Currently building */}
            <div className="mt-6 p-6" style={{ background: 'var(--bg-3)', border: '1px solid var(--border)' }}>
              <p className="label mb-3">Currently Building</p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Full-stack MERN portfolio with JWT auth, admin dashboard, REST APIs, visitor analytics, and MongoDB Atlas integration — deployed on Vercel + Render.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
