'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import Button from '@/components/ui/Button'
import { modalVariants, overlayVariants } from '@/components/ui/motion'

const ConfirmContext = createContext(null)

export function ConfirmProvider({ children }) {
  const [dialog, setDialog] = useState(null)
  const resolverRef = useRef(null)

  const closeDialog = useCallback((result) => {
    if (resolverRef.current) {
      resolverRef.current(result)
      resolverRef.current = null
    }
    setDialog(null)
  }, [])

  const confirm = useCallback((options) => {
    return new Promise((resolve) => {
      resolverRef.current = resolve
      setDialog({
        title: 'Are you sure?',
        description: '',
        confirmLabel: 'Confirm',
        cancelLabel: 'Cancel',
        tone: 'danger',
        ...options,
      })
    })
  }, [])

  useEffect(() => {
    if (!dialog) return undefined

    function handleEscape(event) {
      if (event.key === 'Escape') {
        closeDialog(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [closeDialog, dialog])

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}

      <AnimatePresence>
        {dialog ? (
          <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={overlayVariants}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#43141D]/28 p-4 backdrop-blur-sm"
            onClick={() => closeDialog(false)}
          >
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={modalVariants}
              className="premium-surface w-full max-w-md rounded-[30px] px-6 py-6"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-burgundy">{dialog.title}</h2>
                  {dialog.description ? (
                    <p className="mt-2 text-sm font-semibold leading-6 text-burgundy/68">{dialog.description}</p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => closeDialog(false)}
                  className="rounded-full p-2 text-burgundy/45 transition-colors hover:bg-white/80 hover:text-burgundy"
                  aria-label="Close dialog"
                >
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={() => closeDialog(false)} className="w-full sm:w-auto">
                  {dialog.cancelLabel}
                </Button>
                <Button
                  type="button"
                  variant={dialog.tone === 'soft' ? 'golden' : 'burgundy'}
                  onClick={() => closeDialog(true)}
                  className="w-full sm:w-auto"
                >
                  {dialog.confirmLabel}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </ConfirmContext.Provider>
  )
}

export function useConfirmDialog() {
  const context = useContext(ConfirmContext)
  if (!context) {
    throw new Error('useConfirmDialog must be used within ConfirmProvider')
  }
  return context
}
