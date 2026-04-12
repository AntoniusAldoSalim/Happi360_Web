'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import Button from '@/components/ui/Button'
import ErrorBanner from '@/components/ui/ErrorBanner'
import PageShell from '@/components/student/PageShell'

export default function ShareNewsPage() {
  const router = useRouter()
  const photoInputRef = useRef(null)
  const fileInputRef  = useRef(null)
  const [files, setFiles]   = useState([])   // { file: File, preview: string|null, isImage: bool }
  const [saving, setSaving] = useState(false)
  const [error, setError]   = useState('')

  function addFiles(fileList, imagesOnly) {
    const added = Array.from(fileList).map((f) => {
      const isImage = f.type.startsWith('image/')
      return {
        file:    f,
        preview: isImage ? URL.createObjectURL(f) : null,
        isImage,
      }
    })
    setFiles((prev) => [...prev, ...added])
  }

  function removeFile(index) {
    setFiles((prev) => {
      const next = [...prev]
      if (next[index].preview) URL.revokeObjectURL(next[index].preview)
      next.splice(index, 1)
      return next
    })
  }

  async function handleSave() {
    if (files.length === 0) { setError('Please upload at least one photo or file.'); return }
    setError('')
    setSaving(true)
    try {
      const formData = new FormData()
      files.forEach(({ file }) => formData.append('files', file))
      await api.post('/api/student/news/', formData)
      router.push('/student')
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Something went wrong. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <PageShell onBack={() => router.back()}>
      <div className="bg-white rounded-3xl shadow-md overflow-hidden">

        {/* Salmon header with banner */}
        <div className="relative bg-salmon px-8 h-20 flex items-center overflow-hidden">
          <img src="/news-banner.png" alt="" aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none" />
          <h1 className="text-white font-extrabold text-xl relative z-10">I Have News to Share</h1>
        </div>

        {/* Body */}
        <div className="px-8 pb-8 pt-6">
          <p className="text-burgundy font-semibold text-sm mb-5">
            Upload files and images of your school results to share them with your teachers.
          </p>

          {/* Upload buttons */}
          <div className="flex gap-3 mb-6">
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              className="flex items-center gap-2 bg-[#FBF0E4] text-golden font-bold text-sm px-5 py-2.5 rounded-2xl hover:bg-[#F5E8D8] transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                <path d="M12 15.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zm0-1.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2zM9 3L7.17 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.17L15 3H9zm3 13a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/>
              </svg>
              Upload Photo
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 bg-[#FBF0E4] text-golden font-bold text-sm px-5 py-2.5 rounded-2xl hover:bg-[#F5E8D8] transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM6 20V4h5v7h7v9H6z"/>
              </svg>
              Upload File
            </button>
          </div>

          {/* Hidden inputs */}
          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => { if (e.target.files?.length) addFiles(e.target.files, true); e.target.value = '' }}
          />
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => { if (e.target.files?.length) addFiles(e.target.files, false); e.target.value = '' }}
          />

          {/* Preview grid */}
          {files.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mb-6">
              {files.map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div className="w-full aspect-square rounded-2xl overflow-hidden bg-gray-200 flex items-center justify-center">
                    {item.isImage ? (
                      <img
                        src={item.preview}
                        alt={item.file.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1 px-2 text-center">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-gray-400 flex-shrink-0">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM6 20V4h5v7h7v9H6z"/>
                        </svg>
                        <p className="text-xs text-gray-500 font-semibold leading-tight line-clamp-2 break-all">
                          {item.file.name}
                        </p>
                      </div>
                    )}
                  </div>
                  {/* Remove button */}
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    className="w-6 h-6 rounded-full bg-golden text-white flex items-center justify-center text-xs font-bold hover:opacity-80 transition-all flex-shrink-0"
                    aria-label="Remove file"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          <ErrorBanner message={error} />

          <Button
            type="button"
            variant="burgundy"
            disabled={saving}
            className={files.length === 0 ? 'opacity-30' : ''}
            onClick={handleSave}
          >
            {saving ? 'Saving…' : 'Save'}
          </Button>
        </div>
      </div>
    </PageShell>
  )
}
