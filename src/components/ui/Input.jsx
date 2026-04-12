'use client'

import { useState } from 'react'

export function Input({ label, type = 'text', className = '', ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-burgundy mb-1">
          {label}
        </label>
      )}
      <input
        type={type}
        className={`
          w-full border-2 border-burgundy rounded-xl px-4 py-2.5
          text-burgundy placeholder-burgundy/40 bg-white
          focus:outline-none focus:ring-2 focus:ring-golden
          ${className}
        `}
        {...props}
      />
    </div>
  )
}

export function PasswordInput({ label, className = '', ...props }) {
  const [show, setShow] = useState(false)

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-burgundy mb-1">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          className={`
            w-full border-2 border-burgundy rounded-xl px-4 py-2.5 pr-12
            text-burgundy placeholder-burgundy/40 bg-white
            focus:outline-none focus:ring-2 focus:ring-golden
            ${className}
          `}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-burgundy opacity-60 hover:opacity-100"
        >
          {show ? (
            // Eye-off icon
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
              <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" />
            </svg>
          ) : (
            // Eye icon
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
