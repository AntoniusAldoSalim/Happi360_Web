'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import PointsBadge from '@/components/student/PointsBadge'
import ActionCard from '@/components/student/ActionCard'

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
      .then((res) => {
        setData(res.data)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-burgundy font-bold text-lg">Loading...</p>
      </div>
    )
  }

  const completion = data?.completion ?? {}
  const pointsSummary = data?.points_summary
  const cards = Object.fromEntries((pointsSummary?.cards ?? []).map((card) => [card.key, card]))
  const studentCard = cards.student_reflection
  const parentCard = cards.parent_reflection
  const extraCard = cards.extra_reflection
  const dailyPoints = pointsSummary?.today_points ?? 0
  const dailyMax = pointsSummary?.daily_max_points ?? 100
  const remainingToday = pointsSummary?.remaining_today_points ?? Math.max(dailyMax - dailyPoints, 0)
  const dailyBonusPoints = pointsSummary?.daily_bonus_points ?? 20

  let dailyMessage = ''
  if (pointsSummary?.daily_bonus_earned) {
    dailyMessage = `Daily bonus earned: +${dailyBonusPoints}`
  } else if (remainingToday === 0) {
    dailyMessage = 'Amazing consistency. You earned all your points today.'
  }

  return (
    <main className="flex-1 px-8 pt-4 pb-8 md:px-10">
      <div className="w-full max-w-[1130px] mx-auto grid grid-cols-1 md:grid-cols-[0.95fr_1.12fr] gap-5 items-start">
        <div className="bg-[#FFF7F4] rounded-[32px] shadow-sm px-8 py-7 md:px-9 md:py-7 min-h-[500px] flex flex-col items-center justify-start gap-5 relative overflow-hidden">
          <img
            src="/flower-pink.svg"
            alt=""
            aria-hidden="true"
            className="absolute -top-5 -left-7 w-22 pointer-events-none select-none opacity-90"
          />
          <img
            src="/flower-hib.svg"
            alt=""
            aria-hidden="true"
            className="absolute -bottom-2 -left-5 w-[74px] pointer-events-none select-none opacity-85"
          />
          <img
            src="/star-orange.svg"
            alt=""
            aria-hidden="true"
            className="absolute bottom-8 right-7 w-12 pointer-events-none select-none"
          />

          <PointsBadge points={data?.student?.total_points ?? 0} />

          <div className="text-center max-w-[320px]">
            <h2 className="text-[28px] md:text-[30px] font-extrabold leading-none text-burgundy">
              {data?.student?.first_name} {data?.student?.last_name}
            </h2>
            <p className="text-burgundy font-semibold text-[14px] mt-4 leading-none">
              {data?.today_formatted}
            </p>
            <p className="text-burgundy font-extrabold text-[14px] mt-5 leading-none">
              Today: {dailyPoints} / {dailyMax} points earned
            </p>
            {dailyMessage && <p className="text-burgundy/70 font-semibold text-xs mt-2">{dailyMessage}</p>}
          </div>

          {data?.quote && (
            <blockquote className="text-center text-[14px] leading-[1.45] text-burgundy italic font-semibold max-w-[320px] px-2 mt-2">
              &ldquo;{data.quote.text}&rdquo;
              {data.quote.attribution && (
                <footer className="mt-2 text-burgundy/75 not-italic font-bold leading-none">{data.quote.attribution}</footer>
              )}
            </blockquote>
          )}
        </div>

        <div className="flex flex-col gap-2.5 pt-1">
          <ActionCard
            label="My Student Reflection"
            points={studentCard?.points ?? 30}
            color="golden"
            done={completion.student_done}
            statusText={getCardStatus(studentCard)}
            onClick={() => router.push('/student/reflection/student')}
          />
          <ActionCard
            label="My Parent Reflection"
            points={parentCard?.points ?? 30}
            color="pink"
            done={completion.parent_done}
            statusText={getCardStatus(parentCard)}
            onClick={() => router.push('/student/reflection/parent')}
          />
          <ActionCard
            label="Extra Reflection"
            points={extraCard?.points ?? 20}
            color="orange"
            done={completion.extra_done}
            statusText={getCardStatus(extraCard)}
            onClick={() => router.push('/student/reflection/extra')}
          />
          <ActionCard
            label="Share Some News"
            color="salmon"
            statusText="Share a proud moment from today"
            onClick={() => router.push('/student/news')}
          />
          <ActionCard
            label="See All Reflections"
            color="burgundy"
            statusText="Look back at your progress"
            onClick={() => router.push('/student/reflections')}
          />
        </div>
      </div>
    </main>
  )
}
