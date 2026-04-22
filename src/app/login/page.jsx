'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { signInWithEmailAndPassword } from 'firebase/auth'

import AuthLoadingScreen from '@/components/auth/AuthLoadingScreen'
import { useToast } from '@/components/ui/ToastProvider'
import Button from '@/components/ui/Button'
import ErrorBanner from '@/components/ui/ErrorBanner'
import { Input, PasswordInput } from '@/components/ui/Input'
import { pageVariants } from '@/components/ui/motion'
import api from '@/lib/api'
import { auth } from '@/lib/firebase'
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
  const toast = useToast()
  const { setAuth } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password)
      const token = await credential.user.getIdToken()
      const { data } = await api.post('/api/auth/session/', { firebase_id_token: token })
      setAuth(credential.user, data.role, token)
      toast({ title: 'Welcome back', description: 'Taking you to your dashboard.', variant: 'success' })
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
      <Input label="Email / Username" type="email" placeholder="email@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
      <PasswordInput label="Password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      <ErrorBanner message={error} />
      <Button type="submit" variant="burgundy" loading={loading} className="mt-2 w-full justify-center">
        {loading ? 'Signing in...' : 'Sign in'}
      </Button>
      <div className="mt-1 flex flex-col items-center gap-2">
        <button type="button" onClick={onForgot} className="text-sm font-semibold text-burgundy underline-offset-4 transition-opacity hover:opacity-70 hover:underline">
          I forgot my password
        </button>
        <button type="button" onClick={onNoAccount} className="text-sm font-semibold text-burgundy underline-offset-4 transition-opacity hover:opacity-70 hover:underline">
          I do not have an account
        </button>
      </div>
    </form>
  )
}

function ForgotView({ onBack }) {
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.post('/api/auth/forgot-password/', { email })
      setSuccess(true)
      toast({ title: 'Reset email sent', description: 'If the account exists, the reset instructions are on the way.', variant: 'success' })
    } catch (err) {
      const detail = err.response?.data?.detail
      setError(detail?.message || detail || 'We could not send the reset email. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="rounded-[22px] bg-[#FFF4EF] px-5 py-4 text-sm font-semibold leading-6 text-burgundy/72">
          If the account exists, a reset email has been sent. Please check your inbox and spam folder.
        </div>
        <Button variant="burgundy" onClick={onBack} className="w-full justify-center">
          Back to Sign In
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input label="Email / Username" type="email" placeholder="email@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
      <ErrorBanner message={error} />
      <Button type="submit" variant="burgundy" loading={loading} className="mt-2 w-full justify-center">
        {loading ? 'Sending...' : 'Send Reset Email'}
      </Button>
      <div className="mt-1 flex justify-center">
        <button type="button" onClick={onBack} className="text-sm font-semibold text-burgundy underline-offset-4 transition-opacity hover:opacity-70 hover:underline">
          Back to sign in
        </button>
      </div>
    </form>
  )
}

function NoAccountView({ onBack }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="rounded-[22px] bg-[#FFF4EF] px-5 py-4 text-sm font-semibold leading-6 text-burgundy/72">
        Please send us an email to{' '}
        <a href="mailto:hello@happi360.com" className="font-extrabold text-burgundy underline-offset-4 hover:underline">
          hello@happi360.com
        </a>{' '}
        and we will help set you up with a new account.
      </div>
      <Button variant="burgundy" onClick={onBack} className="w-full justify-center">
        Go Back
      </Button>
    </div>
  )
}

const viewMeta = {
  login: {
    eyebrow: 'Welcome back',
    title: 'Sign in to Happi360',
    description: 'A calmer, more thoughtful space for daily reflection and wellbeing progress.',
  },
  forgot: {
    eyebrow: 'Reset access',
    title: 'Recover your password',
    description: 'We will send reset instructions so you can get back in quickly and securely.',
  },
  'no-account': {
    eyebrow: 'Need access?',
    title: 'Contact our team',
    description: 'If you have not been set up yet, we will help you get access smoothly.',
  },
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
    return <AuthLoadingScreen label="Checking your session..." detail="Making sure we send you to the right experience." />
  }

  const meta = viewMeta[view]

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-[430px]">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8 text-center">
          <img src="/Happi360.svg" alt="Happi360" className="mx-auto mb-4 h-20" />
          <p className="text-sm font-semibold tracking-[0.08em] text-burgundy/46 uppercase">Student Wellbeing Platform</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="premium-surface rounded-[34px] p-8 shadow-[0_24px_70px_rgba(161,41,59,0.14)]">
          <div className="mb-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-golden">{meta.eyebrow}</p>
            <h1 className="mt-3 text-[30px] font-extrabold leading-[1.1] text-burgundy">{meta.title}</h1>
            <p className="mt-3 text-sm font-semibold leading-6 text-burgundy/63">{meta.description}</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
            >
              {view === 'login' ? <LoginView onForgot={() => setView('forgot')} onNoAccount={() => setView('no-account')} /> : null}
              {view === 'forgot' ? <ForgotView onBack={() => setView('login')} /> : null}
              {view === 'no-account' ? <NoAccountView onBack={() => setView('login')} /> : null}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  )
}
