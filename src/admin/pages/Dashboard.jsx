import { useEffect, useState } from 'react'
import { fetchAnalytics } from '../../services/api'
import { FaEye, FaProjectDiagram, FaEnvelope, FaBell } from 'react-icons/fa'

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
      .then((res) => setData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-slate-400">Loading analytics...</p>

  const stats = [
    { label: 'Total Visits',    value: data?.totalVisits || 0,     icon: <FaEye />,             color: 'text-violet-400' },
    { label: 'Total Projects',  value: data?.totalProjects || 0,   icon: <FaProjectDiagram />,  color: 'text-cyan-400' },
    { label: 'Messages',        value: data?.totalMessages || 0,   icon: <FaEnvelope />,        color: 'text-emerald-400' },
    { label: 'Unread',          value: data?.unreadMessages || 0,  icon: <FaBell />,            color: 'text-orange-400' },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold mb-1" style={{ color: 'var(--text-heading)' }}>Dashboard</h2>
      <p className="text-slate-400 text-sm mb-8">Portfolio analytics overview</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map(({ label, value, icon, color }) => (
          <div key={label} className="bg-surface border border-white/5 rounded-2xl p-5">
            <div className={`text-2xl mb-2 ${color}`}>{icon}</div>
            <p className="text-2xl font-bold" style={{ color: 'var(--text-heading)' }}>{value}</p>
            <p className="text-slate-400 text-xs mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Visitor chart (last 14 days) */}
      <div className="bg-surface border border-white/5 rounded-2xl p-6">
        <h3 className="font-semibold mb-4" style={{ color: 'var(--text-heading)' }}>Daily Visitors (Last 14 days)</h3>
        {data?.visitors?.length ? (
          <div className="flex items-end gap-2 h-32">
            {data.visitors.slice(0, 14).reverse().map((v) => {
              const max = Math.max(...data.visitors.map((x) => x.count), 1)
              const h = Math.round((v.count / max) * 100)
              return (
                <div key={v.date} className="flex flex-col items-center flex-1 gap-1">
                  <span className="text-xs text-slate-400">{v.count}</span>
                  <div
                    className="w-full rounded-t-md bg-violet-500/60 hover:bg-violet-500 transition-all"
                    style={{ height: `${h}%`, minHeight: '4px' }}
                    title={`${v.date}: ${v.count} visits`}
                  />
                  <span className="text-xs text-slate-500 rotate-45 origin-left w-8 truncate">{v.date.slice(5)}</span>
                </div>
              )
            })}
          </div>
        ) : (
          <p className="text-slate-400 text-sm">No visitor data yet</p>
        )}
      </div>
    </div>
  )
}
