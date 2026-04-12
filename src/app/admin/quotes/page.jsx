'use client'

import { useState, useEffect } from 'react'
import api from '@/lib/api'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import CrudTable from '@/components/admin/CrudTable'

const EMPTY_FORM = { text: '', attribution: '', is_active: true }

const COLS = [
  { key: 'text',        label: 'Quote', render: (v) => v.length > 60 ? v.slice(0, 60) + '…' : v },
  { key: 'attribution', label: 'Attribution' },
  { key: 'is_active',   label: 'Active', render: (v) => v ? '✅' : '❌' },
]

export default function AdminQuotesPage() {
  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await api.get('/api/admin/quotes/')
      setQuotes(res.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  function field(key, value) { setForm((f) => ({ ...f, [key]: value })) }
  function openAdd() { setForm(EMPTY_FORM); setEditId(null); setShowForm(true) }
  function openEdit(row) {
    setForm({ text: row.text, attribution: row.attribution, is_active: row.is_active })
    setEditId(row.id); setShowForm(true)
  }

  async function handleDelete(row) {
    if (!confirm('Delete this quote?')) return
    await api.delete(`/api/admin/quotes/${row.id}/`)
    load()
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      if (editId) {
        await api.put(`/api/admin/quotes/${editId}/`, form)
      } else {
        await api.post('/api/admin/quotes/', form)
      }
      setShowForm(false)
      load()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-extrabold text-burgundy mb-6">Quotes</h1>
      {loading ? <p className="text-burgundy font-bold">Loading…</p> : (
        <CrudTable columns={COLS} rows={quotes} onEdit={openEdit} onDelete={handleDelete}
          onAdd={openAdd} addLabel="Add Quote" />
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-extrabold text-burgundy mb-5">
              {editId ? 'Edit Quote' : 'New Quote'}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-semibold text-burgundy mb-1">Quote Text</label>
                <textarea value={form.text} onChange={(e) => field('text', e.target.value)} rows={4}
                  className="w-full border-2 border-burgundy rounded-xl px-4 py-2 text-burgundy font-semibold text-sm resize-none focus:outline-none focus:ring-2 focus:ring-golden"
                  required />
              </div>
              <Input label="Attribution" value={form.attribution} onChange={(e) => field('attribution', e.target.value)} required />
              <label className="flex items-center gap-2 font-semibold text-burgundy text-sm cursor-pointer">
                <input type="checkbox" checked={form.is_active}
                  onChange={(e) => field('is_active', e.target.checked)} className="w-4 h-4 accent-burgundy" />
                Active
              </label>
              <div className="flex gap-3 mt-2">
                <Button type="submit" variant="burgundy" disabled={saving} className="flex-1">
                  {saving ? 'Saving…' : 'Save'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">Cancel</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
