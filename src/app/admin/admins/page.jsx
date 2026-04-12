'use client'

import { useEffect, useState } from 'react'

import CrudTable from '@/components/admin/CrudTable'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import api from '@/lib/api'
import { useAuthStore } from '@/store/authStore'

const EMPTY_FORM = { email: '', password: '' }

const COLS = [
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
    setShowForm(true)
  }

  function openEdit(row) {
    setForm({ email: row.email, password: '' })
    setEditId(row.id)
    setShowForm(true)
  }

  async function handleDelete(row) {
    if (row.is_current || row.email === user?.email) return
    if (!confirm(`Delete admin ${row.email}?`)) return
    await api.delete(`/api/admin/admins/${row.id}/`)
    load()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError(null)

    try {
      const payload = { ...form }
      if (!payload.password) delete payload.password

      if (editId) {
        await api.put(`/api/admin/admins/${editId}/`, payload)
      } else {
        await api.post('/api/admin/admins/', payload)
      }

      setShowForm(false)
      load()
    } catch (err) {
      const detail = err.response?.data?.detail
      if (detail && typeof detail === 'object') {
        setError(Object.values(detail).join(' '))
      } else if (typeof detail === 'string') {
        setError(detail)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-extrabold text-burgundy mb-6">Admins</h1>

      {loading ? (
        <p className="text-burgundy font-bold">Loading...</p>
      ) : (
        <CrudTable
          columns={COLS}
          rows={admins}
          onEdit={openEdit}
          onDelete={handleDelete}
          onAdd={openAdd}
          addLabel="Add Admin"
          isDeleteDisabled={(row) => row.is_current || row.email === user?.email}
          getDeleteLabel={(row) => (row.is_current || row.email === user?.email ? 'Current' : 'Delete')}
        />
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-extrabold text-burgundy mb-5">
              {editId ? 'Edit Admin' : 'New Admin'}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={(event) => field('email', event.target.value)}
                required
              />
              <Input
                label={editId ? 'New Password (leave blank to keep)' : 'Password (optional - user will receive a setup email)'}
                type="password"
                value={form.password}
                onChange={(event) => field('password', event.target.value)}
              />

              {error && <p className="text-red-600 text-sm font-semibold">{error}</p>}

              <div className="flex gap-3 mt-2">
                <Button type="submit" variant="burgundy" disabled={saving} className="flex-1">
                  {saving ? 'Saving...' : 'Save'}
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
