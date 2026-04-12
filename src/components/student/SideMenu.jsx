'use client'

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
    <div className="w-[290px] max-w-[calc(100vw-2rem)] bg-[#FFF9F6] rounded-[26px] shadow-xl py-5 px-6">
      <div className="flex items-center justify-between mb-5">
        <span className="text-golden font-medium text-[18px] leading-none uppercase">Menu</span>
        <button
          onClick={onClose}
          className="text-golden font-light text-[24px] leading-none hover:opacity-60 transition-opacity"
          aria-label="Close menu"
        >
          &times;
        </button>
      </div>

      <nav className="flex flex-col gap-3">
        {menuItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex items-center gap-3 text-left rounded-2xl hover:opacity-80 transition-opacity"
          >
            <img src={item.icon} alt="" aria-hidden="true" className="w-8 h-8 flex-shrink-0" />
            <span className="text-burgundy font-medium text-[18px] leading-[1.1]">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
