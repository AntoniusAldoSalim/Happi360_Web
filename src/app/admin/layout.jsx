'use client'

import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { signOut } from 'firebase/auth'
import Link from 'next/link'

import AuthLoadingScreen from '@/components/auth/AuthLoadingScreen'
import { auth } from '@/lib/firebase'
import { useAuthStore } from '@/store/authStore'

const navItems = [
  { href: '/admin/prompts', label: 'Prompts' },
  { href: '/admin/students', label: 'Students' },
  { href: '/admin/teachers', label: 'Teachers' },
  { href: '/admin/admins', label: 'Admins' },
  { href: '/admin/quotes', label: 'Quotes' },
]

export default function AdminLayout({ children }) {
  const pathname = usePathname()
  const router = useRouter()
  const { role, status, hasHydrated, clear } = useAuthStore()

  useEffect(() => {
    if (!hasHydrated || status === 'booting') return
    if (status !== 'authenticated' || role !== 'ADMIN') {
      router.replace('/login')
    }
  }, [hasHydrated, role, router, status])

  if (!hasHydrated || status === 'booting') {
    return <AuthLoadingScreen label="Loading your admin dashboard..." detail="Bringing your controls, records, and moderation tools online." />
  }

  if (status !== 'authenticated' || role !== 'ADMIN') {
    return <AuthLoadingScreen label="Redirecting to login..." detail="Refreshing access before entering the admin space." />
  }

  async function handleSignOut() {
    await signOut(auth)
    clear()
    router.replace('/login')
  }

  return (
    <div className="flex min-h-screen bg-beige/70">
      <motion.aside initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="m-4 flex min-h-[calc(100vh-2rem)] w-64 shrink-0 flex-col rounded-[32px] bg-burgundy px-5 py-7 shadow-[0_24px_60px_rgba(92,12,25,0.28)]">
        <div className="mb-6 border-b border-white/12 pb-5">
          <img src="/Happi360.svg" alt="Happi360" className="mb-2 h-10" />
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Admin Console</span>
        </div>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-2xl px-4 py-3 text-sm font-bold transition-all ${active ? 'bg-white text-burgundy shadow-[0_14px_30px_rgba(255,255,255,0.16)]' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <button type="button" onClick={handleSignOut} className="mt-auto rounded-2xl border border-white/14 px-4 py-3 text-left text-sm font-semibold text-white/70 transition-colors hover:bg-white/10 hover:text-white">
          Sign Out
        </button>
      </motion.aside>

      <main className="flex-1 overflow-auto p-4 pl-0">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="premium-surface min-h-[calc(100vh-2rem)] rounded-[36px]">
          {children}
        </motion.div>
      </main>
    </div>
  )
}
