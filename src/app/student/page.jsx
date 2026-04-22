'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import ActionCard from '@/components/student/ActionCard'
import PointsBadge from '@/components/student/PointsBadge'
import { PageLoadingState } from '@/components/ui/LoadingState'
import { listItemVariants, listVariants, surfaceVariants } from '@/components/ui/motion'
import api from '@/lib/api'

function getCardStatus(card) {
  if (!card) return ''
  return card.completed ? `${card.points} points earned today` : `Earn ${card.points} points`
}

export default function StudentHome() {
  const router = useRouter()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get('/api/student/home/')
      .then((response) => {
        setData(response.data)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <PageLoadingState label="Loading your student dashboard..." detail="Collecting today\'s points, reflections, and progress cards." />
  }

  const completion = data?.completion ?? {}
  const pointsSummary = data?.points_summary
  const cards = Object.fromEntries((pointsSummary?.cards ?? []).map((card) => [card.key, card]))
  const studentCard = cards.student_reflection
  const parentCard = cards.parent_reflection
  const extraCard = cards.extra_reflection
  const dailyPoints = pointsSummary?.today_points ?? 0
  const dailyMax = pointsSummary?.daily_max_points ?? 100
  const dailyBonusPoints = pointsSummary?.daily_bonus_points ?? 20
  const dailyBonusEarned = Boolean(pointsSummary?.daily_bonus_earned)
  const reflectionProgress = [
    { label: 'Student Reflection', done: Boolean(studentCard?.completed ?? completion.student_done) },
    { label: 'Parent Reflection', done: Boolean(parentCard?.completed ?? completion.parent_done) },
    { label: 'Extra Reflection', done: Boolean(extraCard?.completed ?? completion.extra_done) },
  ]
  const completedReflections = reflectionProgress.filter((item) => item.done).length
  const remainingReflections = reflectionProgress.filter((item) => !item.done)
  const dailyBonusTitle = dailyBonusEarned ? `Daily Bonus Earned +${dailyBonusPoints}` : `Daily Bonus +${dailyBonusPoints}`
  const dailyBonusMessage = dailyBonusEarned
    ? 'You completed all 3 reflections today.'
    : remainingReflections.length === 1
      ? `${completedReflections} of 3 done. Finish ${remainingReflections[0].label} to reach ${dailyMax}.`
      : completedReflections > 0
        ? `${completedReflections} of 3 done. Complete the remaining reflections to reach ${dailyMax}.`
        : `Complete 3 reflections today to unlock the bonus and reach ${dailyMax}.`

  return (
    <main className="flex-1 px-6 pb-8 pt-4 md:px-10">
      <div className="mx-auto grid w-full max-w-[1040px] grid-cols-1 items-start gap-5 md:grid-cols-[0.94fr_1.08fr]">
        <motion.div custom={0} initial="initial" animate="animate" variants={surfaceVariants} className="relative flex min-h-[500px] flex-col items-center justify-start gap-4 overflow-hidden rounded-[32px] bg-[#FFF7F4] px-8 pb-8 pt-9 shadow-[0_18px_50px_rgba(161,41,59,0.08)] md:px-9">
          <img src="/flower-pink.svg" alt="" aria-hidden="true" className="pointer-events-none absolute -left-7 top-6 w-[132px] select-none opacity-90 md:-left-0 md:top-6 md:w-[100px]" />
          <img src="/flower-hib.svg" alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-7 -left-6 w-[118px] select-none opacity-85 md:-bottom-2 md:-left-0 md:w-[80px]" />
          <img src="/star-orange.svg" alt="" aria-hidden="true" className="pointer-events-none absolute bottom-[54px] right-[-34px] w-[86px] select-none md:bottom-[84px] md:right-[-1px] md:w-[94px]" />

          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.08, duration: 0.48 }} className="mt-3">
            <PointsBadge points={data?.student?.total_points ?? 0} />
          </motion.div>

          <div className="max-w-[320px] text-center">
            <h2 className="text-[28px] font-extrabold leading-none text-burgundy md:text-[30px]">
              {data?.student?.first_name} {data?.student?.last_name}
            </h2>
            <p className="mt-4 text-[14px] font-semibold leading-none text-burgundy">{data?.today_formatted}</p>
            <p className="mt-5 text-[14px] font-extrabold leading-none text-burgundy">Today: {dailyPoints} / {dailyMax} points earned</p>
            <div
              className={`mx-auto mt-3 w-full max-w-[300px] rounded-[22px] border px-4 py-2.5 text-left shadow-[0_10px_22px_rgba(245,166,35,0.10)] ${
                dailyBonusEarned
                  ? 'border-golden bg-golden text-white'
                  : 'border-golden/25 bg-[#FFF4D8] text-burgundy'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    dailyBonusEarned ? 'bg-white text-golden' : 'bg-golden text-white'
                  }`}
                  aria-hidden="true"
                >
                  {dailyBonusEarned ? (
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                      <path d="M3.4 8.2 6.5 11.1 12.7 4.8" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
                      <path d="M8 1.7 9.8 5.4l4.1.6-3 2.9.7 4.1L8 11.1 4.4 13l.7-4.1-3-2.9 4.1-.6L8 1.7Z" />
                    </svg>
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold leading-none">{dailyBonusTitle}</p>
                  <p className={`mt-1 text-[11px] font-bold leading-snug ${dailyBonusEarned ? 'text-white/90' : 'text-burgundy/70'}`}>
                    {dailyBonusMessage}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {data?.quote ? (
            <motion.blockquote initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-3 max-w-[340px] px-2 text-center text-[14px] font-semibold italic leading-[1.45] text-burgundy md:mt-4">
              &ldquo;{data.quote.text}&rdquo;
              {data.quote.attribution ? (
                <footer className="mt-2 text-burgundy/75 not-italic font-bold leading-none">{data.quote.attribution}</footer>
              ) : null}
            </motion.blockquote>
          ) : null}
        </motion.div>

        <motion.div variants={listVariants} initial="hidden" animate="show" className="flex flex-col gap-2.5 pt-1">
          <motion.div variants={listItemVariants}>
            <ActionCard label="My Student Reflection" points={studentCard?.points ?? 30} color="golden" done={completion.student_done} statusText={getCardStatus(studentCard)} onClick={() => router.push('/student/reflection/student')} />
          </motion.div>
          <motion.div variants={listItemVariants}>
            <ActionCard label="My Parent Reflection" points={parentCard?.points ?? 30} color="pink" done={completion.parent_done} statusText={getCardStatus(parentCard)} onClick={() => router.push('/student/reflection/parent')} />
          </motion.div>
          <motion.div variants={listItemVariants}>
            <ActionCard label="Extra Reflection" points={extraCard?.points ?? 20} color="orange" done={completion.extra_done} statusText={getCardStatus(extraCard)} onClick={() => router.push('/student/reflection/extra')} />
          </motion.div>
          <motion.div variants={listItemVariants}>
            <ActionCard label="Share Some News" color="salmon" statusText="Share a proud moment from today" onClick={() => router.push('/student/news')} />
          </motion.div>
          <motion.div variants={listItemVariants}>
            <ActionCard label="See All Reflections" color="burgundy" statusText="Look back at your progress" onClick={() => router.push('/student/reflections')} />
          </motion.div>
        </motion.div>
      </div>
    </main>
  )
}
