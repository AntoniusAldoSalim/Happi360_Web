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

const columns = [
  { key: 'full_name', label: 'Name' },
  { key: 'class_name', label: 'Class' },
  { key: 'email', label: 'Email' },
  { key: 'total_points', label: 'Points' },
]

export default function AdminStudentsPage() {
  const confirm = useConfirmDialog()
  const toast = useToast()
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
    setError(null)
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
    setError(null)
    setShowForm(true)
  }

  async function handleDelete(row) {
    const approved = await confirm({
      title: 'Delete student?',
      description: `${row.full_name} and the linked parent record will be removed from the platform.`,
      confirmLabel: 'Delete student',
    })
    if (!approved) return

    await api.delete(`/api/admin/students/${row.id}/`)
    toast({ title: 'Student deleted', description: `${row.full_name} was removed successfully.`, variant: 'success' })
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

      if (!payload.password) delete payload.password

      if (editId) {
        await api.put(`/api/admin/students/${editId}/`, payload)
      } else {
        await api.post('/api/admin/students/', payload)
      }

      setShowForm(false)
      toast({ title: editId ? 'Student updated' : 'Student added', description: 'The student record is now in sync.', variant: 'success' })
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
        <h1 className="text-3xl font-extrabold text-burgundy">Students</h1>
        <p className="mt-2 text-sm font-semibold text-burgundy/62">Create and maintain student records with smoother controls and feedback.</p>
      </div>

      {loading ? (
        <TableLoadingState title="Loading students..." columns={4} />
      ) : (
        <CrudTable columns={columns} rows={students} onEdit={openEdit} onDelete={handleDelete} onAdd={openAdd} addLabel="Add Student" />
      )}

      <ModalShell open={showForm} onClose={() => setShowForm(false)} title={editId ? 'Edit Student' : 'New Student'} description="Keep student, class, teacher, and parent details tidy and accurate.">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <Input label="First Name" value={form.first_name} onChange={(event) => field('first_name', event.target.value)} required />
            <Input label="Last Name" value={form.last_name} onChange={(event) => field('last_name', event.target.value)} required />
          </div>

          <Input label="Date of Birth" type="date" value={form.date_of_birth} onChange={(event) => field('date_of_birth', event.target.value)} required />
          <Input label="Class Name" value={form.class_name} onChange={(event) => field('class_name', event.target.value)} required />

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-burgundy/82">Teacher</label>
            <select value={form.teacher_id} onChange={(event) => field('teacher_id', event.target.value)} className="premium-focus w-full rounded-2xl border border-[#E9C6C0] bg-white/92 px-4 py-3 text-sm font-semibold text-burgundy shadow-[0_10px_25px_rgba(161,41,59,0.06)]">
              <option value="">-- None --</option>
              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>{teacher.full_name}</option>
              ))}
            </select>
          </div>

          <Input label="Email" type="email" value={form.email} onChange={(event) => field('email', event.target.value)} required={!editId} />
          <Input label={editId ? 'New Password (leave blank to keep)' : 'Password (optional - user will receive a setup email)'} type="password" value={form.password} onChange={(event) => field('password', event.target.value)} />

          <p className="mt-2 text-sm font-extrabold text-burgundy">Parent Info</p>
          <div className="grid grid-cols-2 gap-3">
            <Input label="First Name" value={form.parent_first_name} onChange={(event) => field('parent_first_name', event.target.value)} required />
            <Input label="Last Name" value={form.parent_last_name} onChange={(event) => field('parent_last_name', event.target.value)} required />
          </div>
          <Input label="Relationship" value={form.parent_relationship} onChange={(event) => field('parent_relationship', event.target.value)} required />
          <Input label="Parent Email" type="email" value={form.parent_email} onChange={(event) => field('parent_email', event.target.value)} />
          <Input label="Mobile Number" value={form.parent_mobile} onChange={(event) => field('parent_mobile', event.target.value)} required />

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
