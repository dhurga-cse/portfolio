import { useEffect, useState } from 'react'
import { fetchMessages, markMessageRead, deleteMessage } from '../../services/api'
import { FaTrash, FaEnvelopeOpen, FaEnvelope } from 'react-icons/fa'

export default function MessagesAdmin() {
  const [messages, setMessages] = useState([])
  const [selected, setSelected] = useState(null)

  const load = () => fetchMessages().then((r) => setMessages(r.data)).catch(console.error)
  useEffect(() => { load() }, [])

  const read = async (id) => {
    await markMessageRead(id)
    load()
  }

  const del = async (id) => {
    if (!confirm('Delete this message?')) return
    await deleteMessage(id)
    setSelected(null)
    load()
  }

  const openMsg = (msg) => {
    setSelected(msg)
    if (!msg.read) read(msg._id)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-heading)' }}>Messages</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          {messages.map((m) => (
            <button
              key={m._id}
              onClick={() => openMsg(m)}
              className={`text-left p-4 rounded-xl border transition-all ${
                selected?._id === m._id ? 'border-violet-500/50 bg-violet-500/10' : 'border-white/5 bg-surface hover:border-violet-500/30'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                {m.read ? <FaEnvelopeOpen className="text-slate-400 text-xs" /> : <FaEnvelope className="text-violet-400 text-xs" />}
                <p className={`text-sm font-semibold truncate ${!m.read ? 'text-white' : ''}`} style={{ color: m.read ? 'var(--text-muted)' : undefined }}>{m.name}</p>
                <span className="text-xs text-slate-500 ml-auto">{new Date(m.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-xs text-slate-400 truncate">{m.subject}</p>
            </button>
          ))}
          {messages.length === 0 && <p className="text-slate-400 text-sm text-center py-8">No messages yet</p>}
        </div>

        {selected && (
          <div className="bg-surface border border-white/5 rounded-2xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="font-bold" style={{ color: 'var(--text-heading)' }}>{selected.name}</p>
                <p className="text-sm text-violet-400">{selected.email}</p>
              </div>
              <button onClick={() => del(selected._id)} className="text-red-400 hover:text-red-300 p-1.5 rounded-lg hover:bg-red-500/10"><FaTrash /></button>
            </div>
            <p className="text-xs text-slate-500 mb-2">{new Date(selected.createdAt).toLocaleString()}</p>
            <p className="font-semibold text-sm mb-3" style={{ color: 'var(--text-heading)' }}>{selected.subject}</p>
            <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
            <a
              href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
              className="btn-outline text-sm mt-4 inline-block"
            >
              Reply via Email
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
