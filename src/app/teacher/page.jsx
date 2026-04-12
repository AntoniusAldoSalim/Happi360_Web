'use client'

import { useState, useEffect, useCallback } from 'react'
import api from '@/lib/api'
import FilterBar from '@/components/teacher/FilterBar'
import StudentTable from '@/components/teacher/StudentTable'

const defaultFilters = {
  teacher:      '',
  class_name:   '',
  points_order: '',
  active_order: '',
}

export default function TeacherHome() {
  const [students, setStudents]   = useState([])
  const [options, setOptions]     = useState({ teachers: [], classes: [] })
  const [filters, setFilters]     = useState(defaultFilters)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading]     = useState(true)

  // Load filter options on mount
  useEffect(() => {
    api.get('/api/teacher/filters/').then((res) => setOptions(res.data))
  }, [])

  const fetchStudents = useCallback(async (q, f) => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (q)              params.set('q', q)
      if (f.teacher)      params.set('teacher', f.teacher)
      if (f.class_name)   params.set('class_name', f.class_name)
      if (f.points_order) params.set('points_order', f.points_order)
      if (f.active_order) params.set('active_order', f.active_order)
      const res = await api.get(`/api/teacher/students/?${params}`)
      setStudents(res.data)
    } finally {
      setLoading(false)
    }
  }, [])

  // Initial load + refetch on filter change
  useEffect(() => {
    fetchStudents(searchQuery, filters)
  }, [filters]) // eslint-disable-line react-hooks/exhaustive-deps

  // Initial load
  useEffect(() => {
    fetchStudents('', defaultFilters)
  }, [fetchStudents])

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  function handleSearch() {
    fetchStudents(searchQuery, filters)
  }

  return (
    <main className="flex-1 px-8 py-6">
      <div className="max-w-6xl mx-auto flex flex-col gap-4">
        <FilterBar
          filters={filters}
          options={options}
          onChange={handleFilterChange}
          onSearch={handleSearch}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {loading ? (
          <p className="text-burgundy font-bold text-center py-8">Loading…</p>
        ) : (
          <StudentTable students={students} />
        )}
      </div>
    </main>
  )
}
