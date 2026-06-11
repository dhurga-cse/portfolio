import { useEffect, useState } from 'react'
import { fetchSkills, createSkill, updateSkill, deleteSkill } from '../../services/api'
import { FaPlus, FaEdit, FaTrash, FaTimes, FaCheck } from 'react-icons/fa'

const EMPTY = { category: '', name: '', proficiency: 80, color: 'text-violet-500', order: 0 }

export default function SkillsAdmin() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)

  const load = () => fetchSkills().then((r) => setItems(r.data)).catch(console.error)
  useEffect(() => { load() }, [])

  const openAdd = () => { setForm(EMPTY); setEditId(null); setShowForm(true) }
  const openEdit = (s) => { setForm(s); setEditId(s._id); setShowForm(true) }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editId) await updateSkill(editId, form)
      else await createSkill(form)
      setShowForm(false)
      load()
    } catch (err) {
      alert(err.message)
    } finally {
      setSaving(false)
    }
  }

  const del = async (id) => {
    if (!confirm('Delete this skill?')) return
    await deleteSkill(id)
    load()
  }

  const categories = [...new Set(items.map((s) => s.category))]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--text-heading)' }}>Skills</h2>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2 text-sm"><FaPlus /> Add Skill</button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
          <form onSubmit={save} className="bg-surface border border-white/10 rounded-2xl p-6 w-full max-w-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold" style={{ color: 'var(--text-heading)' }}>{editId ? 'Edit Skill' : 'New Skill'}</h3>
              <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-red-400"><FaTimes /></button>
            </div>
            {[['category', 'Category'], ['name', 'Skill Name'], ['color', 'Color class']].map(([k, l]) => (
              <div key={k}>
                <label className="text-xs text-slate-400 mb-1 block">{l}</label>
                <input
                  value={form[k]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  required={k !== 'color'}
                  className="w-full px-3 py-2 rounded-xl text-sm outline-none"
                  style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }}
                />
              </div>
            ))}
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Proficiency ({form.proficiency}%)</label>
              <input type="range" min="0" max="100" value={form.proficiency}
                onChange={(e) => setForm({ ...form, proficiency: Number(e.target.value) })}
                className="w-full accent-violet-500"
              />
            </div>
            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 justify-center disabled:opacity-60">
              <FaCheck /> {saving ? 'Saving...' : 'Save'}
            </button>
          </form>
        </div>
      )}

      {categories.map((cat) => (
        <div key={cat} className="mb-6">
          <p className="text-xs text-slate-400 uppercase tracking-widest mb-3">{cat}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {items.filter((s) => s.category === cat).map((s) => (
              <div key={s._id} className="bg-surface border border-white/5 rounded-xl p-3 flex items-center gap-3">
                <div className="flex-1">
                  <p className="text-sm font-medium" style={{ color: 'var(--text-heading)' }}>{s.name}</p>
                  <div className="mt-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-violet-500 rounded-full" style={{ width: `${s.proficiency}%` }} />
                  </div>
                </div>
                <span className="text-xs text-slate-500">{s.proficiency}%</span>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(s)} className="text-violet-400 p-1.5 rounded hover:bg-violet-500/10"><FaEdit /></button>
                  <button onClick={() => del(s._id)} className="text-red-400 p-1.5 rounded hover:bg-red-500/10"><FaTrash /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      {items.length === 0 && <p className="text-slate-400 text-sm text-center py-8">No skills yet.</p>}
    </div>
  )
}
