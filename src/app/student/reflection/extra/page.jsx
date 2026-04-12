'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import Button from '@/components/ui/Button'
import ErrorBanner from '@/components/ui/ErrorBanner'
import PageShell from '@/components/student/PageShell'
import ReflectionCard from '@/components/student/ReflectionCard'
import MoodSelector from '@/components/student/MoodSelector'

export default function ExtraReflectionPage() {
  const router = useRouter()
  const [existing, setExisting] = useState(null)
  const [prompt, setPrompt] = useState(null)
  const [mood, setMood] = useState(null)
  const [textResponse, setTextResponse] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const homeRes = await api.get('/api/student/home/')
        setPrompt(homeRes.data.today_prompt)
        if (homeRes.data.completion?.extra_done) {
          const detailRes = await api.get(`/api/student/reflections/${homeRes.data.today}/`)
          const refl = detailRes.data.extra_reflection
          if (refl) {
            setExisting(refl)
            setMood(refl.mood)
            setTextResponse(refl.text_response)
          }
        }
      } catch {
        // Non-fatal — form can still be shown
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!mood) { setError('Please select a mood.'); return }
    if (!textResponse.trim()) { setError('Please write a response.'); return }
    setError('')
    setSaving(true)
    try {
      const payload = { mood, text_response: textResponse }
      if (existing) {
        await api.put('/api/student/reflection/extra/', payload)
      } else {
        await api.post('/api/student/reflection/extra/', payload)
      }
      router.push('/student')
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Something went wrong. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-burgundy font-bold">Loading…</p>
      </div>
    )
  }

  return (
    <PageShell onBack={() => router.back()}>
      <ReflectionCard color="orange" title="Extra Reflection" badgePoints={40} prompt={null} existing={existing}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <p className="text-burgundy font-semibold mb-4">
              {prompt?.extra_statement || 'How are you feeling today?'}
            </p>
            <MoodSelector value={mood} onChange={setMood} />
          </div>

          <div>
            <p className="text-burgundy font-semibold mb-2">
              {prompt?.extra_followup || 'Tell us more about your day.'}
            </p>
            <textarea
              value={textResponse}
              onChange={(e) => setTextResponse(e.target.value)}
              rows={5}
              placeholder="Write your response here…"
              className="w-full border border-burgundy/50 rounded-2xl px-4 py-3 bg-[#FFF5F0] text-burgundy placeholder-burgundy/30 font-semibold resize-none focus:outline-none focus:border-golden"
            />
          </div>

          <ErrorBanner message={error} />

          <Button
            type="submit"
            variant="burgundy"
            disabled={saving}
            className={mood && textResponse.trim() ? '' : 'opacity-30'}
          >
            {saving ? 'Saving…' : 'Finish'}
          </Button>
        </form>
      </ReflectionCard>
    </PageShell>
  )
}
