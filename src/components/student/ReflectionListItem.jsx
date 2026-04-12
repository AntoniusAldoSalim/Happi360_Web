'use client'

import { useRouter } from 'next/navigation'

function Dot({ done, colorClass, borderClass }) {
  return (
    <span
      className={`w-7 h-7 rounded-full inline-block flex-shrink-0 ${
        done ? colorClass : `border-2 ${borderClass} bg-transparent`
      }`}
    />
  )
}

export default function ReflectionListItem({ date, dateFormatted, studentDone, parentDone, extraDone, onNavigate }) {
  const router = useRouter()

  function handleClick() {
    if (onNavigate) {
      onNavigate(date)
    } else {
      router.push(`/student/reflections/detail?date=${date}`)
    }
  }

  return (
    <div className="border border-burgundy/40 rounded-full px-5 py-3 flex items-center justify-between bg-white">
      <span className="text-burgundy font-bold text-sm">{dateFormatted}</span>

      <div className="flex items-center gap-5">
        <div className="flex gap-2.5 items-center">
          <Dot done={studentDone} colorClass="bg-golden" borderClass="border-golden" />
          <Dot done={parentDone}  colorClass="bg-pink"   borderClass="border-pink"   />
          <Dot done={extraDone}   colorClass="bg-orange" borderClass="border-orange" />
        </div>

        <button
          onClick={handleClick}
          className="text-burgundy hover:opacity-70 transition-all flex-shrink-0"
          aria-label="View day detail"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 21l21-9L2 3v7l15 2-15 2z"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
