'use client'

import { useState, useRef, useEffect } from 'react'
import { signOut } from 'firebase/auth'
import { useRouter } from 'next/navigation'
import { auth } from '@/lib/firebase'
import { useAuthStore } from '@/store/authStore'
import SideMenu from '@/components/student/SideMenu'

export default function Header({ showMenu = true }) {
  const router = useRouter()
  const { clear } = useAuthStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [menuOpen])

  async function handleSignOut() {
    await signOut(auth)
    clear()
    router.replace('/login')
  }

  return (
    <header className="flex justify-center px-8 pt-3 pb-3 md:px-10">
      <div className="flex items-center justify-between w-full max-w-[1130px] bg-white/95 rounded-full px-6 py-3 shadow-[0_6px_18px_rgba(161,41,59,0.06)] border border-white/90">
        <img src="/Happi360.png" alt="Happi360" className="h-8" />

        <div className="flex items-center gap-2">
          {showMenu && (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="bg-golden text-white font-semibold text-[11px] leading-none whitespace-nowrap px-[18px] py-[7px] rounded-full hover:bg-golden/90 transition-all"
              >
                menu
              </button>

              {menuOpen && (
                <div className="absolute top-full right-0 mt-4 z-50">
                  <SideMenu onClose={() => setMenuOpen(false)} />
                </div>
              )}
            </div>
          )}

          <button
            onClick={handleSignOut}
            className="bg-burgundy text-white font-semibold text-[11px] leading-none whitespace-nowrap px-[18px] py-[7px] rounded-full hover:bg-burgundy/90 transition-all"
          >
            sign out
          </button>
        </div>
      </div>
    </header>
  )
}
