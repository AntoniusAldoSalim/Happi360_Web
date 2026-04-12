'use client'

const RATINGS = [1, 2, 3, 4, 5]

export default function EmojiSelector({ value, onChange }) {
  return (
    <div className="flex gap-4 justify-start">
      {RATINGS.map((rating) => {
        const selected = value === rating
        return (
          <button
            key={rating}
            type="button"
            onClick={() => onChange(rating)}
            className={`
              w-12 h-12 rounded-full flex-shrink-0 transition-all duration-150
              ${selected ? 'scale-125 ring-4 ring-golden ring-offset-2' : 'hover:scale-110'}
              ${value != null && !selected ? 'opacity-50' : 'opacity-100'}
            `}
          >
            <img
              src={`/emoji-${rating}.svg`}
              alt={`Rating ${rating}`}
              className="w-full h-full"
            />
          </button>
        )
      })}
    </div>
  )
}
