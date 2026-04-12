'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { signInWithEmailAndPassword } from 'firebase/auth'

import Button from '@/components/ui/Button'
import ErrorBanner from '@/components/ui/ErrorBanner'
import { Input, PasswordInput } from '@/components/ui/Input'
import api from '@/lib/api'
import { auth } from '@/lib/firebase'
import AuthLoadingScreen from '@/components/auth/AuthLoadingScreen'
import { useAuthStore } from '@/store/authStore'

function getLoginErrorMessage(error) {
  const code = error?.code
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found' ||
    code === 'auth/invalid-email'
  ) {
    return 'Incorrect email or password.'
  }
  if (error?.response?.status === 401) {
    return 'Your account could not be verified. Please contact support.'
  }
  if (error?.message === 'Network Error') {
    return 'We could not reach the server. Please check your connection and try again.'
  }
  return 'We could not sign you in right now. Please try again.'
}

function LoginView({ onForgot, onNoAccount }) {
  const router = useRouter()
  const { setAuth } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password)
      const token = await credential.user.getIdToken()
      const { data } = await api.post('/api/auth/session/', { firebase_id_token: token })
      setAuth(credential.user, data.role, token)
      if (data.role === 'STUDENT') router.replace('/student')
      else if (data.role === 'TEACHER') router.replace('/teacher')
      else if (data.role === 'ADMIN') router.replace('/admin')
      else setError('Your account role is not configured correctly.')
    } catch (err) {
      setError(getLoginErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Email / Username"
        type="email"
        placeholder="email@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <PasswordInput
        label="Password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <ErrorBanner message={error} />
      <Button type="submit" variant="burgundy" disabled={loading} className="w-full mt-2">
        {loading ? 'Signing in...' : 'Sign in'}
      </Button>
      <div className="flex flex-col items-center gap-1 mt-1">
        <button
          type="button"
          onClick={onForgot}
          className="text-burgundy underline text-sm font-semibold hover:opacity-70"
        >
          I forgot my password!
        </button>
        <button
          type="button"
          onClick={onNoAccount}
          className="text-burgundy underline text-sm font-semibold hover:opacity-70"
        >
          I don't have an account.
        </button>
      </div>
    </form>
  )
}

function ForgotView({ onBack }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.post('/api/auth/forgot-password/', { email })
      setSuccess(true)
    } catch {
      setError('We could not start the reset flow. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4">
        <p className="text-burgundy font-semibold text-center">
          If the account exists, a reset email has been sent.
        </p>
        <Button variant="burgundy" onClick={onBack} className="w-full">
          Back to Sign In
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Email / Username"
        type="email"
        placeholder="email@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <ErrorBanner message={error} />
      <Button type="submit" variant="burgundy" disabled={loading} className="w-full mt-2">
        {loading ? 'Sending...' : 'Send Reset Email'}
      </Button>
      <div className="flex justify-center mt-1">
        <button
          type="button"
          onClick={onBack}
          className="text-burgundy underline text-sm font-semibold hover:opacity-70"
        >
          Back to sign in
        </button>
      </div>
    </form>
  )
}

function NoAccountView({ onBack }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <p className="text-burgundy font-semibold leading-relaxed">
        Please send us an email to{' '}
        <a href="mailto:hello@happi360.com" className="underline">
          hello@happi360.com
        </a>{' '}
        and we'll help set you up with a new account. Thank you!
      </p>
      <Button variant="burgundy" onClick={onBack} className="w-full">
        Go Back
      </Button>
    </div>
  )
}

export default function LoginPage() {
  const router = useRouter()
  const { role, status, hasHydrated } = useAuthStore()
  const [view, setView] = useState('login')

  useEffect(() => {
    if (!hasHydrated || status === 'booting') return
    if (status !== 'authenticated' || !role) return

    if (role === 'STUDENT') router.replace('/student')
    else if (role === 'TEACHER') router.replace('/teacher')
    else if (role === 'ADMIN') router.replace('/admin')
  }, [hasHydrated, role, router, status])

  if (!hasHydrated || status === 'booting') {
    return <AuthLoadingScreen label="Checking your session..." />
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: '#F6EDEE' }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <img src="/Happi360.svg" alt="Happi360" className="h-20 mx-auto mb-2" />
          <p className="text-burgundy/60 text-sm mt-1 font-semibold">Student Wellbeing Platform</p>
        </div>

        <div className="bg-white rounded-3xl shadow-md p-8">
          {view === 'login' && (
            <LoginView onForgot={() => setView('forgot')} onNoAccount={() => setView('no-account')} />
          )}
          {view === 'forgot' && <ForgotView onBack={() => setView('login')} />}
          {view === 'no-account' && <NoAccountView onBack={() => setView('login')} />}
        </div>
      </div>
    </div>
  )
}
