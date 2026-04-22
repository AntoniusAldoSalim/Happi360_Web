'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

const COLS = [
  { key: 'student_name', label: 'Student Name', color: 'bg-golden', text: 'text-white' },
  { key: 'parent_name', label: 'Parent Name', color: 'bg-pink', text: 'text-burgundy' },
  { key: 'points', label: 'Points', color: 'bg-rose', text: 'text-white' },
  { key: 'teacher', label: 'Teacher', color: 'bg-orange', text: 'text-white' },
  { key: 'class_name', label: 'Class', color: 'bg-golden', text: 'text-white' },
  { key: 'last_active', label: 'Last Active', color: 'bg-pink', text: 'text-burgundy' },
]

export default function StudentTable({ students }) {
  const router = useRouter()

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="premium-surface overflow-x-auto rounded-[30px] p-3">
      <table className="w-full overflow-hidden rounded-[24px] bg-white/88 text-sm">
        <thead>
          <tr>
            {COLS.map((column) => (
              <th key={column.key} className={`${column.color} ${column.text} px-4 py-3 text-center font-extrabold whitespace-nowrap`}>
                {column.label}
              </th>
            ))}
            <th className="bg-orange px-4 py-3 text-center font-extrabold text-white">Forms</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <motion.tr
              key={student.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.025 }}
              className="border-b border-[#F3E3DF] transition-colors duration-200 hover:bg-[#FFF7F4] last:border-b-0"
            >
              <td className="px-4 py-4 font-semibold text-burgundy">{student.student_name}</td>
              <td className="px-4 py-4 font-semibold text-burgundy">{student.parent_name}</td>
              <td className="px-4 py-4 font-bold text-burgundy">{student.points}</td>
              <td className="px-4 py-4 font-semibold text-burgundy">{student.teacher}</td>
              <td className="px-4 py-4 font-semibold text-burgundy">{student.class_name}</td>
              <td className="px-4 py-4 font-semibold text-burgundy">{student.last_active || '--'}</td>
              <td className="px-4 py-4">
                <button
                  type="button"
                  onClick={() => router.push(`/teacher/students/detail?id=${student.id}`)}
                  className="font-bold text-burgundy underline-offset-4 transition-opacity hover:opacity-70 hover:underline whitespace-nowrap"
                >
                  See all forms
                </button>
              </td>
            </motion.tr>
          ))}
          {students.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-6 py-12 text-center text-sm font-semibold text-burgundy/45">
                No students found.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </motion.div>
  )
}
