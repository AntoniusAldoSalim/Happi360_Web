'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import Button from '@/components/ui/Button'
import ErrorBanner from '@/components/ui/ErrorBanner'
import PageShell from '@/components/student/PageShell'
import ReflectionCard from '@/components/student/ReflectionCard'
import EmojiSelector from '@/components/student/EmojiSelector'
import PhotoUpload from '@/components/student/PhotoUpload'
import { PageLoadingState } from '@/components/ui/LoadingState'
import { useToast } from '@/components/ui/ToastProvider'
import api from '@/lib/api'

export default function StudentReflectionPage() {
  const router = useRouter()
  const toast = useToast()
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
        const [todayResponse, homeResponse] = await Promise.all([api.get('/api/student/today/'), api.get('/api/student/home/')])
        setPrompt(todayResponse.data)
        if (homeResponse.data.completion?.student_done) {
          const detailResponse = await api.get(`/api/student/reflections/${todayResponse.data.date}/`)
          const reflection = detailResponse.data.student_reflection
          if (reflection) {
            setExisting(reflection)
            setEmojiRating(reflection.emoji_rating)
            setTextResponse(reflection.text_response)
            if (reflection.photo) setPhotoPreview(reflection.photo)
          }
        }
      } catch {
        setError("Could not load today's prompt.")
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

  async function handleSubmit(event) {
    event.preventDefault()
    if (!emojiRating) {
      setError('Please select an emoji rating.')
      return
    }
    if (!textResponse.trim()) {
      setError('Please write a response.')
      return
    }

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

      toast({
        title: existing ? 'Reflection updated' : 'Reflection saved',
        description: 'Your student reflection has been captured successfully.',
        variant: 'success',
      })
      router.push('/student')
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Something went wrong. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <PageLoadingState label="Loading today's reflection..." detail="Preparing your prompt, progress, and any existing response." />
  }

  return (
    <PageShell onBack={() => router.back()}>
      <ReflectionCard color="golden" title="My Student Reflection" badgePoints={40} prompt={prompt} existing={existing}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <p className="mb-3 text-burgundy font-semibold">{prompt?.student_statement ?? 'I stayed focused on my goal today.'}</p>
            <EmojiSelector value={emojiRating} onChange={setEmojiRating} />
          </div>

          <div>
            <p className="mb-2 font-semibold text-burgundy">{prompt?.student_followup ?? 'Share one moment you stayed focused on your goal.'}</p>
            <textarea
              value={textResponse}
              onChange={(event) => setTextResponse(event.target.value)}
              rows={5}
              placeholder="Write your response here..."
              className="premium-focus w-full resize-none rounded-[24px] border border-[#E9C6C0] bg-[#FFF5F0] px-4 py-3 font-semibold text-burgundy placeholder:text-burgundy/32"
            />
          </div>

          <div>
            <p className="mb-2 font-semibold text-burgundy">Share a picture from your day.</p>
            <PhotoUpload file={photoFile} preview={photoPreview} onFileChange={handleFileChange} onRemove={handleRemovePhoto} />
          </div>

          <ErrorBanner message={error} />

          <Button type="submit" variant="burgundy" loading={saving} className="justify-center" disabled={!emojiRating || !textResponse.trim()}>
            {saving ? 'Saving...' : 'Finish'}
          </Button>
        </form>
      </ReflectionCard>
    </PageShell>
  )
}
