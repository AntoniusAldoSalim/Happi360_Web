'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/ui/Header'
import AuthLoadingScreen from '@/components/auth/AuthLoadingScreen'
import { useAuthStore } from '@/store/authStore'

export default function StudentLayout({ children }) {
  const router = useRouter()
  const { role, status, hasHydrated } = useAuthStore()

  useEffect(() => {
    if (!hasHydrated || status === 'booting') return
    if (status !== 'authenticated' || role !== 'STUDENT') {
      router.replace('/login')
    }
  }, [hasHydrated, role, router, status])

  if (!hasHydrated || status === 'booting') {
    return <AuthLoadingScreen label="Loading your student dashboard..." />
  }

  if (status !== 'authenticated' || role !== 'STUDENT') {
    return <AuthLoadingScreen label="Redirecting to login..." />
  }

  return (
    <div className="min-h-screen flex flex-col pt-20 pb-8">
      <Header />
      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  )
}
