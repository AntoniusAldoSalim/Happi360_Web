'use client'

const OPTIONS = [
  { label: 'Strongly disagree', value: 1 },
  { label: 'Slightly disagree', value: 2 },
  { label: 'Neutral',           value: 3 },
  { label: 'Slightly agree',    value: 4 },
  { label: 'Strongly agree',    value: 5 },
]

export default function LikertScale({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 justify-start">
      {OPTIONS.map((opt) => {
        const selected = value === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`
              px-3 py-1.5 rounded-full text-xs font-semibold border-transparent transition-all
              ${selected
                ? 'bg-rose text-white'
                : 'bg-pink/40 text-burgundy/70 hover:bg-pink/60'}
            `}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
