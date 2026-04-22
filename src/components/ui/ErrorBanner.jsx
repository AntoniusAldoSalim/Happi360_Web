'use client'

import { AnimatePresence, motion } from 'framer-motion'

export default function ErrorBanner({ message }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="flex items-start gap-3 rounded-2xl border border-[#FFD2CC] bg-[#FFF1EE] px-4 py-3 text-sm font-semibold text-burgundy shadow-[0_10px_25px_rgba(161,41,59,0.08)]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="mt-0.5 h-5 w-5 flex-shrink-0 text-orange" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M12 2a10 10 0 100 20A10 10 0 0012 2zm1 14a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 002 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="leading-6">{message}</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
