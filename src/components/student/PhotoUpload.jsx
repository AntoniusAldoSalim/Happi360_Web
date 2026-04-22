'use client'

import { useRef } from 'react'

import AuthenticatedImage from '@/components/ui/AuthenticatedImage'

export default function PhotoUpload({ file, preview, onFileChange, onRemove }) {
  const inputRef = useRef(null)

  return (
    <div className="flex flex-col items-start gap-3">
      {preview ? (
        <div className="relative inline-block">
          <AuthenticatedImage
            src={preview}
            alt="Uploaded preview"
            className="w-32 h-32 object-cover rounded-2xl border-2 border-golden"
          />
          <button
            type="button"
            onClick={onRemove}
            className="absolute -top-2 -right-2 bg-burgundy text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold hover:bg-opacity-90"
          >
            ✕
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-2 bg-[#FBF0E4] text-golden font-bold text-sm px-5 py-2.5 rounded-2xl hover:bg-[#F5E8D8] transition-all"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-golden flex-shrink-0">
            <path d="M12 15.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zm0-1.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2zM9 3L7.17 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.17L15 3H9zm3 13a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/>
          </svg>
          Upload Photo
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files[0]
          if (f) onFileChange(f)
        }}
      />
    </div>
  )
}
