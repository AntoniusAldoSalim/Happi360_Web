'use client'

import { useEffect, useState } from 'react'

import api from '@/lib/api'

function shouldFetchWithAuth(src) {
  if (!src) return false
  if (src.startsWith('/api/')) return true
  const baseUrl = process.env.NEXT_PUBLIC_API_URL
  return Boolean(baseUrl && src.startsWith(baseUrl))
}

function isRawStorageKey(src) {
  return (
    src.startsWith('reflections/photos/') ||
    src.startsWith('media/reflections/photos/') ||
    src.startsWith('/tmp/media/reflections/photos/') ||
    src.startsWith('media\\reflections\\photos\\')
  )
}

function normalizeApiPath(src) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL
  if (baseUrl && src.startsWith(baseUrl)) {
    return src.slice(baseUrl.length)
  }
  return src
}

export default function AuthenticatedImage({ src, alt, className = '', fallbackClassName = '', ...props }) {
  const [objectUrl, setObjectUrl] = useState(null)
  const [failed, setFailed] = useState(false)
  const invalidRawPath = Boolean(src && isRawStorageKey(src))

  useEffect(() => {
    if (!src || invalidRawPath || !shouldFetchWithAuth(src)) {
      setObjectUrl(null)
      setFailed(false)
      return undefined
    }

    let cancelled = false
    let nextObjectUrl = null
    setObjectUrl(null)
    setFailed(false)

    api.get(normalizeApiPath(src), { responseType: 'blob' })
      .then((response) => {
        if (cancelled) return
        nextObjectUrl = URL.createObjectURL(response.data)
        setObjectUrl(nextObjectUrl)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })

    return () => {
      cancelled = true
      if (nextObjectUrl) URL.revokeObjectURL(nextObjectUrl)
    }
  }, [invalidRawPath, src])

  if (!src || failed || invalidRawPath) {
    return (
      <div className={`flex items-center justify-center rounded-2xl border border-dashed border-burgundy/25 bg-[#FFF5F0] text-center text-xs font-bold text-burgundy/52 ${fallbackClassName || className}`}>
        Photo unavailable
      </div>
    )
  }

  if (shouldFetchWithAuth(src) && !objectUrl) {
    return (
      <div className={`animate-pulse rounded-2xl bg-[#FFF0EA] ${fallbackClassName || className}`} aria-label="Loading photo" />
    )
  }

  return <img src={objectUrl || src} alt={alt} className={className} {...props} />
}
