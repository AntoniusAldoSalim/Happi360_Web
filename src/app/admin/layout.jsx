'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { signOut } from 'firebase/auth'
import Link from 'next/link'
import { auth } from '@/lib/firebase'
import AuthLoadingScreen from '@/components/auth/AuthLoadingScreen'
import { useAuthStore } from '@/store/authStore'

const NAV_ITEMS = [
  { href: '/admin/prompts', label: 'Prompts' },
  { href: '/admin/students', label: 'Students' },
  { href: '/admin/teachers', label: 'Teachers' },
  { href: '/admin/admins', label: 'Admins' },
  { href: '/admin/quotes', label: 'Quotes' },
]

export default function AdminLayout({ children }) {
  const router = useRouter()
  const { role, status, hasHydrated, clear } = useAuthStore()

  useEffect(() => {
    if (!hasHydrated || status === 'booting') return
    if (status !== 'authenticated' || role !== 'ADMIN') {
      router.replace('/login')
    }
  }, [hasHydrated, role, router, status])

  if (!hasHydrated || status === 'booting') {
    return <AuthLoadingScreen label="Loading your admin dashboard..." />
  }

  if (status !== 'authenticated' || role !== 'ADMIN') {
    return <AuthLoadingScreen label="Redirecting to login..." />
  }

  async function handleSignOut() {
    await signOut(auth)
    clear()
    router.replace('/login')
  }

  return (
    <div className="min-h-screen bg-beige flex">
      <aside className="w-56 bg-burgundy min-h-screen flex flex-col py-8 px-5 gap-3 shrink-0">
        <div className="mb-4">
          <img src="/Happi360.svg" alt="Happi360" className="h-10 mb-1" />
          <span className="block text-xs font-semibold text-white/60">Admin</span>
        </div>

        <nav className="flex flex-col gap-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-white/80 hover:text-white font-bold text-sm px-3 py-2 rounded-xl hover:bg-white/10 transition-all"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto">
          <button
            onClick={handleSignOut}
            className="text-white/60 hover:text-white font-semibold text-sm px-3 py-2 rounded-xl hover:bg-white/10 transition-all w-full text-left"
          >
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}
