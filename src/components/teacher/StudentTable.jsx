'use client'

import { useRouter } from 'next/navigation'

const COLS = [
  { key: 'student_name', label: 'Student Name', color: 'bg-golden', text: 'text-white'    },
  { key: 'parent_name',  label: 'Parent Name',  color: 'bg-pink',   text: 'text-burgundy' },
  { key: 'points',       label: 'Points',        color: 'bg-rose',   text: 'text-white'    },
  { key: 'teacher',      label: 'Teacher',        color: 'bg-orange', text: 'text-white'    },
  { key: 'class_name',   label: 'Class',          color: 'bg-golden', text: 'text-white'    },
  { key: 'last_active',  label: 'Last Active',    color: 'bg-pink',   text: 'text-burgundy' },
]

export default function StudentTable({ students }) {
  const router = useRouter()

  return (
    <div className="overflow-x-auto rounded-2xl shadow-sm">
      <table className="w-full bg-white text-sm">
        <thead>
          <tr>
            {COLS.map((col) => (
              <th
                key={col.key}
                className={`${col.color} ${col.text} font-extrabold px-4 py-3 text-center whitespace-nowrap`}
              >
                {col.label}
              </th>
            ))}
            <th className="bg-orange text-white font-extrabold px-4 py-3 text-center">Forms</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id} className="border-b border-beige hover:bg-beige/50 transition-colors">
              <td className="px-4 py-3 text-burgundy font-semibold">{s.student_name}</td>
              <td className="px-4 py-3 text-burgundy font-semibold">{s.parent_name}</td>
              <td className="px-4 py-3 text-burgundy font-bold">{s.points}</td>
              <td className="px-4 py-3 text-burgundy font-semibold">{s.teacher}</td>
              <td className="px-4 py-3 text-burgundy font-semibold">{s.class_name}</td>
              <td className="px-4 py-3 text-burgundy font-semibold">{s.last_active || '—'}</td>
              <td className="px-4 py-3">
                <button
                  onClick={() => router.push(`/teacher/students/detail?id=${s.id}`)}
                  className="text-burgundy underline font-bold hover:opacity-70 whitespace-nowrap"
                >
                  See all forms
                </button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan={7} className="text-center text-burgundy/40 font-semibold py-8">
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
