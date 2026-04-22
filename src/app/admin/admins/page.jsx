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
import { useAuthStore } from '@/store/authStore'

const EMPTY_FORM = { email: '', password: '' }

const columns = [
  { key: 'email', label: 'Email' },
  {
    key: 'is_active',
    label: 'Status',
    render: (value, row) => {
      if (row.is_current) return 'Current account'
      return value ? 'Active' : 'Inactive'
    },
  },
]

export default function AdminAdminsPage() {
  const confirm = useConfirmDialog()
  const toast = useToast()
  const { user } = useAuthStore()
  const [admins, setAdmins] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  async function load() {
    setLoading(true)
    try {
      const response = await api.get('/api/admin/admins/')
      setAdmins(response.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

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
    setForm({ email: row.email, password: '' })
    setEditId(row.id)
    setError(null)
    setShowForm(true)
  }

  async function handleDelete(row) {
    if (row.is_current || row.email === user?.email) return
    const approved = await confirm({ title: 'Delete admin?', description: `${row.email} will lose admin access immediately.`, confirmLabel: 'Delete admin' })
    if (!approved) return
    await api.delete(`/api/admin/admins/${row.id}/`)
    toast({ title: 'Admin deleted', description: `${row.email} was removed successfully.`, variant: 'success' })
    load()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError(null)

    try {
      const payload = { ...form }
      if (!payload.password) delete payload.password
      if (editId) await api.put(`/api/admin/admins/${editId}/`, payload)
      else await api.post('/api/admin/admins/', payload)
      setShowForm(false)
      toast({ title: editId ? 'Admin updated' : 'Admin added', description: 'Admin access settings have been updated.', variant: 'success' })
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
        <h1 className="text-3xl font-extrabold text-burgundy">Admins</h1>
        <p className="mt-2 text-sm font-semibold text-burgundy/62">Manage internal access with cleaner feedback and safer deletion flows.</p>
      </div>

      {loading ? (
        <TableLoadingState title="Loading admins..." columns={2} />
      ) : (
        <CrudTable
          columns={columns}
          rows={admins}
          onEdit={openEdit}
          onDelete={handleDelete}
          onAdd={openAdd}
          addLabel="Add Admin"
          isDeleteDisabled={(row) => row.is_current || row.email === user?.email}
          getDeleteLabel={(row) => (row.is_current || row.email === user?.email ? 'Current' : 'Delete')}
        />
      )}

      <ModalShell open={showForm} onClose={() => setShowForm(false)} title={editId ? 'Edit Admin' : 'New Admin'} description="Keep platform access controlled, traceable, and easy to update.">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
