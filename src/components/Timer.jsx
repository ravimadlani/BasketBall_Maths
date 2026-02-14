export default function Timer({ timeLeft }) {
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const isLow = timeLeft <= 30
  const isCritical = timeLeft <= 10

  return (
    <div
      className={`
        flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-lg sm:text-xl
        transition-all duration-300
        ${isCritical
          ? 'bg-danger/20 text-danger animate-pulse'
          : isLow
            ? 'bg-yellow-500/20 text-yellow-400'
            : 'bg-white/10 text-white'
        }
      `}
    >
      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
      <span className="tabular-nums">
        {minutes}:{seconds.toString().padStart(2, '0')}
      </span>
    </div>
  )
}
