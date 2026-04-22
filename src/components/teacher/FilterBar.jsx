'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

function DropdownPill({ bg, pillText, label, value, onChange, options, optionClass }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    function handle(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [open])

  const selected = options.find((option) => option.value === value)

  return (
    <div className="relative z-[80] flex-shrink-0" ref={ref}>
      <motion.button
        type="button"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setOpen((state) => !state)}
        className={`premium-focus flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold ${bg} ${pillText}`}
      >
        <span>{selected ? selected.label : label}</span>
        <svg
          className={`h-3 w-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 4l4 4 4-4" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            className="premium-surface absolute left-0 top-full z-[120] mt-2 min-w-max rounded-[22px] px-3 py-3"
          >
            <div className="flex flex-col gap-1.5">
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value === value ? '' : option.value)
                    setOpen(false)
                  }}
                  className={`rounded-xl px-3 py-2 text-left text-sm font-bold transition-colors hover:bg-[#FFF7F3] ${optionClass} ${option.value === value ? 'bg-[#FFF4EF] opacity-70' : ''}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default function FilterBar({ filters, options, onChange, onSearch, searchQuery, onSearchChange }) {
  const teacherOptions = options.teachers?.map((teacher) => ({ value: String(teacher.id), label: teacher.full_name })) ?? []
  const classOptions = options.classes?.map((item) => ({ value: item, label: item })) ?? []
  const pointsOptions = [{ value: 'high', label: 'High to Low' }, { value: 'low', label: 'Low to High' }]
  const activeOptions = [{ value: 'recent', label: 'Most Recent' }, { value: 'least', label: 'Least Recent' }]

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative z-[70] flex flex-wrap items-center gap-3">
      <div className="premium-surface flex min-w-0 flex-1 items-center gap-2 rounded-full px-4 py-2.5">
        <svg className="h-4 w-4 flex-shrink-0 text-burgundy" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && onSearch()}
          placeholder="Search by student, parent, or teacher..."
          className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-burgundy placeholder:text-burgundy/38 focus:outline-none"
        />

        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={onSearch}
          className="premium-focus flex-shrink-0 rounded-full bg-burgundy px-5 py-1.5 text-sm font-bold text-white"
        >
          Search
        </motion.button>
      </div>

      <div className="premium-surface flex flex-shrink-0 flex-wrap items-center gap-2 rounded-full px-4 py-2.5">
        <span className="text-sm font-semibold whitespace-nowrap text-burgundy/70">Sort by</span>

        <DropdownPill bg="bg-orange" pillText="text-white" label="Teacher" value={filters.teacher_id} onChange={(value) => onChange('teacher_id', value)} options={teacherOptions} optionClass="text-burgundy" />
        <DropdownPill bg="bg-golden" pillText="text-white" label="Class" value={filters.class_name} onChange={(value) => onChange('class_name', value)} options={classOptions} optionClass="text-golden" />
        <DropdownPill bg="bg-rose" pillText="text-white" label="Points" value={filters.points_order} onChange={(value) => onChange('points_order', value)} options={pointsOptions} optionClass="text-burgundy" />
        <DropdownPill bg="bg-pink" pillText="text-burgundy" label="Last Active" value={filters.active_order} onChange={(value) => onChange('active_order', value)} options={activeOptions} optionClass="text-burgundy/70" />
      </div>
    </motion.div>
  )
}
