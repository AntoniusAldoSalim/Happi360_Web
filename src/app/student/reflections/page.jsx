'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import Button from '@/components/ui/Button'
import PageShell from '@/components/student/PageShell'
import ReflectionListItem from '@/components/student/ReflectionListItem'
import { PageLoadingState } from '@/components/ui/LoadingState'
import api from '@/lib/api'

export default function AllReflectionsPage() {
  const router = useRouter()
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)

  async function loadPage(nextPage) {
    setLoading(true)
    try {
      const response = await api.get(`/api/student/reflections/?page=${nextPage}`)
      const data = Array.isArray(response.data) ? response.data : response.data.items ?? []
      if (nextPage === 1) {
        setItems(data)
      } else {
        setItems((current) => [...current, ...data])
      }
      setHasMore(data.length === 20)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPage(1)
  }, [])

  function loadMore() {
    const nextPage = page + 1
    setPage(nextPage)
    loadPage(nextPage)
  }

  if (loading && items.length === 0) {
    return <PageLoadingState label="Loading your reflections..." detail="Gathering your history so it feels quick to browse and revisit." />
  }

  return (
    <PageShell onBack={() => router.back()}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="premium-surface overflow-hidden rounded-[34px]">
        <div className="relative flex h-20 items-center overflow-hidden bg-burgundy px-8">
          <img src="/reflections-banner.png" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none" />
          <h1 className="relative z-10 text-xl font-extrabold text-white">All Reflections</h1>
        </div>

        {items.length === 0 ? (
          <p className="px-8 py-12 text-center text-sm font-semibold text-burgundy/55">No reflections yet. Start your first one from the home screen.</p>
        ) : (
          <div className="relative">
            <div className="max-h-[520px] overflow-y-auto px-5 py-4">
              <div className="flex flex-col gap-3">
                {items.map((item, index) => (
                  <motion.div key={item.date} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }}>
                    <ReflectionListItem date={item.date} dateFormatted={item.date_formatted} studentDone={item.student_done} parentDone={item.parent_done} extraDone={item.extra_done} />
                  </motion.div>
                ))}
              </div>
              {hasMore ? (
                <div className="mt-4 flex justify-center pb-2">
                  <Button variant="outline" onClick={loadMore} loading={loading}>
                    {loading ? 'Loading...' : 'Load more'}
                  </Button>
                </div>
              ) : null}
            </div>
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-white" />
          </div>
        )}
      </motion.div>
    </PageShell>
  )
}
