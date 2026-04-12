'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/ui/Header'
import AuthLoadingScreen from '@/components/auth/AuthLoadingScreen'
import { useAuthStore } from '@/store/authStore'

export default function TeacherLayout({ children }) {
  const router = useRouter()
  const { role, status, hasHydrated } = useAuthStore()

  useEffect(() => {
    if (!hasHydrated || status === 'booting') return
    if (status !== 'authenticated' || role !== 'TEACHER') {
      router.replace('/login')
    }
  }, [hasHydrated, role, router, status])

  if (!hasHydrated || status === 'booting') {
    return <AuthLoadingScreen label="Loading your teacher dashboard..." />
  }

  if (status !== 'authenticated' || role !== 'TEACHER') {
    return <AuthLoadingScreen label="Redirecting to login..." />
  }

  return (
    <div className="min-h-screen flex flex-col pt-8">
      <Header showMenu={false} />
      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  )
}
