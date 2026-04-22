'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'

import FilterBar from '@/components/teacher/FilterBar'
import StudentTable from '@/components/teacher/StudentTable'
import { TableLoadingState } from '@/components/ui/LoadingState'
import api from '@/lib/api'

const defaultFilters = {
  teacher_id: '',
  class_name: '',
  points_order: '',
  active_order: '',
}

export default function TeacherHome() {
  const [students, setStudents] = useState([])
  const [options, setOptions] = useState({ teachers: [], classes: [] })
  const [filters, setFilters] = useState(defaultFilters)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/teacher/filters/').then((response) => setOptions(response.data))
  }, [])

  const fetchStudents = useCallback(async (query, nextFilters) => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (query) params.set('q', query)
      if (nextFilters.teacher_id) params.set('teacher_id', nextFilters.teacher_id)
      if (nextFilters.class_name) params.set('class_name', nextFilters.class_name)
      if (nextFilters.points_order) params.set('points_order', nextFilters.points_order)
      if (nextFilters.active_order) params.set('active_order', nextFilters.active_order)
      const response = await api.get(`/api/teacher/students/?${params}`)
      setStudents(response.data)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStudents(searchQuery, filters)
  }, [fetchStudents, filters])

  useEffect(() => {
    fetchStudents('', defaultFilters)
  }, [fetchStudents])

  function handleFilterChange(key, value) {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  function handleSearch() {
    fetchStudents(searchQuery, filters)
  }

  return (
    <main className="flex-1 px-6 py-6 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-burgundy/45">Teacher Workspace</div>
          <h1 className="text-[30px] font-extrabold leading-none text-burgundy">Student reflections, refined</h1>
          <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-burgundy/65">Search faster, sort more clearly, and move between students with less friction.</p>
        </motion.div>

        <FilterBar filters={filters} options={options} onChange={handleFilterChange} onSearch={handleSearch} searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        {loading ? <TableLoadingState title="Loading students..." columns={6} /> : <StudentTable students={students} />}
      </div>
    </main>
  )
}
