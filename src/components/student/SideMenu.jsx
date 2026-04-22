'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

const menuItems = [
  { label: 'My Profile', path: '/student/profile', icon: '/menu-icon-profile.svg' },
  { label: 'My Student Reflection', path: '/student/reflection/student', icon: '/menu-icon-student-reflection.svg' },
  { label: 'My Parent Reflection', path: '/student/reflection/parent', icon: '/menu-icon-parent-reflection.svg' },
  { label: 'Extra Reflection', path: '/student/reflection/extra', icon: '/menu-icon-extra-reflection.svg' },
  { label: 'Share Some News', path: '/student/news', icon: '/menu-icon-share-news.svg' },
  { label: 'See All Reflections', path: '/student/reflections', icon: '/menu-icon-all-reflections.svg' },
]

export default function SideMenu({ onClose }) {
  const router = useRouter()

  function navigate(path) {
    onClose()
    router.push(path)
  }

  return (
    <motion.div className="premium-surface w-[292px] max-w-[calc(100vw-2rem)] rounded-[28px] px-6 py-5">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-[18px] font-medium uppercase leading-none text-golden">Menu</span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1 text-[24px] font-light leading-none text-golden transition-opacity hover:opacity-60"
          aria-label="Close menu"
        >
          &times;
        </button>
      </div>

      <nav className="flex flex-col gap-3">
        {menuItems.map((item, index) => (
          <motion.button
            key={item.path}
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 + index * 0.03 }}
            onClick={() => navigate(item.path)}
            className="group flex items-center gap-3 rounded-2xl px-1 py-1 text-left transition-colors hover:bg-white/65"
          >
            <img src={item.icon} alt="" aria-hidden="true" className="h-8 w-8 flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.04]" />
            <span className="text-[18px] font-medium leading-[1.1] text-burgundy">{item.label}</span>
          </motion.button>
        ))}
      </nav>
    </motion.div>
  )
}
