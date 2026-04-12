'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'

import Button from '@/components/ui/Button'
import ErrorBanner from '@/components/ui/ErrorBanner'
import LikertScale from '@/components/student/LikertScale'
import PageShell from '@/components/student/PageShell'
import ReflectionCard from '@/components/student/ReflectionCard'
import api from '@/lib/api'

function PasscodeGate({ onUnlock }) {
  const [digits, setDigits] = useState(['', '', '', ''])
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)
  const inputRefs = useRef([])

  const filled = digits.every((digit) => digit !== '')

  function handleInput(index, raw) {
    const digit = raw.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[index] = digit
    setDigits(next)
    setError('')
    if (digit && index < 3) inputRefs.current[index + 1]?.focus()
  }

  function handleKeyDown(index, event) {
    if (event.key !== 'Backspace') return
    if (digits[index]) {
      const next = [...digits]
      next[index] = ''
      setDigits(next)
      return
    }
    if (index > 0) inputRefs.current[index - 1]?.focus()
  }

  async function handleUnlock() {
    if (!filled || checking) return
    setChecking(true)
    setError('')
    try {
      const res = await api.post('/api/student/verify-parent-passcode/', {
        passcode: digits.join(''),
      })
      if (res.data.valid) {
        onUnlock(res.data.verification_token ?? null)
      } else {
        setError(res.data.detail || 'Incorrect 4-digit code. Please try again.')
        setDigits(['', '', '', ''])
        inputRefs.current[0]?.focus()
      }
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Could not verify passcode. Please try again.')
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-burgundy font-semibold text-sm">
        Enter the 4-digit code shared from the student profile to access the parent portal.
      </p>

      <div className="flex gap-8">
        {digits.map((digit, index) => (
          <div key={index} className="flex flex-col items-center gap-1">
            <input
              ref={(element) => { inputRefs.current[index] = element }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(event) => handleInput(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              className={`w-10 bg-transparent text-5xl font-extrabold text-center focus:outline-none caret-transparent select-none ${
                digit ? 'text-burgundy' : 'text-burgundy/20'
              }`}
            />
            <div className="w-12 h-0.5 bg-burgundy/50" />
          </div>
        ))}
      </div>

      {error && (
        <div className="flex items-start gap-3 bg-orange/10 rounded-xl px-4 py-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-orange flex-shrink-0 mt-0.5">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
          </svg>
          <p className="text-burgundy text-sm font-semibold leading-snug">{error}</p>
        </div>
      )}

      <Button
        type="button"
        variant="burgundy"
        disabled={!filled || checking}
        className={filled ? '' : 'opacity-30'}
        onClick={handleUnlock}
      >
        {checking ? 'Checking...' : 'Unlock'}
      </Button>
    </div>
  )
}

export default function ParentReflectionPage() {
  const router = useRouter()
  const [unlocked, setUnlocked] = useState(false)
  const [verificationToken, setVerificationToken] = useState(null)
  const [prompt, setPrompt] = useState(null)
  const [existing, setExisting] = useState(null)
  const [likertRating, setLikertRating] = useState(null)
  const [textResponse, setTextResponse] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const [todayRes, homeRes] = await Promise.all([
          api.get('/api/student/today/'),
          api.get('/api/student/home/'),
        ])
        setPrompt(todayRes.data)
        if (homeRes.data.completion?.parent_done) {
          const detailRes = await api.get(`/api/student/reflections/${todayRes.data.date}/`)
          const reflection = detailRes.data.parent_reflection
          if (reflection) {
            setExisting(reflection)
            setLikertRating(reflection.likert_rating)
            setTextResponse(reflection.text_response)
          }
        }
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    if (!likertRating) {
      setError('Please select a rating.')
      return
    }
    if (!textResponse.trim()) {
      setError('Please write a response.')
      return
    }

    setError('')
    setSaving(true)
    try {
      const payload = { likert_rating: likertRating, text_response: textResponse }
      const config = { headers: { 'X-Parent-Verification-Token': verificationToken } }
      if (existing) {
        await api.put('/api/student/reflection/parent/', payload, config)
      } else {
        await api.post('/api/student/reflection/parent/', payload, config)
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
        <p className="text-burgundy font-bold">Loading...</p>
      </div>
    )
  }

  return (
    <PageShell onBack={() => router.back()}>
      {!unlocked ? (
        <ReflectionCard color="pink" title="My Parent Reflection" badgePoints={40} prompt={null} existing={null}>
          <PasscodeGate
            onUnlock={(token) => {
              setVerificationToken(token)
              setUnlocked(true)
            }}
          />
        </ReflectionCard>
      ) : (
        <ReflectionCard color="pink" title="My Parent Reflection" badgePoints={40} prompt={prompt} existing={existing}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <p className="text-burgundy font-semibold mb-4">
                {prompt?.parent_statement ?? 'My child stayed focused on their goal today.'}
              </p>
              <LikertScale value={likertRating} onChange={setLikertRating} />
            </div>

            <div>
              <p className="text-burgundy font-semibold mb-2">
                {prompt?.parent_followup ?? 'Describe one moment they showed focus on their goal.'}
              </p>
              <textarea
                value={textResponse}
                onChange={(event) => setTextResponse(event.target.value)}
                rows={5}
                placeholder="Write your response here..."
                className="w-full border border-burgundy/50 rounded-2xl px-4 py-3 bg-[#FFF5F0] text-burgundy placeholder-burgundy/30 font-semibold resize-none focus:outline-none focus:border-golden"
              />
            </div>

            <ErrorBanner message={error} />

            <Button
              type="submit"
              variant="burgundy"
              disabled={saving || !verificationToken}
              className={likertRating && textResponse.trim() ? '' : 'opacity-30'}
            >
              {saving ? 'Saving...' : 'Finish'}
            </Button>
          </form>
        </ReflectionCard>
      )}
    </PageShell>
  )
}
