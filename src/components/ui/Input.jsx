'use client'

import { useState } from 'react'

const inputBaseClass = `
  premium-focus w-full rounded-2xl border border-[#E9C6C0] bg-white/92 px-4 py-3
  text-burgundy placeholder:text-burgundy/35 shadow-[0_10px_25px_rgba(161,41,59,0.06)]
`

export function Input({ label, type = 'text', className = '', ...props }) {
  return (
    <div className="w-full">
      {label ? <label className="mb-1.5 block text-sm font-semibold text-burgundy/82">{label}</label> : null}
      <input type={type} className={`${inputBaseClass} ${className}`} {...props} />
    </div>
  )
}

export function PasswordInput({ label, className = '', ...props }) {
  const [show, setShow] = useState(false)

  return (
    <div className="w-full">
      {label ? <label className="mb-1.5 block text-sm font-semibold text-burgundy/82">{label}</label> : null}
      <div className="relative">
        <input type={show ? 'text' : 'password'} className={`${inputBaseClass} pr-12 ${className}`} {...props} />
        <button
          type="button"
          onClick={() => setShow((state) => !state)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-burgundy/55 transition-colors hover:bg-[#FFF2EE] hover:text-burgundy"
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
              <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
