'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { modalVariants } from '@/components/ui/motion'

const ToastContext = createContext(null)
let toastId = 0

const styles = {
  success: {
    accent: 'from-[#FBB136] to-[#FFA9A2]',
    border: 'border-white/80',
    dot: 'bg-[#FBB136]',
  },
  error: {
    accent: 'from-[#A1293B] to-[#D97066]',
    border: 'border-[#FFD3CF]',
    dot: 'bg-[#A1293B]',
  },
  info: {
    accent: 'from-[#F5B028] to-[#F48C5B]',
    border: 'border-white/80',
    dot: 'bg-[#F5B028]',
  },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    ({ title, description = '', variant = 'info', duration = 3200 }) => {
      const id = ++toastId
      setToasts((current) => [...current, { id, title, description, variant }])
      window.setTimeout(() => dismissToast(id), duration)
      return id
    },
    [dismissToast]
  )

  const value = useMemo(() => showToast, [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div className="pointer-events-none fixed inset-x-4 top-4 z-[110] flex justify-center sm:left-auto sm:right-5 sm:w-auto">
        <div className="flex w-full max-w-sm flex-col gap-3">
          <AnimatePresence>
            {toasts.map((toast) => {
              const theme = styles[toast.variant] ?? styles.info
              return (
                <motion.div
                  key={toast.id}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={modalVariants}
                  className={`pointer-events-auto overflow-hidden rounded-[24px] border ${theme.border} bg-white/92 shadow-[0_24px_60px_rgba(161,41,59,0.18)] backdrop-blur-xl`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${theme.accent}`} />
                  <div className="flex items-start gap-3 px-4 py-4">
                    <span className={`mt-1 h-2.5 w-2.5 rounded-full ${theme.dot}`} />
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-burgundy">{toast.title}</p>
                      {toast.description ? (
                        <p className="mt-1 text-sm font-semibold leading-5 text-burgundy/70">{toast.description}</p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => dismissToast(toast.id)}
                      className="ml-auto text-burgundy/45 transition-opacity hover:opacity-100"
                      aria-label="Dismiss notification"
                    >
                      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}
