import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { FaProjectDiagram, FaTools, FaTrophy, FaCertificate, FaEnvelope, FaChartBar, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <FaChartBar /> },
  { id: 'projects',  label: 'Projects',  icon: <FaProjectDiagram /> },
  { id: 'skills',    label: 'Skills',    icon: <FaTools /> },
  { id: 'achievements', label: 'Achievements', icon: <FaTrophy /> },
  { id: 'certifications', label: 'Certifications', icon: <FaCertificate /> },
  { id: 'messages',  label: 'Messages',  icon: <FaEnvelope /> },
]

export default function AdminLayout({ activeTab, setActiveTab, children }) {
  const { logout } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen flex bg-primary" style={{ color: 'var(--text-base)' }}>
      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-surface border-r border-white/5 flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="p-6 border-b border-white/5">
          <p className="font-mono font-bold text-lg gradient-text">Admin Panel</p>
          <p className="text-xs text-slate-400 mt-1">Dhurga G — Portfolio</p>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1">
          {navItems.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setOpen(false) }}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === id
                  ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                  : 'text-slate-400 hover:text-violet-400 hover:bg-violet-500/10'
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all w-full"
          >
            <FaSignOutAlt /> Logout
          </button>
          <a href="/" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-slate-400 hover:text-violet-400 mt-1">
            ← Portfolio
          </a>
        </div>
      </aside>

      {/* Overlay */}
      {open && <div className="fixed inset-0 z-30 bg-black/60 md:hidden" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="bg-surface border-b border-white/5 px-6 py-4 flex items-center justify-between md:hidden">
          <p className="font-mono font-bold gradient-text">Admin Panel</p>
          <button onClick={() => setOpen(!open)} className="text-slate-400 text-xl">
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </header>
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
