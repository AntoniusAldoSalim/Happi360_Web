'use client'

import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

import AuthLoadingScreen from '@/components/auth/AuthLoadingScreen'
import Header from '@/components/ui/Header'
import { pageVariants } from '@/components/ui/motion'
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
    return <AuthLoadingScreen label="Loading your teacher dashboard..." detail="Restoring your students, filters, and recent activity." />
  }

  if (status !== 'authenticated' || role !== 'TEACHER') {
    return <AuthLoadingScreen label="Redirecting to login..." detail="Refreshing access before opening the teacher view." />
  }

  return (
    <div className="flex min-h-screen flex-col pt-8">
      <Header showMenu={false} />
      <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} className="flex flex-1 flex-col">
        {children}
      </motion.div>
    </div>
  )
}
