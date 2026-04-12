'use client'

export default function PageShell({ onBack, children, maxWidth = 'max-w-2xl' }) {
  return (
    <main className="flex-1 px-8 py-6">
      <div className={`${maxWidth} mx-auto flex items-start gap-6`}>
        <button
          onClick={onBack}
          className="mt-4 hover:opacity-70 flex-shrink-0"
          aria-label="Go back"
        >
          <img src="/back%20button.svg" alt="" className="w-10 h-10" />
        </button>
        <div className="flex-1">{children}</div>
      </div>
    </main>
  )
}
