import { useEffect, useState } from 'react'
import { fetchCertifications, createCertification, updateCertification, deleteCertification } from '../../services/api'
import { FaPlus, FaEdit, FaTrash, FaTimes, FaCheck } from 'react-icons/fa'

const EMPTY = { title: '', issuer: '', year: new Date().getFullYear().toString(), certificate: '', color: 'text-violet-500', order: 0 }

export default function CertificationsAdmin() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)

  const load = () => fetchCertifications().then((r) => setItems(r.data)).catch(console.error)
  useEffect(() => { load() }, [])

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editId) await updateCertification(editId, form)
      else await createCertification(form)
      setShowForm(false)
      load()
    } catch (err) { alert(err.message) }
    finally { setSaving(false) }
  }

  const del = async (id) => {
    if (!confirm('Delete?')) return
    await deleteCertification(id)
    load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--text-heading)' }}>Certifications</h2>
        <button onClick={() => { setForm(EMPTY); setEditId(null); setShowForm(true) }} className="btn-primary flex items-center gap-2 text-sm"><FaPlus /> Add</button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
          <form onSubmit={save} className="bg-surface border border-white/10 rounded-2xl p-6 w-full max-w-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold" style={{ color: 'var(--text-heading)' }}>{editId ? 'Edit' : 'New'} Certification</h3>
              <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-red-400"><FaTimes /></button>
            </div>
            {[['title', 'Title', true], ['issuer', 'Issuer', true], ['year', 'Year', true], ['certificate', 'Certificate path/URL'], ['color', 'Color class']].map(([k, l, r]) => (
              <div key={k}>
                <label className="text-xs text-slate-400 mb-1 block">{l}</label>
                <input value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} required={r}
                  className="w-full px-3 py-2 rounded-xl text-sm outline-none"
                  style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', color: 'var(--text-base)' }} />
              </div>
            ))}
            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 justify-center disabled:opacity-60">
              <FaCheck /> {saving ? 'Saving...' : 'Save'}
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((c) => (
          <div key={c._id} className="bg-surface border border-white/5 rounded-xl p-4 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-heading)' }}>{c.title}</p>
              <p className={`text-xs font-medium ${c.color}`}>{c.issuer} · {c.year}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setForm(c); setEditId(c._id); setShowForm(true) }} className="text-violet-400 p-1.5 rounded hover:bg-violet-500/10"><FaEdit /></button>
              <button onClick={() => del(c._id)} className="text-red-400 p-1.5 rounded hover:bg-red-500/10"><FaTrash /></button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-slate-400 text-sm text-center py-8 col-span-2">No certifications yet.</p>}
      </div>
    </div>
  )
}
