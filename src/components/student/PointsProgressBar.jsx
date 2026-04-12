const DEFAULT_MILESTONES = [500, 1000, 2000, 3000]

function formatMilestoneLabel(value) {
  if (value < 1000) return value.toString()
  if (value % 1000 === 0) return `${value / 1000}K`
  return `${value}`
}

function GiftIcon({ unlocked }) {
  return (
    <img
      src={unlocked ? '/gift.svg' : '/gift-outline.svg'}
      alt=""
      aria-hidden="true"
      className="w-6 h-6 flex-shrink-0"
    />
  )
}

export default function PointsProgressBar({ points = 0, milestones = DEFAULT_MILESTONES }) {
  const safeMilestones = Array.isArray(milestones) && milestones.length > 0 ? milestones : DEFAULT_MILESTONES
  const maxPoints = safeMilestones[safeMilestones.length - 1]
  const pct = Math.min((points / maxPoints) * 100, 100)

  return (
    <div className="w-full select-none">
      <div className="flex justify-between items-end mb-2">
        <span className="text-xs font-bold text-golden">0</span>

        {safeMilestones.map((m) => (
          <div key={m} className="flex flex-col items-center gap-0.5">
            <GiftIcon unlocked={points >= m} />
            <span className="text-xs font-bold text-golden">{formatMilestoneLabel(m)}</span>
          </div>
        ))}
      </div>

      <div className="relative h-10 bg-peach rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 flex items-center justify-end pr-4"
          style={{
            width: `${Math.max(pct, 12)}%`,
            background: 'linear-gradient(to right, #FBB136 0%, #FFA9A2 100%)',
          }}
        >
          <span className="text-white font-extrabold text-sm whitespace-nowrap drop-shadow-sm">
            {points.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  )
}
