'use client'

function Spinner() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 animate-spin" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.22" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

const variants = {
  burgundy: 'bg-burgundy text-white shadow-[0_12px_24px_rgba(161,41,59,0.18)] hover:bg-[#8F2233]',
  golden: 'bg-golden text-white shadow-[0_12px_24px_rgba(245,166,35,0.22)] hover:bg-[#E9A219]',
  pink: 'bg-pink text-burgundy shadow-[0_12px_24px_rgba(255,169,162,0.18)] hover:bg-[#FFB9B2]',
  orange: 'bg-orange text-white shadow-[0_12px_24px_rgba(255,98,0,0.2)] hover:bg-[#F25E00]',
  rose: 'bg-rose text-white shadow-[0_12px_24px_rgba(212,133,122,0.2)] hover:bg-[#C87468]',
  outline: 'bg-white/85 border border-[#EFD6D0] text-burgundy shadow-[0_10px_24px_rgba(161,41,59,0.08)] hover:bg-white',
}

export default function Button({
  children,
  variant = 'burgundy',
  className = '',
  loading = false,
  leftIcon = null,
  disabled,
  ...props
}) {
  return (
    <button
      className={`
        premium-focus relative inline-flex items-center justify-center gap-2 self-start overflow-hidden
        rounded-full px-6 py-2.5 text-sm font-bold tracking-[0.01em]
        transition-[transform,box-shadow,background-color,opacity] duration-300 ease-[var(--ease-premium)]
        hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985]
        disabled:pointer-events-none disabled:translate-y-0 disabled:scale-100 disabled:opacity-55
        ${variants[variant] ?? variants.burgundy}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.24),transparent_58%)]" />
      <span className="relative z-10 inline-flex items-center gap-2">
        {loading ? <Spinner /> : leftIcon}
        <span>{children}</span>
      </span>
    </button>
  )
}
