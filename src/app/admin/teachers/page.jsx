'use client'

import { useEffect, useState } from 'react'

import CrudTable from '@/components/admin/CrudTable'
import ErrorBanner from '@/components/ui/ErrorBanner'
import ModalShell from '@/components/ui/ModalShell'
import { TableLoadingState } from '@/components/ui/LoadingState'
import { useConfirmDialog } from '@/components/ui/ConfirmDialog'
import { useToast } from '@/components/ui/ToastProvider'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import api from '@/lib/api'

const EMPTY_FORM = { first_name: '', last_name: '', email: '', password: '' }

const columns = [
  { key: 'full_name', label: 'Name' },
  { key: 'email', label: 'Email' },
]

export default function AdminTeachersPage() {
  const confirm = useConfirmDialog()
  const toast = useToast()
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  async function load() {
    setLoading(true)
    try {
      const response = await api.get('/api/admin/teachers/')
      setTeachers(response.data)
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
    setError(null)
    setShowForm(true)
  }

  function openEdit(row) {
    setForm({ first_name: row.full_name.split(' ')[0], last_name: row.full_name.split(' ').slice(1).join(' '), email: row.email, password: '' })
    setEditId(row.id)
    setError(null)
    setShowForm(true)
  }

  async function handleDelete(row) {
    const approved = await confirm({ title: 'Delete teacher?', description: `${row.full_name} will be permanently removed from teacher records.`, confirmLabel: 'Delete teacher' })
    if (!approved) return
    await api.delete(`/api/admin/teachers/${row.id}/`)
    toast({ title: 'Teacher deleted', description: `${row.full_name} was removed successfully.`, variant: 'success' })
    load()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError(null)
    try {
      const payload = { ...form }
      if (!payload.password) delete payload.password
      if (editId) await api.put(`/api/admin/teachers/${editId}/`, payload)
      else await api.post('/api/admin/teachers/', payload)
      setShowForm(false)
      toast({ title: editId ? 'Teacher updated' : 'Teacher added', description: 'The teacher record is now in sync.', variant: 'success' })
      load()
    } catch (err) {
      const detail = err.response?.data?.detail
      if (detail && typeof detail === 'object') setError(Object.values(detail).join(' '))
      else if (typeof detail === 'string') setError(detail)
      else setError('Something went wrong. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-burgundy">Teachers</h1>
        <p className="mt-2 text-sm font-semibold text-burgundy/62">Keep teacher accounts clear, current, and easy to manage.</p>
      </div>

      {loading ? <TableLoadingState title="Loading teachers..." columns={2} /> : <CrudTable columns={columns} rows={teachers} onEdit={openEdit} onDelete={handleDelete} onAdd={openAdd} addLabel="Add Teacher" />}

      <ModalShell open={showForm} onClose={() => setShowForm(false)} title={editId ? 'Edit Teacher' : 'New Teacher'} description="Update profile basics and account access without losing momentum.">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="First Name" value={form.first_name} onChange={(event) => field('first_name', event.target.value)} required />
            <Input label="Last Name" value={form.last_name} onChange={(event) => field('last_name', event.target.value)} required />
          </div>
          <Input label="Email" type="email" value={form.email} onChange={(event) => field('email', event.target.value)} required />
          <Input label={editId ? 'New Password (leave blank to keep)' : 'Password (optional - user will receive a setup email)'} type="password" value={form.password} onChange={(event) => field('password', event.target.value)} />
          <ErrorBanner message={error} />
          <div className="mt-2 flex gap-3">
            <Button type="submit" variant="burgundy" loading={saving} className="flex-1 justify-center">{saving ? 'Saving...' : 'Save'}</Button>
            <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1 justify-center">Cancel</Button>
          </div>
        </form>
      </ModalShell>
    </div>
  )
}
