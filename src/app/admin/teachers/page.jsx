'use client'

import { useState, useEffect } from 'react'
import api from '@/lib/api'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import CrudTable from '@/components/admin/CrudTable'

const EMPTY_FORM = { first_name: '', last_name: '', email: '', password: '' }

const COLS = [
  { key: 'full_name', label: 'Name' },
  { key: 'email',     label: 'Email' },
]

export default function AdminTeachersPage() {
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError]   = useState(null)

  async function load() {
    setLoading(true)
    const res = await api.get('/api/admin/teachers/')
    setTeachers(res.data)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  function field(key, value) { setForm((f) => ({ ...f, [key]: value })) }
  function openAdd() { setForm(EMPTY_FORM); setEditId(null); setShowForm(true) }
  function openEdit(row) {
    setForm({ first_name: row.full_name.split(' ')[0], last_name: row.full_name.split(' ').slice(1).join(' '), email: row.email, password: '' })
    setEditId(row.id); setShowForm(true)
  }

  async function handleDelete(row) {
    if (!confirm(`Delete teacher ${row.full_name}?`)) return
    await api.delete(`/api/admin/teachers/${row.id}/`)
    load()
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      const payload = { ...form }
      if (!payload.password) delete payload.password
      if (editId) {
        await api.put(`/api/admin/teachers/${editId}/`, payload)
      } else {
        await api.post('/api/admin/teachers/', payload)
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
      <h1 className="text-2xl font-extrabold text-burgundy mb-6">Teachers</h1>
      {loading ? <p className="text-burgundy font-bold">Loading…</p> : (
        <CrudTable columns={COLS} rows={teachers} onEdit={openEdit} onDelete={handleDelete}
          onAdd={openAdd} addLabel="Add Teacher" />
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-extrabold text-burgundy mb-5">
              {editId ? 'Edit Teacher' : 'New Teacher'}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <Input label="First Name" value={form.first_name} onChange={(e) => field('first_name', e.target.value)} required />
                <Input label="Last Name"  value={form.last_name}  onChange={(e) => field('last_name', e.target.value)}  required />
              </div>
              <Input label="Email" type="email" value={form.email} onChange={(e) => field('email', e.target.value)} required />
              <Input label={editId ? 'New Password (leave blank to keep)' : 'Password (optional — user will receive a setup email)'}
                type="password" value={form.password} onChange={(e) => field('password', e.target.value)} />
              {error && <p className="text-red-600 text-sm font-semibold">{error}</p>}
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
