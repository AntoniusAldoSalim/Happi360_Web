'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import api from '@/lib/api'
import PointsProgressBar from '@/components/student/PointsProgressBar'
import ReflectionListItem from '@/components/student/ReflectionListItem'

// DD/MM/YYYY display helper
function toDisplay(iso) {
  if (!iso) return ''
  const [y, m, d] = String(iso).split('-')
  if (!d) return iso
  return `${d}/${m}/${y}`
}

// Read-only field (matches profile page style)
function Field({ label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-bold text-burgundy">{label}</label>
      <div className="border border-burgundy/25 rounded-full px-4 py-2 text-sm text-burgundy bg-white">
        {value || '—'}
      </div>
    </div>
  )
}

// Section banner pill (matches profile page)
function SectionBanner({ label, color }) {
  const styles = {
    golden: 'bg-golden text-white',
    pink:   'bg-pink text-burgundy',
  }
  return (
    <div className={`${styles[color]} rounded-full py-2 text-center text-sm font-bold`}>
      {label}
    </div>
  )
}

function StudentDetailInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const id = searchParams.get('id')

  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch]   = useState('')

  useEffect(() => {
    if (!id) return
    api.get(`/api/teacher/students/${id}/`)
      .then((res) => setData(res.data))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-burgundy font-bold">Loading…</p>
      </div>
    )
  }

  const profile     = data?.profile ?? data
  const reflections = data?.reflections?.results ?? data?.reflections ?? []

  const filtered = search.trim()
    ? reflections.filter((r) =>
        (r.date_formatted ?? r.date ?? '').toLowerCase().includes(search.toLowerCase())
      )
    : reflections

  return (
    <main className="flex-1 px-8 py-6">
      <div className="max-w-6xl mx-auto flex items-start gap-4">

        {/* Back button — left side, beside the cards */}
        <button
          onClick={() => router.back()}
          className="mt-6 hover:opacity-70 flex-shrink-0"
          aria-label="Go back"
        >
          <img src="/back%20button.svg" alt="" className="w-10 h-10" />
        </button>

        {/* Two equal cards */}
        <div className="flex-1 grid grid-cols-2 gap-4">

          {/* ── LEFT CARD ── */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-160px)]">

            {/* Name + decorative shapes */}
            <div className="relative px-6 pt-6 pb-3 flex-shrink-0" style={{ minHeight: '100px' }}>
              <h2 className="text-2xl font-extrabold text-burgundy relative z-10">
                {profile?.full_name}
              </h2>
              <div className="absolute top-0 right-0 flex items-start pointer-events-none" aria-hidden="true">
                <img src="/profile-decor-flower.png"   alt="" className="w-24 h-20 object-contain object-top" />
                <img src="/profile-decor-star.png"     alt="" className="w-20 h-20 object-contain object-top" />
                <img src="/profile-decor-asterisk.png" alt="" className="w-16 h-16 object-contain object-top" />
              </div>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 pb-6 flex flex-col gap-4">

              {/* Points progress bar */}
              <div className="bg-white rounded-2xl border border-gray-100 px-5 pt-4 pb-5">
                <PointsProgressBar
                  points={profile?.total_points ?? 0}
                  milestones={profile?.points_summary?.milestones}
                />
              </div>

              {/* Student fields */}
              <div className="flex flex-col gap-3">
                <SectionBanner label="Student" color="golden" />
                <Field label="First Name"                  value={profile?.first_name} />
                <Field label="Last Name"                   value={profile?.last_name} />
                <Field label="Date of Birth (DD/MM/YYYY)"  value={toDisplay(profile?.date_of_birth)} />
              </div>

              {/* Parent fields */}
              {profile?.parent_info && (
                <div className="flex flex-col gap-3">
                  <SectionBanner label="Parent" color="pink" />
                  <Field label="First Name"           value={profile.parent_info.first_name} />
                  <Field label="Last Name"            value={profile.parent_info.last_name} />
                  <Field label="Relationship"         value={profile.parent_info.relationship} />
                  <Field label="Mobile"               value={profile.parent_info.mobile_number} />
                  <Field label="Email"                value={profile.parent_info.email} />
                  <Field label="Parent Passcode"      value={profile.parent_info.passcode || 'Not generated yet'} />
                </div>
              )}

            </div>
          </div>

          {/* ── RIGHT CARD ── */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-160px)]">

            {/* Burgundy header with banner */}
            <div className="relative bg-burgundy px-6 h-20 flex items-center overflow-hidden flex-shrink-0 rounded-t-3xl">
              <img src="/reflections-banner.png" alt="" aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none" />
              <h3 className="text-white font-extrabold text-xl relative z-10">All Reflections</h3>
            </div>

            {/* Search bar */}
            <div className="px-4 pt-4 pb-2 flex-shrink-0">
              <div className="flex items-center gap-2 bg-gray-50 rounded-full px-3 py-2">
                <svg className="w-4 h-4 text-burgundy/40 flex-shrink-0" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by date…"
                  className="flex-1 bg-transparent text-sm text-burgundy font-semibold placeholder-burgundy/30 focus:outline-none"
                />
                <button
                  onClick={() => {}}
                  className="bg-burgundy text-white text-xs font-bold px-4 py-1.5 rounded-full hover:opacity-90 transition-all"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Reflection list */}
            <div className="flex-1 overflow-y-auto px-4 pb-4 pt-2 flex flex-col gap-2">
              {filtered.length === 0 ? (
                <p className="text-burgundy/40 font-semibold text-sm text-center py-6">
                  No reflections found.
                </p>
              ) : (
                filtered.map((r) => (
                  <ReflectionListItem
                    key={r.date}
                    date={r.date}
                    dateFormatted={r.date_formatted}
                    studentDone={r.student_done}
                    parentDone={r.parent_done}
                    extraDone={r.extra_done}
                    onNavigate={(date) => router.push(`/teacher/students/detail/reflection?id=${id}&date=${date}`)}
                  />
                ))
              )}
            </div>

          </div>
        </div>
      </div>
    </main>
  )
}

export default function StudentDetailPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center">
        <p className="text-burgundy font-bold">Loading…</p>
      </div>
    }>
      <StudentDetailInner />
    </Suspense>
  )
}
