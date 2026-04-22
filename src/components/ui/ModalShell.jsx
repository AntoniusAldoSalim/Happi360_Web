'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import { modalVariants, overlayVariants } from '@/components/ui/motion'

export default function ModalShell({
  open,
  title,
  description,
  children,
  onClose,
  footer = null,
  maxWidth = 'max-w-lg',
  bodyClassName = '',
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    function handleEscape(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = originalOverflow
    }
  }, [onClose, open])

  const modal = (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial="initial"
          animate="animate"
          exit="exit"
          variants={overlayVariants}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-contain bg-[#43141D]/28 px-4 py-6 backdrop-blur-sm sm:py-10"
          onClick={onClose}
        >
          <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={modalVariants}
            className={`premium-surface flex w-full ${maxWidth} max-h-[calc(100dvh-3rem)] flex-col overflow-hidden rounded-[30px]`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#F1D4CF]/72 bg-white/88 px-7 py-6 backdrop-blur-xl">
              <div>
                <h2 className="text-xl font-extrabold text-burgundy">{title}</h2>
                {description ? (
                  <p className="mt-2 max-w-xl text-sm font-semibold leading-6 text-burgundy/65">{description}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-burgundy/45 transition-colors hover:bg-white/80 hover:text-burgundy"
                aria-label="Close modal"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className={`min-h-0 flex-1 overflow-y-auto px-7 py-6 ${bodyClassName}`}>
              {children}
            </div>
            {footer ? (
              <div className="sticky bottom-0 z-10 border-t border-[#F1D4CF]/72 bg-white/90 px-7 py-4 backdrop-blur-xl">
                {footer}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )

  if (!mounted) return null

  return createPortal(modal, document.body)
}
