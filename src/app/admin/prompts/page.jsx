'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import CrudTable from '@/components/admin/CrudTable'

const EMPTY_FORM = {
  date: '',
  week_number: '',
  theme: '',
  student_statement: '',
  student_followup: '',
  parent_statement: '',
  parent_followup: '',
  is_active: true,
}

const COLS = [
  { key: 'date',       label: 'Date' },
  { key: 'week_number', label: 'Week' },
  { key: 'theme',      label: 'Theme' },
  { key: 'day_of_week', label: 'Day' },
  { key: 'is_active',  label: 'Active', render: (v) => v ? '✅' : '❌' },
]

export default function PromptsPage() {
  const router = useRouter()
  const [prompts, setPrompts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await api.get('/api/admin/prompts/')
      setPrompts(res.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  function openAdd() {
    setForm(EMPTY_FORM)
    setEditId(null)
    setShowForm(true)
  }

  function openEdit(row) {
    setForm({
      date:               row.date,
      week_number:        row.week_number,
      theme:              row.theme,
      student_statement:  row.student_statement,
      student_followup:   row.student_followup,
      parent_statement:   row.parent_statement,
      parent_followup:    row.parent_followup,
      is_active:          row.is_active,
    })
    setEditId(row.id)
    setShowForm(true)
  }

  async function handleDelete(row) {
    if (!confirm(`Delete prompt for ${row.date}?`)) return
    await api.delete(`/api/admin/prompts/${row.id}/`)
    load()
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      if (editId) {
        await api.put(`/api/admin/prompts/${editId}/`, form)
      } else {
        await api.post('/api/admin/prompts/', form)
      }
      setShowForm(false)
      load()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-extrabold text-burgundy mb-6">Prompts</h1>

      {loading ? (
        <p className="text-burgundy font-bold">Loading…</p>
      ) : (
        <CrudTable
          columns={COLS}
          rows={prompts}
          onEdit={openEdit}
          onDelete={handleDelete}
          onAdd={openAdd}
          addLabel="Add Prompt"
        />
      )}

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-extrabold text-burgundy mb-5">
              {editId ? 'Edit Prompt' : 'New Prompt'}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input label="Date (YYYY-MM-DD)" type="date" value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} required />
              <Input label="Week Number" value={form.week_number}
                onChange={(e) => setForm((f) => ({ ...f, week_number: e.target.value }))} required />
              <Input label="Theme" value={form.theme}
                onChange={(e) => setForm((f) => ({ ...f, theme: e.target.value }))} required />

              {[
                ['student_statement', 'Student Statement'],
                ['student_followup',  'Student Follow-up'],
                ['parent_statement',  'Parent Statement'],
                ['parent_followup',   'Parent Follow-up'],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="block text-sm font-semibold text-burgundy mb-1">{label}</label>
                  <textarea
                    value={form[key]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    rows={3}
                    className="w-full border-2 border-burgundy rounded-xl px-4 py-2 text-burgundy font-semibold text-sm resize-none focus:outline-none focus:ring-2 focus:ring-golden"
                    required
                  />
                </div>
              ))}

              <label className="flex items-center gap-2 font-semibold text-burgundy text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))}
                  className="w-4 h-4 accent-burgundy"
                />
                Active
              </label>

              <div className="flex gap-3 mt-2">
                <Button type="submit" variant="burgundy" disabled={saving} className="flex-1">
                  {saving ? 'Saving…' : 'Save'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
