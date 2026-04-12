'use client'

export default function AuthLoadingScreen({ label = 'Loading...' }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F6EDEE]">
      <p className="text-burgundy font-bold text-lg">{label}</p>
    </div>
  )
}
