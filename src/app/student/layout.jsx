'use client'

import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

import AuthLoadingScreen from '@/components/auth/AuthLoadingScreen'
import Header from '@/components/ui/Header'
import { pageVariants } from '@/components/ui/motion'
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
    return <AuthLoadingScreen label="Loading your student dashboard..." detail="Gathering your daily points, reflections, and progress." />
  }

  if (status !== 'authenticated' || role !== 'STUDENT') {
    return <AuthLoadingScreen label="Redirecting to login..." detail="We need to refresh your access before continuing." />
  }

  return (
    <div className="flex min-h-screen flex-col pb-8 pt-16">
      <Header />
      <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} className="flex flex-1 flex-col">
        {children}
      </motion.div>
    </div>
  )
}
