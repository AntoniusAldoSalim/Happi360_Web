'use client'

import { motion } from 'framer-motion'

import { pageVariants, surfaceVariants } from '@/components/ui/motion'

export default function AuthLoadingScreen({ label = 'Loading...', detail = 'Preparing a calmer, smoother experience for you.' }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      className="flex min-h-screen items-center justify-center px-6"
    >
      <motion.div
        custom={0}
        initial="initial"
        animate="animate"
        variants={surfaceVariants}
        className="premium-surface w-full max-w-lg rounded-[34px] px-8 py-9 text-center"
      >
        <motion.img
          src="/Happi360.png"
          alt="Happi360"
          className="mx-auto h-10"
          animate={{ y: [0, -2, 0] }}
          transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
        />

        <p className="mt-6 text-lg font-extrabold text-burgundy">{label}</p>
        <p className="mx-auto mt-2 max-w-sm text-sm font-semibold leading-6 text-burgundy/65">{detail}</p>

        <div className="mt-8 flex items-center justify-center gap-2">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              className="h-2.5 w-2.5 rounded-full bg-golden"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.94, 1.08, 0.94] }}
              transition={{ repeat: Infinity, duration: 1.3, delay: dot * 0.12 }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
