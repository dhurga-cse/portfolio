export default function About() {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">About <span className="gradient-text">Me</span></h2>
        <div className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mb-8" />

        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center">
          <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
            I'm a <span className="text-violet-500 font-medium">third-year Computer Science Engineering student</span> with a deep passion for building full-stack web applications and AI-powered solutions. I love turning complex problems into clean, intuitive products — from crafting responsive UIs with React to architecting robust backends with Node.js and Django.
            <br /><br />
            When I'm not coding, I'm grinding LeetCode, participating in hackathons, or exploring the latest in machine learning and computer vision.
          </p>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { label: 'LeetCode', value: '280+' },
              { label: 'Skillrack', value: '1380+' },
              { label: 'Projects', value: '5+' },
              { label: 'Hackathons', value: '3+' },
            ].map(({ label, value }) => (
              <div key={label} className="bg-surface border border-violet-500/20 rounded-xl p-4 sm:p-5 text-center card-hover">
                <p className="text-2xl sm:text-3xl font-bold gradient-text">{value}</p>
                <p className="text-slate-400 text-xs sm:text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 p-4 bg-surface border border-violet-500/20 rounded-xl">
            <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">Built With</p>
            <div className="flex flex-wrap gap-2">
              {['React', 'Node.js', 'Express', 'MongoDB', 'JWT Auth', 'REST API', 'Admin Dashboard'].map((t) => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
