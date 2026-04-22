'use client'

import { useState, useEffect } from 'react'

import CrudTable from '@/components/admin/CrudTable'
import ModalShell from '@/components/ui/ModalShell'
import { TableLoadingState } from '@/components/ui/LoadingState'
import { useConfirmDialog } from '@/components/ui/ConfirmDialog'
import { useToast } from '@/components/ui/ToastProvider'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import api from '@/lib/api'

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

const columns = [
  { key: 'date', label: 'Date' },
  { key: 'week_number', label: 'Week' },
  { key: 'theme', label: 'Theme' },
  { key: 'day_of_week', label: 'Day' },
  { key: 'is_active', label: 'Active', render: (value) => (value ? 'Yes' : 'No') },
]

const PROMPT_FORM_ID = 'admin-prompt-form'

export default function PromptsPage() {
  const confirm = useConfirmDialog()
  const toast = useToast()
  const [prompts, setPrompts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const response = await api.get('/api/admin/prompts/')
      setPrompts(response.data)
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
      date: row.date,
      week_number: row.week_number,
      theme: row.theme,
      student_statement: row.student_statement,
      student_followup: row.student_followup,
      parent_statement: row.parent_statement,
      parent_followup: row.parent_followup,
      is_active: row.is_active,
    })
    setEditId(row.id)
    setShowForm(true)
  }

  async function handleDelete(row) {
    const approved = await confirm({ title: 'Delete prompt?', description: `The prompt for ${row.date} will be removed.`, confirmLabel: 'Delete prompt' })
    if (!approved) return
    await api.delete(`/api/admin/prompts/${row.id}/`)
    toast({ title: 'Prompt deleted', description: `The prompt for ${row.date} was removed.`, variant: 'success' })
    load()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    try {
      if (editId) await api.put(`/api/admin/prompts/${editId}/`, form)
      else await api.post('/api/admin/prompts/', form)
      setShowForm(false)
      toast({ title: editId ? 'Prompt updated' : 'Prompt created', description: 'Prompt content is ready to use.', variant: 'success' })
      load()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-burgundy">Prompts</h1>
        <p className="mt-2 text-sm font-semibold text-burgundy/62">Shape the daily reflection experience with more confidence and less friction.</p>
      </div>

      {loading ? <TableLoadingState title="Loading prompts..." columns={5} /> : <CrudTable columns={columns} rows={prompts} onEdit={openEdit} onDelete={handleDelete} onAdd={openAdd} addLabel="Add Prompt" />}

      <ModalShell
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editId ? 'Edit Prompt' : 'New Prompt'}
        description="Write prompts with calm structure so weekly themes stay consistent."
        maxWidth="max-w-2xl"
        footer={(
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="justify-center sm:min-w-[150px]">
              Cancel
            </Button>
            <Button type="submit" form={PROMPT_FORM_ID} variant="burgundy" loading={saving} className="justify-center sm:min-w-[170px]">
              {saving ? 'Saving...' : 'Save Prompt'}
            </Button>
          </div>
        )}
      >
        <form id={PROMPT_FORM_ID} onSubmit={handleSubmit} className="flex flex-col gap-6">
          <section className="rounded-[26px] border border-[#F1D4CF] bg-[#FFF8F5]/78 p-4 shadow-[0_12px_30px_rgba(161,41,59,0.06)]">
            <div className="mb-4">
              <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-burgundy/70">Schedule</h3>
              <p className="mt-1 text-xs font-semibold text-burgundy/50">Set when this reflection prompt appears.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Date (YYYY-MM-DD)" type="date" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} required />
              <Input label="Week Number" value={form.week_number} onChange={(event) => setForm((current) => ({ ...current, week_number: event.target.value }))} required />
              <div className="md:col-span-2">
                <Input label="Theme" value={form.theme} onChange={(event) => setForm((current) => ({ ...current, theme: event.target.value }))} required />
              </div>
              <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#E9C6C0] bg-white/88 px-4 py-3 text-sm font-semibold text-burgundy md:col-span-2">
                <input type="checkbox" checked={form.is_active} onChange={(event) => setForm((current) => ({ ...current, is_active: event.target.checked }))} className="h-4 w-4 accent-burgundy" />
                Active for students
              </label>
            </div>
          </section>

          <section className="rounded-[26px] border border-[#F1D4CF] bg-white/74 p-4 shadow-[0_12px_30px_rgba(161,41,59,0.06)]">
            <div className="mb-4">
              <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-burgundy/70">Reflection Copy</h3>
              <p className="mt-1 text-xs font-semibold text-burgundy/50">Write short, calm prompts for students and parents.</p>
            </div>
            <div className="grid gap-4">
              {[
                ['student_statement', 'Student Statement'],
                ['student_followup', 'Student Follow-up'],
                ['parent_statement', 'Parent Statement'],
                ['parent_followup', 'Parent Follow-up'],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="mb-1.5 block text-sm font-semibold text-burgundy/82">{label}</label>
                  <textarea value={form[key]} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} rows={3} className="premium-focus w-full resize-none rounded-[22px] border border-[#E9C6C0] bg-white/92 px-4 py-3 text-sm font-semibold text-burgundy shadow-[0_10px_25px_rgba(161,41,59,0.06)]" required />
                </div>
              ))}
            </div>
          </section>
        </form>
      </ModalShell>
    </div>
  )
}
