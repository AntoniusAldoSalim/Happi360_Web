'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/api'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import CrudTable from '@/components/admin/CrudTable'

const EMPTY_FORM = {
  first_name: '',
  last_name: '',
  date_of_birth: '',
  class_name: '',
  teacher_id: '',
  email: '',
  password: '',
  parent_first_name: '',
  parent_last_name: '',
  parent_relationship: '',
  parent_mobile: '',
  parent_email: '',
}

const COLS = [
  { key: 'full_name', label: 'Name' },
  { key: 'class_name', label: 'Class' },
  { key: 'email', label: 'Email' },
  { key: 'total_points', label: 'Points' },
]

export default function AdminStudentsPage() {
  const [students, setStudents] = useState([])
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
      const [studentResponse, teacherResponse] = await Promise.all([
        api.get('/api/admin/students/'),
        api.get('/api/admin/teachers/'),
      ])
      setStudents(studentResponse.data)
      setTeachers(teacherResponse.data)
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
    setForm({
      first_name: row.first_name,
      last_name: row.last_name,
      date_of_birth: row.date_of_birth,
      class_name: row.class_name,
      teacher_id: row.teacher_id ?? '',
      email: row.email,
      password: '',
      parent_first_name: row.parent_info?.first_name ?? '',
      parent_last_name: row.parent_info?.last_name ?? '',
      parent_relationship: row.parent_info?.relationship ?? '',
      parent_mobile: row.parent_info?.mobile_number ?? '',
      parent_email: row.parent_info?.email ?? '',
    })
    setEditId(row.id)
    setShowForm(true)
  }

  async function handleDelete(row) {
    if (!confirm(`Delete student ${row.full_name}?`)) return
    await api.delete(`/api/admin/students/${row.id}/`)
    load()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError(null)

    try {
      const payload = {
        ...form,
        teacher_id: form.teacher_id || null,
        parent_email: form.parent_email || null,
      }

      if (!payload.password) {
        delete payload.password
      }

      if (editId) {
        await api.put(`/api/admin/students/${editId}/`, payload)
      } else {
        await api.post('/api/admin/students/', payload)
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
      <h1 className="text-2xl font-extrabold text-burgundy mb-6">Students</h1>

      {loading ? (
        <p className="text-burgundy font-bold">Loading...</p>
      ) : (
        <CrudTable
          columns={COLS}
          rows={students}
          onEdit={openEdit}
          onDelete={handleDelete}
          onAdd={openAdd}
          addLabel="Add Student"
        />
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-extrabold text-burgundy mb-5">
              {editId ? 'Edit Student' : 'New Student'}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="First Name"
                  value={form.first_name}
                  onChange={(event) => field('first_name', event.target.value)}
                  required
                />
                <Input
                  label="Last Name"
                  value={form.last_name}
                  onChange={(event) => field('last_name', event.target.value)}
                  required
                />
              </div>

              <Input
                label="Date of Birth"
                type="date"
                value={form.date_of_birth}
                onChange={(event) => field('date_of_birth', event.target.value)}
                required
              />
              <Input
                label="Class Name"
                value={form.class_name}
                onChange={(event) => field('class_name', event.target.value)}
                required
              />

              <div>
                <label className="block text-sm font-semibold text-burgundy mb-1">Teacher</label>
                <select
                  value={form.teacher_id}
                  onChange={(event) => field('teacher_id', event.target.value)}
                  className="w-full border-2 border-burgundy rounded-xl px-4 py-2.5 text-burgundy font-semibold text-sm focus:outline-none"
                >
                  <option value="">-- None --</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.full_name}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={(event) => field('email', event.target.value)}
                required={!editId}
              />
              <Input
                label={editId ? 'New Password (leave blank to keep)' : 'Password (optional - user will receive a setup email)'}
                type="password"
                value={form.password}
                onChange={(event) => field('password', event.target.value)}
              />

              <p className="text-burgundy font-extrabold text-sm mt-2">Parent Info</p>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="First Name"
                  value={form.parent_first_name}
                  onChange={(event) => field('parent_first_name', event.target.value)}
                  required
                />
                <Input
                  label="Last Name"
                  value={form.parent_last_name}
                  onChange={(event) => field('parent_last_name', event.target.value)}
                  required
                />
              </div>
              <Input
                label="Relationship"
                value={form.parent_relationship}
                onChange={(event) => field('parent_relationship', event.target.value)}
                required
              />
              <Input
                label="Parent Email"
                type="email"
                value={form.parent_email}
                onChange={(event) => field('parent_email', event.target.value)}
              />
              <Input
                label="Mobile Number"
                value={form.parent_mobile}
                onChange={(event) => field('parent_mobile', event.target.value)}
                required
              />

              {error && <p className="text-red-600 text-sm font-semibold">{error}</p>}

              <div className="flex gap-3 mt-2">
                <Button type="submit" variant="burgundy" disabled={saving} className="flex-1">
                  {saving ? 'Saving...' : 'Save'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  className="flex-1"
                >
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
