'use client'

import { useEffect } from 'react'
import axios from 'axios'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useAuthStore } from '@/store/authStore'

const sessionClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
})

export default function AuthBootstrap() {
  const setBooting = useAuthStore((state) => state.setBooting)
  const setAuth = useAuthStore((state) => state.setAuth)
  const setAnonymous = useAuthStore((state) => state.setAnonymous)
  const hasHydrated = useAuthStore((state) => state.hasHydrated)

  useEffect(() => {
    if (!hasHydrated) return

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setBooting()

      if (!firebaseUser) {
        setAnonymous()
        return
      }

      try {
        const token = await firebaseUser.getIdToken()
        const { data } = await sessionClient.post('/api/auth/session/', {
          firebase_id_token: token,
        })
        setAuth(firebaseUser, data.role, token)
      } catch {
        try {
          await signOut(auth)
        } catch {
          // Ignore sign-out cleanup failures during auth recovery.
        }
        setAnonymous()
      }
    })

    return () => unsubscribe()
  }, [hasHydrated, setAnonymous, setAuth, setBooting])

  return null
}
