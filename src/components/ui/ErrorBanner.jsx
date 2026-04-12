export default function ErrorBanner({ message }) {
  if (!message) return null
  return (
    <div className="flex items-center gap-2 bg-peach border border-orange/40 text-burgundy rounded-xl px-4 py-3 text-sm font-semibold">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0 text-orange" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M12 2a10 10 0 100 20A10 10 0 0012 2zm1 14a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 002 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
      {message}
    </div>
  )
}
