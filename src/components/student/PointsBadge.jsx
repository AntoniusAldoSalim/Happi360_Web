export default function PointsBadge({ points }) {
  return (
    <div className="relative flex items-center justify-center w-36 h-36 md:w-[156px] md:h-[156px] mt-1">
      <img
        src="/badge-star-gold.svg"
        alt=""
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
        onError={(e) => {
          e.currentTarget.style.display = 'none'
          e.currentTarget.nextSibling.style.display = 'flex'
        }}
      />
      <div
        className="absolute inset-0 bg-golden rounded-full shadow-lg hidden items-center justify-center"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col items-center justify-center">
        <span className="text-white font-extrabold text-[32px] md:text-[34px] leading-none drop-shadow">
          {points ?? 0}
        </span>
        <span className="text-white font-bold text-[10px] md:text-[11px] uppercase tracking-[0.08em] drop-shadow">
          Points
        </span>
      </div>
    </div>
  )
}
