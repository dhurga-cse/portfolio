export default function About() {
  return (
    <section id="about" className="section-pad" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-[1fr_400px] gap-16 md:gap-24 items-start">

          {/* Left — text */}
          <div>
            <p className="label mb-6">About</p>
            <h2 className="section-title mb-10">
              Who I<br />
              <span style={{ color: 'var(--lime)' }}>Am</span>
            </h2>

            <div className="flex flex-col gap-4 max-w-lg">
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Third-year Computer Science Engineering student with hands-on experience in full-stack development and AI-powered applications.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                I focus on building practical, scalable software — from REST APIs and database design to responsive frontends and machine learning integrations.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Outside of projects, I actively practice DSA on LeetCode and Skillrack, and participate in hackathons to sharpen problem-solving under pressure.
              </p>
            </div>

            {/* Core areas */}
            <div className="mt-10 flex flex-col gap-3">
              {[
                'Full Stack Web Development (MERN, Django)',
                'AI & Computer Vision (YOLO, OpenCV)',
                'Data Structures & Algorithms',
                'REST API Design & JWT Authentication',
                'Cloud Deployment (Vercel, Render, MongoDB Atlas)',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--lime)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — stats grid */}
          <div className="flex flex-col gap-px" style={{ border: '1px solid var(--border)' }}>
            {[
              { value: '280+',  label: 'LeetCode Problems' },
              { value: '1380+', label: 'Skillrack Problems' },
              { value: '6+',    label: 'Projects Built' },
              { value: '3+',    label: 'Hackathons' },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="px-8 py-7 flex items-center justify-between"
                style={{ background: 'var(--bg-3)', borderBottom: '1px solid var(--border)' }}
              >
                <p className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--text-faint)' }}>{label}</p>
                <p className="text-3xl font-black tracking-tight" style={{ color: 'var(--lime)' }}>{value}</p>
              </div>
            ))}

            {/* Education block */}
            <div className="px-8 py-7" style={{ background: 'var(--bg-3)' }}>
              <p className="label mb-3">Education</p>
              <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text)' }}>
                B.E. Computer Science Engineering
              </p>
              <p className="text-xs font-mono" style={{ color: 'var(--text-faint)' }}>
                Sri Eshwar College of Engineering · 2024–2028
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
