'use client'

const OPTIONS = [
  { label: 'I feel great',         value: 'great'    },
  { label: "I'm okay",             value: 'okay'     },
  { label: "I'm not feeling good", value: 'not_good' },
]

export default function MoodSelector({ value, onChange }) {
  return (
    <div className="flex gap-2 justify-start flex-wrap">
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
