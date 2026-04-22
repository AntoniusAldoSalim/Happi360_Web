'use client'

import { motion } from 'framer-motion'

import { listItemVariants, listVariants, pageVariants } from '@/components/ui/motion'

function ShimmerBlock({ className = '' }) {
  return <div className={`shimmer rounded-full ${className}`} />
}

export function PageLoadingState({
  label = 'Loading your experience...',
  detail = 'Syncing content, motion, and progress for this page.',
  className = '',
}) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      className={`flex flex-1 items-center justify-center px-6 py-12 ${className}`}
    >
      <div className="premium-surface w-full max-w-xl rounded-[34px] px-7 py-8 text-center">
        <img src="/Happi360.png" alt="Happi360" className="mx-auto h-10" />
        <p className="mt-5 text-lg font-extrabold text-burgundy">{label}</p>
        <p className="mx-auto mt-2 max-w-md text-sm font-semibold leading-6 text-burgundy/62">{detail}</p>

        <div className="mt-8 space-y-4">
          <ShimmerBlock className="mx-auto h-4 w-40" />
          <ShimmerBlock className="h-16 w-full rounded-[22px]" />
          <div className="grid gap-3 sm:grid-cols-3">
            <ShimmerBlock className="h-20 rounded-[24px]" />
            <ShimmerBlock className="h-20 rounded-[24px]" />
            <ShimmerBlock className="h-20 rounded-[24px]" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function TableLoadingState({ rows = 5, columns = 5, title = 'Loading records...' }) {
  return (
    <div className="premium-surface overflow-hidden rounded-[30px] p-4">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-base font-extrabold text-burgundy">{title}</p>
          <p className="text-sm font-semibold text-burgundy/60">Preparing the latest data for this table.</p>
        </div>
        <ShimmerBlock className="h-11 w-32" />
      </div>

      <div className="overflow-hidden rounded-[24px] border border-white/70 bg-white/75">
        <div className="grid gap-3 border-b border-[#F3D5D2] bg-[#FFF7F4] px-4 py-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr)) 120px` }}>
          {Array.from({ length: columns + 1 }).map((_, index) => (
            <ShimmerBlock key={index} className="h-4 w-4/5" />
          ))}
        </div>

        <motion.div variants={listVariants} initial="hidden" animate="show" className="divide-y divide-[#F5E6E3]">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <motion.div
              key={rowIndex}
              variants={listItemVariants}
              className="grid gap-3 px-4 py-4"
              style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr)) 120px` }}
            >
              {Array.from({ length: columns + 1 }).map((__, cellIndex) => (
                <ShimmerBlock key={cellIndex} className="h-4 w-full rounded-full" />
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
