import { useEffect, useState } from 'react'
import { fetchAchievements, createAchievement, updateAchievement, deleteAchievement } from '../../services/api'
import { FaPlus, FaEdit, FaTrash, FaTimes, FaCheck } from 'react-icons/fa'

const EMPTY = { title: '', org: '', year: new Date().getFullYear().toString(), desc: '', certificate: '', color: 'yellow', order: 0 }

export default function AchievementsAdmin() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)

  const load = () => fetchAchievements().then((r) => setItems(r.data)).catch(console.error)
  useEffect(() => { load() }, [])

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editId) await updateAchievement(editId, form)
      else await createAchievement(form)
      setShowForm(false)
      load()
    } catch (err) { alert(err.message) }
    finally { setSaving(false) }
  }

  const del = async (id) => {
    if (!confirm('Delete?')) return
    await deleteAchievement(id)
    load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--text-heading)' }}>Achievements</h2>
        <button onClick={() => { setForm(EMPTY); setEditId(null); setShowForm(true) }} className="btn-primary flex items-center gap-2 text-sm"><FaPlus /> Add</button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto">
          <form onSubmit={save} className="bg-surface border border-white/10 rounded-2xl p-6 w-full max-w-sm flex flex-col gap-4 my-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold" style={{ color: 'var(--text-heading)' }}>{editId ? 'Edit' : 'New'} Achievement</h3>
              <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-red-400"><FaTimes /></button>
            </div>
            {[['title', 'Title', 'text', true], ['org', 'Organization', 'text', true], ['year', 'Year', 'text', true], ['certificate', 'Certificate path', 'text']].map(([k, l, t, r]) => (
              <div key={k}>
                <label className="text-xs text-slate-400 mb-1 block">{l}</label>
                <input type={t} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} required={r}
                  className="w-full px-3 py-2 rounded-xl text-sm outline-none"
                  style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }} />
              </div>
            ))}
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Description</label>
              <textarea value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} required rows={3}
                className="w-full px-3 py-2 rounded-xl text-sm outline-none resize-none"
                style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }} />
            </div>
            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 justify-center disabled:opacity-60">
              <FaCheck /> {saving ? 'Saving...' : 'Save'}
            </button>
          </form>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {items.map((a) => (
          <div key={a._id} className="bg-surface border border-white/5 rounded-xl p-4 flex items-center gap-4">
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm" style={{ color: 'var(--text-heading)' }}>{a.title}</p>
              <p className="text-xs text-violet-400">{a.org} · {a.year}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setForm(a); setEditId(a._id); setShowForm(true) }} className="text-violet-400 p-1.5 rounded hover:bg-violet-500/10"><FaEdit /></button>
              <button onClick={() => del(a._id)} className="text-red-400 p-1.5 rounded hover:bg-red-500/10"><FaTrash /></button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-slate-400 text-sm text-center py-8">No achievements yet.</p>}
      </div>
    </div>
  )
}
