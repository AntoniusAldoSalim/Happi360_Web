'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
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
    if (!menuOpen) return undefined

    function handleClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [menuOpen])

  async function handleSignOut() {
    await signOut(auth)
    clear()
    router.replace('/login')
  }

  return (
    <motion.header initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} className="relative z-[90] flex justify-center px-6 pb-3 pt-3 md:px-10">
      <div className="premium-surface relative flex w-full max-w-[1060px] items-center justify-between rounded-full px-6 py-3 md:px-7">
        <img src="/Happi360.png" alt="Happi360" className="h-8 md:h-[34px]" />

        <div className="flex items-center gap-2.5" ref={menuRef}>
          {showMenu ? (
            <div className="relative">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMenuOpen((state) => !state)}
                className="premium-focus rounded-full bg-golden px-[21px] py-[8px] text-[12px] font-semibold leading-none text-white shadow-[0_10px_24px_rgba(245,166,35,0.26)]"
              >
                menu
              </motion.button>

              <AnimatePresence>
                {menuOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.24 }}
                    className="absolute right-0 top-full z-[110] mt-4"
                  >
                    <SideMenu onClose={() => setMenuOpen(false)} />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ) : null}

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSignOut}
            className="premium-focus rounded-full bg-burgundy px-[21px] py-[8px] text-[12px] font-semibold leading-none text-white shadow-[0_10px_24px_rgba(161,41,59,0.2)]"
          >
            sign out
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}
