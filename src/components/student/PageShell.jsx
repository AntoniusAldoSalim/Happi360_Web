'use client'

import { motion } from 'framer-motion'

import { pageVariants } from '@/components/ui/motion'

export default function PageShell({ onBack, children, maxWidth = 'max-w-2xl' }) {
  return (
    <motion.main initial="initial" animate="animate" exit="exit" variants={pageVariants} className="flex-1 px-8 py-6">
      <div className={`${maxWidth} mx-auto flex items-start gap-6`}>
        <button onClick={onBack} className="premium-focus mt-4 flex-shrink-0 rounded-full p-1 hover:bg-white/55" aria-label="Go back">
          <img src="/back%20button.svg" alt="" className="h-10 w-10" />
        </button>
        <div className="flex-1">{children}</div>
      </div>
    </motion.main>
  )
}
