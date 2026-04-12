'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import Button from '@/components/ui/Button'
import PageShell from '@/components/student/PageShell'
import ReflectionListItem from '@/components/student/ReflectionListItem'

export default function AllReflectionsPage() {
  const router = useRouter()
  const [items, setItems]   = useState([])
  const [page, setPage]     = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)

  async function loadPage(p) {
    setLoading(true)
    try {
      const res  = await api.get(`/api/student/reflections/?page=${p}`)
      const data = Array.isArray(res.data) ? res.data : res.data.items ?? []
      if (p === 1) {
        setItems(data)
      } else {
        setItems((prev) => [...prev, ...data])
      }
      setHasMore(data.length === 20)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadPage(1) }, [])

  function loadMore() {
    const next = page + 1
    setPage(next)
    loadPage(next)
  }

  return (
    <PageShell onBack={() => router.back()}>
      <div className="bg-white rounded-3xl shadow-md overflow-hidden">

        {/* Burgundy header with banner */}
        <div className="relative bg-burgundy px-8 h-20 flex items-center overflow-hidden">
          <img src="/reflections-banner.png" alt="" aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none" />
          <h1 className="text-white font-extrabold text-xl relative z-10">All Reflections</h1>
        </div>

        {/* List area */}
        {loading && items.length === 0 ? (
          <p className="text-burgundy font-bold text-center py-10">Loading…</p>
        ) : items.length === 0 ? (
          <p className="text-burgundy/60 font-semibold text-center py-10 px-8">
            No reflections yet. Start your first one from the home screen!
          </p>
        ) : (
          <div className="relative">
            <div className="max-h-[520px] overflow-y-auto px-5 py-4 flex flex-col gap-3">
              {items.map((item) => (
                <ReflectionListItem
                  key={item.date}
                  date={item.date}
                  dateFormatted={item.date_formatted}
                  studentDone={item.student_done}
                  parentDone={item.parent_done}
                  extraDone={item.extra_done}
                />
              ))}
              {hasMore && (
                <div className="flex justify-center mt-2 pb-2">
                  <Button variant="outline" onClick={loadMore} disabled={loading}>
                    {loading ? 'Loading…' : 'Load more'}
                  </Button>
                </div>
              )}
            </div>
            {/* Gradient fade-out at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-white pointer-events-none" />
          </div>
        )}

      </div>
    </PageShell>
  )
}
