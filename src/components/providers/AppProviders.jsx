'use client'

import { MotionConfig } from 'framer-motion'

import { ConfirmProvider } from '@/components/ui/ConfirmDialog'
import { ToastProvider } from '@/components/ui/ToastProvider'
import { smoothEase } from '@/components/ui/motion'

export default function AppProviders({ children }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.42, ease: smoothEase }}>
      <ToastProvider>
        <ConfirmProvider>{children}</ConfirmProvider>
      </ToastProvider>
    </MotionConfig>
  )
}
