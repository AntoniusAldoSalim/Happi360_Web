'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import Button from '@/components/ui/Button'
import ErrorBanner from '@/components/ui/ErrorBanner'
import PageShell from '@/components/student/PageShell'
import ReflectionCard from '@/components/student/ReflectionCard'
import EmojiSelector from '@/components/student/EmojiSelector'
import PhotoUpload from '@/components/student/PhotoUpload'

export default function StudentReflectionPage() {
  const router = useRouter()
  const [prompt, setPrompt] = useState(null)
  const [existing, setExisting] = useState(null)
  const [emojiRating, setEmojiRating] = useState(null)
  const [textResponse, setTextResponse] = useState('')
  const [photoFile, setPhotoFile] = useState(null)
  const [photoPreview, setPhotoPreview] = useState(null)
  const [removePhoto, setRemovePhoto] = useState(false)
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
        if (homeRes.data.completion?.student_done) {
          const detailRes = await api.get(`/api/student/reflections/${todayRes.data.date}/`)
          const refl = detailRes.data.student_reflection
          if (refl) {
            setExisting(refl)
            setEmojiRating(refl.emoji_rating)
            setTextResponse(refl.text_response)
            if (refl.photo) setPhotoPreview(refl.photo)
          }
        }
      } catch {
        setError('Could not load today\'s prompt.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  function handleFileChange(file) {
    setPhotoFile(file)
    setPhotoPreview(URL.createObjectURL(file))
    setRemovePhoto(false)
  }

  function handleRemovePhoto() {
    setPhotoFile(null)
    setPhotoPreview(null)
    setRemovePhoto(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!emojiRating) { setError('Please select an emoji rating.'); return }
    if (!textResponse.trim()) { setError('Please write a response.'); return }
    setError('')
    setSaving(true)
    try {
      const formData = new FormData()
      formData.append('emoji_rating', emojiRating)
      formData.append('text_response', textResponse)
      if (photoFile) formData.append('photo', photoFile)
      if (existing) formData.append('remove_photo', removePhoto)

      if (existing) {
        await api.put('/api/student/reflection/student/', formData)
      } else {
        await api.post('/api/student/reflection/student/', formData)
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
      <ReflectionCard color="golden" title="My Student Reflection" badgePoints={40} prompt={prompt} existing={existing}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <p className="text-burgundy font-semibold mb-3">
              {prompt?.student_statement ?? 'I stayed focused on my goal today.'}
            </p>
            <EmojiSelector value={emojiRating} onChange={setEmojiRating} />
          </div>

          <div>
            <p className="text-burgundy font-semibold mb-2">
              {prompt?.student_followup ?? 'Share one moment you stayed focused on your goal.'}
            </p>
            <textarea
              value={textResponse}
              onChange={(e) => setTextResponse(e.target.value)}
              rows={5}
              placeholder="Write your response here…"
              className="w-full border border-burgundy/50 rounded-2xl px-4 py-3 bg-[#FFF5F0] text-burgundy placeholder-burgundy/30 font-semibold resize-none focus:outline-none focus:border-golden"
            />
          </div>

          <div>
            <p className="text-burgundy font-semibold mb-2">Share a picture from your day.</p>
            <PhotoUpload
              file={photoFile}
              preview={photoPreview}
              onFileChange={handleFileChange}
              onRemove={handleRemovePhoto}
            />
          </div>

          <ErrorBanner message={error} />

          <Button
            type="submit"
            variant="burgundy"
            disabled={saving}
            className={emojiRating && textResponse.trim() ? '' : 'opacity-30'}
          >
            {saving ? 'Saving…' : 'Finish'}
          </Button>
        </form>
      </ReflectionCard>
    </PageShell>
  )
}
