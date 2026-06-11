import { useEffect, useState } from 'react'
import { fetchProjects, createProject, updateProject, deleteProject } from '../../services/api'
import { FaPlus, FaEdit, FaTrash, FaTimes, FaCheck } from 'react-icons/fa'

const EMPTY = { title: '', description: '', tech: '', image: '', github: '#', live: '#', color: 'from-violet-500/20 to-blue-500/20', year: new Date().getFullYear().toString(), featured: false, order: 0 }

export default function ProjectsAdmin() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)

  const load = () => fetchProjects().then((r) => setItems(r.data)).catch(console.error)
  useEffect(() => { load() }, [])

  const openAdd = () => { setForm(EMPTY); setEditId(null); setShowForm(true) }
  const openEdit = (p) => {
    setForm({ ...p, tech: Array.isArray(p.tech) ? p.tech.join(', ') : p.tech })
    setEditId(p._id)
    setShowForm(true)
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    const body = { ...form, tech: form.tech.split(',').map((t) => t.trim()).filter(Boolean) }
    try {
      if (editId) await updateProject(editId, body)
      else await createProject(body)
      setShowForm(false)
      load()
    } catch (err) {
      alert(err.message)
    } finally {
      setSaving(false)
    }
  }

  const del = async (id) => {
    if (!confirm('Delete this project?')) return
    await deleteProject(id)
    load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--text-heading)' }}>Projects</h2>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2 text-sm"><FaPlus /> Add Project</button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto">
          <form onSubmit={save} className="bg-surface border border-white/10 rounded-2xl p-6 w-full max-w-lg flex flex-col gap-4 my-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg" style={{ color: 'var(--text-heading)' }}>{editId ? 'Edit Project' : 'New Project'}</h3>
              <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-red-400"><FaTimes /></button>
            </div>
            {[
              ['title', 'Title', 'text', true],
              ['description', 'Description', 'textarea', true],
              ['tech', 'Tech (comma-separated)', 'text', true],
              ['image', 'Image URL', 'text'],
              ['github', 'GitHub URL', 'text'],
              ['live', 'Live URL', 'text'],
              ['year', 'Year', 'text', true],
              ['order', 'Order', 'number'],
            ].map(([name, label, type, req]) => (
              <div key={name}>
                <label className="text-xs text-slate-400 mb-1 block">{label}</label>
                {type === 'textarea' ? (
                  <textarea
                    value={form[name]}
                    onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                    required={req}
                    rows={3}
                    className="w-full px-3 py-2 rounded-xl text-sm outline-none resize-none"
                    style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }}
                  />
                ) : (
                  <input
                    type={type}
                    value={form[name]}
                    onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                    required={req}
                    className="w-full px-3 py-2 rounded-xl text-sm outline-none"
                    style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }}
                  />
                )}
              </div>
            ))}
            <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
              Featured
            </label>
            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 justify-center disabled:opacity-60">
              <FaCheck /> {saving ? 'Saving...' : 'Save Project'}
            </button>
          </form>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {items.map((p) => (
          <div key={p._id} className="bg-surface border border-white/5 rounded-xl p-4 flex items-center gap-4">
            {p.image && <img src={p.image} alt={p.title} className="w-16 h-12 object-cover rounded-lg flex-shrink-0" />}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-heading)' }}>{p.title}</p>
              <p className="text-xs text-slate-400 truncate">{Array.isArray(p.tech) ? p.tech.join(', ') : p.tech}</p>
            </div>
            <span className="text-xs text-slate-500">{p.year}</span>
            <div className="flex gap-2">
              <button onClick={() => openEdit(p)} className="text-violet-400 hover:text-violet-300 p-1.5 rounded-lg hover:bg-violet-500/10"><FaEdit /></button>
              <button onClick={() => del(p._id)} className="text-red-400 hover:text-red-300 p-1.5 rounded-lg hover:bg-red-500/10"><FaTrash /></button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-slate-400 text-sm text-center py-8">No projects yet. Add your first project!</p>}
      </div>
    </div>
  )
}
