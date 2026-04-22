'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import api from '@/lib/api'
import ReflectionCard from '@/components/student/ReflectionCard'
import AuthenticatedImage from '@/components/ui/AuthenticatedImage'

const LIKERT = ['Strongly disagree', 'Slightly disagree', 'Neutral', 'Slightly agree', 'Strongly agree']
const MOODS  = [
  { label: 'I feel great',         value: 'great'    },
  { label: "I'm okay",             value: 'okay'     },
  { label: "I'm not feeling good", value: 'not_good' },
]

function TextBox({ children }) {
  return (
    <div className="w-full border border-burgundy/30 rounded-2xl px-4 py-3 bg-[#FFF5F0] text-burgundy font-semibold text-sm leading-relaxed">
      {children}
    </div>
  )
}

function TeacherReflectionDetailContent() {
  const router       = useRouter()
  const searchParams = useSearchParams()
  const id           = searchParams.get('id')
  const date         = searchParams.get('date')

  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id || !date) return
    api.get(`/api/teacher/students/${id}/reflections/${date}/`)
      .then((res) => setData(res.data))
      .finally(() => setLoading(false))
  }, [id, date])

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-burgundy font-bold">Loading…</p>
      </div>
    )
  }

  const { prompt, student_reflection: sr, parent_reflection: pr, extra_reflection: er } = data ?? {}

  return (
    <main className="flex-1 px-8 py-6">
      <div className="max-w-2xl mx-auto flex items-start gap-4">

        {/* Back button — left side */}
        <button
          onClick={() => router.back()}
          className="mt-6 hover:opacity-70 flex-shrink-0"
          aria-label="Go back"
        >
          <img src="/back%20button.svg" alt="" className="w-10 h-10" />
        </button>

        {/* Reflection cards */}
        <div className="flex-1 flex flex-col gap-4">

          {/* ── Student Reflection ── */}
          <ReflectionCard color="golden" title="My Student Reflection" badgePoints={40} prompt={prompt} existing={null}>
            {sr ? (
              <div className="flex flex-col gap-4">
                {prompt?.student_statement && (
                  <p className="text-burgundy font-semibold text-sm">{prompt.student_statement}</p>
                )}

                {/* Read-only emoji row */}
                <div className="flex gap-4 justify-start">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <span
                      key={rating}
                      className={`w-12 h-12 rounded-full flex-shrink-0 inline-block transition-all duration-150 ${
                        sr.emoji_rating === rating
                          ? 'scale-125 ring-4 ring-golden ring-offset-2 opacity-100'
                          : 'opacity-50'
                      }`}
                    >
                      <img src={`/emoji-${rating}.svg`} alt={`Rating ${rating}`} className="w-full h-full" />
                    </span>
                  ))}
                </div>

                {prompt?.student_followup && (
                  <p className="text-burgundy font-semibold text-sm">{prompt.student_followup}</p>
                )}
                <TextBox>{sr.text_response}</TextBox>

                {sr.photo && (
                  <>
                    <p className="text-burgundy font-semibold text-sm">Share a picture from your day.</p>
                    <AuthenticatedImage src={sr.photo} alt="Reflection photo" className="w-36 h-36 object-cover rounded-2xl" />
                  </>
                )}
              </div>
            ) : (
              <p className="text-burgundy/40 font-semibold text-sm">Not submitted</p>
            )}
          </ReflectionCard>

          {/* ── Parent Reflection ── */}
          <ReflectionCard color="pink" title="My Parent Reflection" badgePoints={40} prompt={prompt} existing={null}>
            {pr ? (
              <div className="flex flex-col gap-4">
                {prompt?.parent_statement && (
                  <p className="text-burgundy font-semibold text-sm">{prompt.parent_statement}</p>
                )}

                {/* Read-only Likert pills */}
                <div className="flex flex-wrap gap-2">
                  {LIKERT.map((label, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                        pr.likert_rating === i + 1
                          ? 'bg-rose text-white'
                          : 'bg-pink/40 text-burgundy/70'
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {prompt?.parent_followup && (
                  <p className="text-burgundy font-semibold text-sm">{prompt.parent_followup}</p>
                )}
                <TextBox>{pr.text_response}</TextBox>
              </div>
            ) : (
              <p className="text-burgundy/40 font-semibold text-sm">Not submitted</p>
            )}
          </ReflectionCard>

          {/* ── Extra Reflection ── */}
          <ReflectionCard color="orange" title="Extra Reflection" badgePoints={40} prompt={null} existing={null}>
            {er ? (
              <div className="flex flex-col gap-4">
                <p className="text-burgundy font-semibold text-sm">
                  {prompt?.extra_statement || 'How are you feeling today, really?'}
                </p>

                {/* Read-only mood pills */}
                <div className="flex flex-wrap gap-2">
                  {MOODS.map(({ label, value }) => (
                    <span
                      key={value}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                        er.mood === value
                          ? 'bg-rose text-white'
                          : 'bg-pink/40 text-burgundy/70'
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <p className="text-burgundy font-semibold text-sm">
                  {prompt?.extra_followup || 'What made today feel this way?'}
                </p>
                <TextBox>{er.text_response}</TextBox>
              </div>
            ) : (
              <p className="text-burgundy/40 font-semibold text-sm">Not submitted</p>
            )}
          </ReflectionCard>

        </div>
      </div>
    </main>
  )
}

export default function TeacherReflectionDetailPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center">
        <p className="text-burgundy font-bold">Loading…</p>
      </div>
    }>
      <TeacherReflectionDetailContent />
    </Suspense>
  )
}
