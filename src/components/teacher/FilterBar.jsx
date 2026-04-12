'use client'

import { useState, useRef, useEffect } from 'react'

function DropdownPill({ bg, pillText, label, value, onChange, options, optionClass }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    function handle(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [open])

  const selected = options.find((o) => o.value === value)

  return (
    <div className="relative flex-shrink-0" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 ${bg} ${pillText} font-bold text-sm px-3 py-1.5 rounded-full hover:opacity-90 transition-all`}
      >
        <span>{selected ? selected.label : label}</span>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 z-50 flex flex-col gap-1.5 min-w-max bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg px-4 py-3">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                onChange(opt.value === value ? '' : opt.value)
                setOpen(false)
              }}
              className={`text-left text-sm font-bold hover:opacity-60 transition-all ${optionClass} ${opt.value === value ? 'opacity-50' : ''}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function FilterBar({ filters, options, onChange, onSearch, searchQuery, onSearchChange }) {
  const teacherOptions  = options.teachers?.map((t) => ({ value: t.full_name, label: t.full_name })) ?? []
  const classOptions    = options.classes?.map((c) => ({ value: c, label: c })) ?? []
  const pointsOptions   = [{ value: 'high', label: 'High to Low' }, { value: 'low', label: 'Low to High' }]
  const activeOptions   = [{ value: 'recent', label: 'Most Recent' }, { value: 'least', label: 'Least Recent' }]

  return (
    <div className="flex items-center gap-3 flex-wrap">

      {/* ── Search pill ── */}
      <div className="flex items-center gap-2 bg-white/80 rounded-full px-4 py-2.5 shadow-sm flex-1 min-w-0">
        <svg className="w-4 h-4 text-burgundy flex-shrink-0" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSearch()}
          placeholder="Enter student/parent/teacher name..."
          className="flex-1 min-w-0 bg-transparent text-sm text-burgundy placeholder-burgundy/40 font-semibold focus:outline-none"
        />

        <button
          onClick={onSearch}
          className="bg-burgundy text-white font-bold text-sm px-5 py-1.5 rounded-full flex-shrink-0 hover:opacity-90 transition-all"
        >
          Search
        </button>
      </div>

      {/* ── Sort pill ── */}
      <div className="flex items-center gap-2 bg-white/80 rounded-full px-4 py-2.5 shadow-sm flex-shrink-0">
        <span className="text-burgundy/70 font-semibold text-sm whitespace-nowrap">Sort by</span>

        <DropdownPill
          bg="bg-orange" pillText="text-white"
          label="Teacher" value={filters.teacher}
          onChange={(v) => onChange('teacher', v)}
          options={teacherOptions}
          optionClass="text-burgundy"
        />

        <DropdownPill
          bg="bg-golden" pillText="text-white"
          label="Class" value={filters.class_name}
          onChange={(v) => onChange('class_name', v)}
          options={classOptions}
          optionClass="text-golden"
        />

        <DropdownPill
          bg="bg-rose" pillText="text-white"
          label="Points" value={filters.points_order}
          onChange={(v) => onChange('points_order', v)}
          options={pointsOptions}
          optionClass="text-burgundy"
        />

        <DropdownPill
          bg="bg-pink" pillText="text-burgundy"
          label="Last Active" value={filters.active_order}
          onChange={(v) => onChange('active_order', v)}
          options={activeOptions}
          optionClass="text-burgundy/50"
        />
      </div>

    </div>
  )
}
