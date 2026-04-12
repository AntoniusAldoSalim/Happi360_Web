'use client'

const BANNER_MAP = {
  golden: '/student-banner.png',
  pink:   '/parent-banner.png',
  orange: '/extra-banner.png',
}

const COLOR_MAP = {
  golden: { headerBg: 'bg-golden', headerText: 'text-white',    dayChipBg: 'bg-golden',  bannerBg: 'bg-golden/10'  },
  pink:   { headerBg: 'bg-pink',   headerText: 'text-burgundy', dayChipBg: 'bg-golden',  bannerBg: 'bg-pink/10'    },
  orange: { headerBg: 'bg-orange', headerText: 'text-white',    dayChipBg: 'bg-orange',  bannerBg: 'bg-orange/10'  },
}

export default function ReflectionCard({ color = 'golden', title, badgePoints, prompt, existing, children }) {
  const theme = COLOR_MAP[color] ?? COLOR_MAP.golden

  return (
    <div className="bg-white rounded-3xl shadow-md overflow-hidden">

      {/* Colored header + badge */}
      <div className={`relative overflow-hidden ${theme.headerBg} px-8 h-20 flex items-center`}>
        <img src={BANNER_MAP[color]} alt="" aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none" />
        <h1 className={`${theme.headerText} font-extrabold text-xl pr-20 relative z-10`}>{title}</h1>
        <div className="absolute right-4 top-3 w-16 h-16 flex items-center justify-center pointer-events-none z-10">
          <img src="/badge-star-gold.svg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full" />
          <span className="relative z-10 text-white font-extrabold text-base drop-shadow">{badgePoints}</span>
        </div>
      </div>

      {/* Prompt chips — Week always golden-filled, theme always burgundy, day varies by color */}
      {prompt && (
        <div className="flex gap-2 flex-wrap px-8 pt-5 pb-1">
          <span className="bg-golden text-white font-bold text-sm px-4 py-1.5 rounded-full">
            Week {prompt.week_number}
          </span>
          <span className="bg-burgundy text-white font-bold text-sm px-4 py-1.5 rounded-full">
            {prompt.theme}
          </span>
          {prompt.day_of_week && (
            <span className={`${theme.dayChipBg} text-white font-bold text-sm px-4 py-1.5 rounded-full`}>
              {prompt.day_of_week}
            </span>
          )}
        </div>
      )}

      {/* Form body */}
      <div className="px-8 pb-8 pt-4">
        {existing && (
          <p className={`text-sm text-burgundy/60 font-semibold mb-4 ${theme.bannerBg} rounded-xl px-4 py-2`}>
            You&apos;ve already submitted today — you can update your reflection below.
          </p>
        )}
        {children}
      </div>
    </div>
  )
}
