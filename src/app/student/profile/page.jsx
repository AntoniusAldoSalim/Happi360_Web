'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import Button from '@/components/ui/Button'
import PageShell from '@/components/student/PageShell'
import PointsProgressBar from '@/components/student/PointsProgressBar'

function Field({ label, readOnly = false, type = 'text', ...props }) {
  return (
    <div className="flex flex-col gap-1 min-w-0">
      <label className="text-sm font-bold text-burgundy">{label}</label>
      <input
        type={type}
        readOnly={readOnly}
        className={`border border-burgundy/25 rounded-full px-4 py-2 text-sm text-burgundy bg-white focus:outline-none focus:border-golden w-full ${
          readOnly ? 'opacity-60 cursor-default' : ''
        }`}
        {...props}
      />
    </div>
  )
}

function PasswordField({ value, onChange }) {
  const [show, setShow] = useState(false)

  return (
    <div className="relative flex-1 min-w-0">
      <input
        type={show ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder="New password"
        className="border border-burgundy/25 rounded-full px-4 py-2 pr-10 text-sm text-burgundy bg-white focus:outline-none focus:border-golden w-full"
      />
      <button
        type="button"
        onClick={() => setShow((current) => !current)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-burgundy/50 hover:text-burgundy"
      >
        {show ? (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" />
          </svg>
        ) : (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  )
}

function SectionBanner({ label, color }) {
  const styles = {
    orange: 'bg-orange text-white',
    golden: 'bg-golden text-white',
    pink: 'bg-pink text-burgundy',
    burgundy: 'bg-burgundy text-white',
  }

  return <div className={`${styles[color]} rounded-full py-2 text-center text-sm font-bold`}>{label}</div>
}

function toDisplay(iso) {
  if (!iso) return ''
  const [year, month, day] = String(iso).split('-')
  if (!day) return iso
  return `${day}/${month}/${year}`
}

function toIso(display) {
  if (!display || !display.includes('/')) return display
  const parts = display.split('/')
  if (parts.length !== 3) return display
  const [day, month, year] = parts
  return `${year}-${month}-${day}`
}

export default function ProfilePage() {
  const router = useRouter()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')
  const [dobDisplay, setDobDisplay] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [pwMsg, setPwMsg] = useState('')
  const [pwSaving, setPwSaving] = useState(false)
  const [passcodeMsg, setPasscodeMsg] = useState('')
  const [passcodeSaving, setPasscodeSaving] = useState(false)
  const [revealedPasscode, setRevealedPasscode] = useState('')
  const [copiedPasscode, setCopiedPasscode] = useState(false)

  useEffect(() => {
    api
      .get('/api/student/profile/')
      .then((res) => {
        setProfile(res.data)
        setDobDisplay(toDisplay(res.data.date_of_birth))
      })
      .finally(() => setLoading(false))
  }, [])

  function handleStudent(field, value) {
    setProfile((current) => ({ ...current, [field]: value }))
    setSaveMsg('')
  }

  function handleParent(field, value) {
    setProfile((current) => ({
      ...current,
      parent_info: { ...current.parent_info, [field]: value },
    }))
    setSaveMsg('')
  }

  async function handleSave() {
    setSaveMsg('')
    setSaving(true)
    try {
      await api.put('/api/student/profile/', {
        first_name: profile.first_name,
        last_name: profile.last_name,
        date_of_birth: toIso(dobDisplay),
        parent: profile.parent_info
          ? {
              first_name: profile.parent_info.first_name,
              last_name: profile.parent_info.last_name,
              relationship: profile.parent_info.relationship,
              mobile_number: profile.parent_info.mobile_number,
              email: profile.parent_info.email,
            }
          : undefined,
      })
      setSaveMsg('Saved!')
    } catch {
      setSaveMsg('Could not save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  async function handleChangePassword() {
    if (!newPassword.trim()) return
    setPwMsg('')
    setPwSaving(true)
    try {
      await api.post('/api/auth/change-password/', {
        new_password: newPassword,
        confirm_password: newPassword,
      })
      setPwMsg('Password changed!')
      setNewPassword('')
    } catch {
      setPwMsg('Could not change password.')
    } finally {
      setPwSaving(false)
    }
  }

  async function handleRevealPasscode() {
    setPasscodeSaving(true)
    setPasscodeMsg('')
    setCopiedPasscode(false)
    try {
      const res = await api.get('/api/student/parent-passcode/')
      setRevealedPasscode(res.data.passcode || '')
      setPasscodeMsg(res.data.detail || 'Parent passcode ready to share.')
    } catch (err) {
      const detail = err.response?.data?.detail
      setPasscodeMsg(detail?.message || detail || 'Could not load the parent passcode.')
    } finally {
      setPasscodeSaving(false)
    }
  }

  async function handleRegeneratePasscode() {
    setPasscodeSaving(true)
    setPasscodeMsg('')
    setCopiedPasscode(false)
    try {
      const res = await api.post('/api/student/parent-passcode/regenerate/')
      setRevealedPasscode(res.data.passcode || '')
      setPasscodeMsg(res.data.detail || 'A new parent passcode has been generated.')
    } catch (err) {
      const detail = err.response?.data?.detail
      setPasscodeMsg(detail?.message || detail || 'Could not generate a new passcode.')
    } finally {
      setPasscodeSaving(false)
    }
  }

  async function handleCopyPasscode() {
    if (!revealedPasscode || !navigator?.clipboard) return
    try {
      await navigator.clipboard.writeText(revealedPasscode)
      setCopiedPasscode(true)
      setPasscodeMsg('Parent passcode copied.')
    } catch {
      setPasscodeMsg('Could not copy the passcode automatically.')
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
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="relative overflow-hidden" style={{ minHeight: '130px' }}>
          <h1 className="absolute bottom-5 left-6 text-2xl font-extrabold text-burgundy z-10">My Profile</h1>
          <div className="absolute top-0 right-0 flex items-start pointer-events-none" aria-hidden="true">
            <img src="/profile-decor-flower.png" alt="" className="w-32 h-28 object-contain object-top" />
            <img src="/profile-decor-star.png" alt="" className="w-28 h-28 object-contain object-top" />
            <img src="/profile-decor-asterisk.png" alt="" className="w-24 h-24 object-contain object-top" />
          </div>
        </div>

        <div className="px-6 pt-6 pb-5 flex flex-col gap-3">
          <SectionBanner label="My Points" color="orange" />
          <div className="bg-white rounded-2xl border border-gray-100 px-5 pt-4 pb-5">
            <PointsProgressBar
              points={profile?.total_points ?? 0}
              milestones={profile?.points_summary?.milestones}
            />
          </div>
        </div>

        <div className="px-6 pb-5 flex flex-col gap-4">
          <SectionBanner label="Student" color="golden" />
          <div className="grid grid-cols-2 gap-3">
            <Field label="First Name" value={profile?.first_name ?? ''} onChange={(e) => handleStudent('first_name', e.target.value)} />
            <Field label="Last Name" value={profile?.last_name ?? ''} onChange={(e) => handleStudent('last_name', e.target.value)} />
          </div>
          <Field
            label="Date of Birth (DD/MM/YYYY)"
            value={dobDisplay}
            placeholder="DD/MM/YYYY"
            onChange={(e) => setDobDisplay(e.target.value)}
          />
        </div>

        {profile?.parent_info && (
          <div className="px-6 pb-5 flex flex-col gap-4">
            <SectionBanner label="Parent" color="pink" />
            <div className="grid grid-cols-2 gap-3">
              <Field label="First Name" value={profile.parent_info.first_name ?? ''} onChange={(e) => handleParent('first_name', e.target.value)} />
              <Field label="Last Name" value={profile.parent_info.last_name ?? ''} onChange={(e) => handleParent('last_name', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Relationship to Child" value={profile.parent_info.relationship ?? ''} onChange={(e) => handleParent('relationship', e.target.value)} />
              <Field label="Mobile Number" value={profile.parent_info.mobile_number ?? ''} onChange={(e) => handleParent('mobile_number', e.target.value)} />
            </div>
          </div>
        )}

        <div className="px-6 pb-5 flex items-center gap-3">
          <Button type="button" variant="golden" disabled={saving} onClick={handleSave}>
            {saving ? 'Saving...' : 'Save'}
          </Button>
          {saveMsg && (
            <span className={`text-sm font-bold ${saveMsg === 'Saved!' ? 'text-golden' : 'text-burgundy'}`}>
              {saveMsg}
            </span>
          )}
        </div>

        <div className="px-6 pb-7 flex flex-col gap-4">
          <SectionBanner label="Email & Password" color="burgundy" />

          <div className="grid grid-cols-2 gap-3">
            <Field label="Student Email Address" value={profile?.email ?? ''} readOnly />
            <Field label="Parent Email Address" value={profile?.parent_info?.email ?? ''} onChange={(e) => handleParent('email', e.target.value)} />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-burgundy">Password</label>
            <div className="flex items-center gap-2">
              <PasswordField value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              <Button type="button" variant="orange" disabled={pwSaving || !newPassword.trim()} onClick={handleChangePassword}>
                {pwSaving ? 'Changing...' : 'Change Password'}
              </Button>
            </div>
            {pwMsg && <p className={`text-xs font-bold mt-1 ${pwMsg.includes('!') ? 'text-golden' : 'text-burgundy'}`}>{pwMsg}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-burgundy">Parent Passcode</label>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex gap-2">
                {(revealedPasscode ? revealedPasscode.split('') : ['•', '•', '•', '•']).map((digit, index) => (
                  <div
                    key={index}
                    className="w-9 h-9 rounded-full border border-burgundy/25 bg-white flex items-center justify-center text-sm font-extrabold text-burgundy"
                  >
                    {digit}
                  </div>
                ))}
              </div>
              <Button type="button" variant="orange" onClick={handleRevealPasscode} disabled={passcodeSaving}>
                {passcodeSaving ? 'Loading...' : 'Show Parent Passcode'}
              </Button>
              <Button type="button" variant="outline" onClick={handleRegeneratePasscode} disabled={passcodeSaving}>
                Generate New Passcode
              </Button>
              <Button type="button" variant="outline" onClick={handleCopyPasscode} disabled={!revealedPasscode}>
                {copiedPasscode ? 'Copied' : 'Copy Code'}
              </Button>
            </div>
            <p className="text-xs font-bold text-burgundy/60">
              Share this 4-digit code with your parent so they can unlock the parent reflection.
            </p>
            {passcodeMsg && <p className="text-xs font-bold text-burgundy/60 mt-1">{passcodeMsg}</p>}
          </div>
        </div>
      </div>
    </PageShell>
  )
}
