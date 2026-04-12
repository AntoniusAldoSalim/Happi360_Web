'use client'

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

  return (
    <div className="relative w-full h-[90px]">
      <button
        onClick={onClick}
        className={`
          relative overflow-hidden
          w-full h-full flex items-center
          ${hasBadge ? 'pl-6 pr-22' : 'pl-6 pr-6'}
          text-white shadow-sm hover:shadow-md transition-all
          ${colorMap[color] ?? colorMap.golden}
          ${done ? 'opacity-72' : 'opacity-100'}
        `}
        style={{
          borderRadius: '22px',
        }}
      >
        {banner && (
          <img
            src={banner}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          />
        )}

        <div className="flex flex-col items-start relative z-10 max-w-[78%]">
          <span className="leading-none text-[17px] font-extrabold uppercase tracking-[0.01em]">{label}</span>
          {(statusText || done) && (
            <span className="text-[11px] font-semibold opacity-85 mt-1.5 normal-case tracking-normal leading-none">
              {statusText || 'Done'}
            </span>
          )}
        </div>
      </button>

      {hasBadge && (
        <div className="absolute right-1 top-1/2 -translate-y-1/2 w-[68px] h-[68px] flex items-center justify-center pointer-events-none">
          <img
            src="/badge-star-gold.svg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full"
          />
          <span className="relative z-10 text-white font-extrabold text-[16px] leading-none drop-shadow">
            {points}
          </span>
        </div>
      )}
    </div>
  )
}
