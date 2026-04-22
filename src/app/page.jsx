'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

import AuthLoadingScreen from '@/components/auth/AuthLoadingScreen'
import { useAuthStore } from '@/store/authStore'

export default function RootPage() {
  const router = useRouter()
  const { role, status, hasHydrated } = useAuthStore()

  useEffect(() => {
    if (!hasHydrated || status === 'booting') return

    if (status === 'anonymous' || !role) {
      router.replace('/login')
      return
    }

    if (role === 'STUDENT') router.replace('/student')
    else if (role === 'TEACHER') router.replace('/teacher')
    else if (role === 'ADMIN') router.replace('/admin')
    else router.replace('/login')
  }, [hasHydrated, role, router, status])

  return <AuthLoadingScreen label="Preparing your account..." detail="Restoring your session and routing you to the right space." />
}
