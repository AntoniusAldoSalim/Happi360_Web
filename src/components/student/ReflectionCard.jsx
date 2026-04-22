'use client'

import { motion } from 'framer-motion'

import { pageVariants } from '@/components/ui/motion'

const bannerMap = {
  golden: '/student-banner.png',
  pink: '/parent-banner.png',
  orange: '/extra-banner.png',
}

const colorMap = {
  golden: { headerText: 'text-white', dayChipBg: 'bg-golden', bannerBg: 'bg-golden/10' },
  pink: { headerText: 'text-burgundy', dayChipBg: 'bg-golden', bannerBg: 'bg-pink/10' },
  orange: { headerText: 'text-white', dayChipBg: 'bg-orange', bannerBg: 'bg-orange/10' },
}

export default function ReflectionCard({ color = 'golden', title, badgePoints, prompt, existing, children }) {
  const theme = colorMap[color] ?? colorMap.golden

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} className="premium-surface overflow-hidden rounded-[34px]">
      <div className="relative flex h-20 items-center overflow-hidden px-8">
        <img src={bannerMap[color]} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none" />
        <h1 className={`${theme.headerText} relative z-10 pr-20 text-xl font-extrabold`}>{title}</h1>
        <div className="absolute right-4 top-3 z-10 flex h-16 w-16 items-center justify-center pointer-events-none">
          <img src="/badge-star-gold.svg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full" />
          <span className="relative z-10 text-base font-extrabold text-white drop-shadow">{badgePoints}</span>
        </div>
      </div>

      {prompt ? (
        <div className="flex flex-wrap gap-2 px-8 pb-1 pt-5">
          <span className="rounded-full bg-golden px-4 py-1.5 text-sm font-bold text-white">Week {prompt.week_number}</span>
          <span className="rounded-full bg-burgundy px-4 py-1.5 text-sm font-bold text-white">{prompt.theme}</span>
          {prompt.day_of_week ? (
            <span className={`${theme.dayChipBg} rounded-full px-4 py-1.5 text-sm font-bold text-white`}>{prompt.day_of_week}</span>
          ) : null}
        </div>
      ) : null}

      <div className="px-8 pb-8 pt-4">
        {existing ? (
          <p className={`mb-4 rounded-2xl px-4 py-3 text-sm font-semibold text-burgundy/65 ${theme.bannerBg}`}>
            You have already submitted today. You can still refine your reflection below.
          </p>
        ) : null}
        {children}
      </div>
    </motion.div>
  )
}
