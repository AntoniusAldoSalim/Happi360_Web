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

const EMPTY_FORM = { text: '', attribution: '', is_active: true }

const columns = [
  { key: 'text', label: 'Quote', render: (value) => (value.length > 60 ? `${value.slice(0, 60)}...` : value) },
  { key: 'attribution', label: 'Attribution' },
  { key: 'is_active', label: 'Active', render: (value) => (value ? 'Yes' : 'No') },
]

const QUOTE_FORM_ID = 'admin-quote-form'

export default function AdminQuotesPage() {
  const confirm = useConfirmDialog()
  const toast = useToast()
  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const response = await api.get('/api/admin/quotes/')
      setQuotes(response.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  function field(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function openAdd() {
    setForm(EMPTY_FORM)
    setEditId(null)
    setShowForm(true)
  }

  function openEdit(row) {
    setForm({ text: row.text, attribution: row.attribution, is_active: row.is_active })
    setEditId(row.id)
    setShowForm(true)
  }

  async function handleDelete(row) {
    const approved = await confirm({ title: 'Delete quote?', description: 'This quote will no longer appear in the student experience.', confirmLabel: 'Delete quote' })
    if (!approved) return
    await api.delete(`/api/admin/quotes/${row.id}/`)
    toast({ title: 'Quote deleted', description: 'The quote was removed successfully.', variant: 'success' })
    load()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    try {
      if (editId) await api.put(`/api/admin/quotes/${editId}/`, form)
      else await api.post('/api/admin/quotes/', form)
      setShowForm(false)
      toast({ title: editId ? 'Quote updated' : 'Quote created', description: 'The quote library has been updated.', variant: 'success' })
      load()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-burgundy">Quotes</h1>
        <p className="mt-2 text-sm font-semibold text-burgundy/62">Curate the tone of the platform with better writing flow and feedback.</p>
      </div>

      {loading ? <TableLoadingState title="Loading quotes..." columns={3} /> : <CrudTable columns={columns} rows={quotes} onEdit={openEdit} onDelete={handleDelete} onAdd={openAdd} addLabel="Add Quote" />}

      <ModalShell
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editId ? 'Edit Quote' : 'New Quote'}
        description="Shape the reflective mood with language that feels warm, calm, and memorable."
        footer={(
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="justify-center sm:min-w-[150px]">
              Cancel
            </Button>
            <Button type="submit" form={QUOTE_FORM_ID} variant="burgundy" loading={saving} className="justify-center sm:min-w-[150px]">
              {saving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        )}
      >
        <form id={QUOTE_FORM_ID} onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-burgundy/82">Quote Text</label>
            <textarea value={form.text} onChange={(event) => field('text', event.target.value)} rows={4} className="premium-focus w-full resize-none rounded-[22px] border border-[#E9C6C0] bg-white/92 px-4 py-3 text-sm font-semibold text-burgundy shadow-[0_10px_25px_rgba(161,41,59,0.06)]" required />
          </div>
          <Input label="Attribution" value={form.attribution} onChange={(event) => field('attribution', event.target.value)} required />
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-burgundy">
            <input type="checkbox" checked={form.is_active} onChange={(event) => field('is_active', event.target.checked)} className="h-4 w-4 accent-burgundy" />
            Active
          </label>
        </form>
      </ModalShell>
    </div>
  )
}
