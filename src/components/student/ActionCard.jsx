'use client'

import { motion } from 'framer-motion'

const colorMap = {
  golden: 'bg-golden',
  pink: 'bg-pink',
  orange: 'bg-orange',
  burgundy: 'bg-burgundy',
  salmon: 'bg-[#D4857A]',
}

const bannerMap = {
  golden: '/student-banner.png',
  pink: '/parent-banner.png',
  orange: '/extra-banner.png',
  salmon: '/news-banner.png',
  burgundy: '/reflections-banner.png',
}

export default function ActionCard({ label, points, color = 'golden', done = false, statusText = '', onClick }) {
  const hasBadge = points != null
  const banner = bannerMap[color]
  const isCompletedReflection = done && hasBadge
  const displayStatus = isCompletedReflection && points != null ? `${points} points earned` : statusText || (done ? 'Done' : '')
  const ariaStatus = isCompletedReflection
    ? `, done today, ${points} points earned`
    : displayStatus
      ? `, ${displayStatus}`
      : ''

  return (
    <div className="relative h-[90px] w-full">
      <motion.button
        type="button"
        aria-label={`${label}${ariaStatus}`}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        onClick={onClick}
        className={`relative z-0 flex h-full w-full items-center overflow-hidden text-white shadow-sm transition-shadow hover:shadow-[0_18px_32px_rgba(161,41,59,0.16)] ${colorMap[color] ?? colorMap.golden} ${hasBadge ? 'pl-6 pr-24' : 'px-6'}`}
        style={{ borderRadius: '22px' }}
      >
        {banner ? <img src={banner} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover" /> : null}
        {isCompletedReflection ? (
          <>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white/10" />
          </>
        ) : null}

        <div className="relative z-10 flex max-w-[78%] flex-col items-start">
          <span className="text-[17px] font-extrabold leading-none tracking-[0.01em] uppercase">{label}</span>
          {isCompletedReflection ? (
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold leading-none text-burgundy shadow-[0_6px_14px_rgba(122,38,53,0.12)]">
                <span aria-hidden="true" className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-golden text-white">
                  <svg viewBox="0 0 12 12" className="h-2 w-2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.2 6.2 4.8 8.7 9.8 3.4" />
                  </svg>
                </span>
                Done today
              </span>
              <span className="text-[11px] font-extrabold leading-none text-white drop-shadow-sm">{displayStatus}</span>
            </div>
          ) : displayStatus ? (
            <span className="mt-1.5 text-[11px] font-semibold leading-none opacity-85">{displayStatus}</span>
          ) : null}
        </div>
      </motion.button>

      {hasBadge ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.06 }}
          className="pointer-events-none absolute inset-y-0 right-4 z-20 flex items-center"
        >
          <div className="relative h-[66px] w-[66px] flex-shrink-0">
            <img
              src="/badge-star-gold.svg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-contain"
            />
            <span className="relative z-10 flex h-full w-full items-center justify-center text-[16px] font-extrabold leading-none text-white drop-shadow">
              {points}
            </span>
            {isCompletedReflection ? (
              <span aria-hidden="true" className="absolute -right-1 -top-1 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-burgundy shadow-[0_6px_14px_rgba(122,38,53,0.18)]">
                <svg viewBox="0 0 12 12" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.2 6.2 4.8 8.7 9.8 3.4" />
                </svg>
              </span>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </div>
  )
}
