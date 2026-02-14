import Basketball from './Basketball'

export default function ResultsScreen({ game, onPlayAgain, backgroundImage }) {
  const {
    score,
    correctAnswers,
    totalAnswered,
    accuracy,
    averageTime,
    bestStreak,
  } = game

  const rating = score >= 500 ? 'MVP' : score >= 300 ? 'All-Star' : score >= 150 ? 'Starter' : 'Rookie'
  const ratingEmoji = score >= 500 ? '\u{1F3C6}' : score >= 300 ? '\u{2B50}' : score >= 150 ? '\u{1F3C0}' : '\u{1F4AA}'

  return (
    <div className="court-floor min-h-dvh flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background image */}
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}

      <div className="relative z-10 flex flex-col items-center gap-5 sm:gap-6 max-w-md w-full">
        {/* Title */}
        <div className="text-center animate-fade-up">
          <p className="text-6xl mb-3">{ratingEmoji}</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Game Over!</h2>
          <p className="text-basketball text-xl sm:text-2xl font-bold mt-1">{rating}</p>
        </div>

        {/* Score */}
        <div className="animate-score-pop">
          <div className="bg-basketball/20 border border-basketball/30 rounded-2xl px-8 py-4 text-center">
            <p className="text-white/60 text-sm">Final Score</p>
            <p className="text-5xl sm:text-6xl font-black text-white tabular-nums">{score}</p>
          </div>
        </div>

        {/* Stats grid */}
        <div className="w-full bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="grid grid-cols-2 gap-3">
            <StatCard label="Correct" value={correctAnswers} sub={`of ${totalAnswered}`} />
            <StatCard label="Accuracy" value={`${accuracy}%`} color={accuracy >= 80 ? 'text-success' : accuracy >= 50 ? 'text-yellow-400' : 'text-danger'} />
            <StatCard label="Avg Speed" value={`${averageTime.toFixed(1)}s`} />
            <StatCard label="Best Streak" value={bestStreak} icon="\u{1F525}" />
          </div>
        </div>

        {/* Play again */}
        <button
          onClick={onPlayAgain}
          className="
            w-full py-4 sm:py-5 px-8 rounded-2xl
            bg-basketball text-white font-bold text-xl sm:text-2xl
            animate-pulse-glow active:scale-95
            transition-transform duration-150
            touch-manipulation
            animate-fade-up
          "
          style={{ animationDelay: '0.4s' }}
        >
          <span className="flex items-center justify-center gap-3">
            <Basketball className="!w-8 !h-8 sm:!w-10 sm:!h-10" />
            Play Again
          </span>
        </button>
      </div>
    </div>
  )
}

function StatCard({ label, value, sub, color = 'text-white', icon }) {
  return (
    <div className="bg-white/5 rounded-xl p-3 text-center">
      <p className="text-white/50 text-xs sm:text-sm">{label}</p>
      <p className={`font-bold text-xl sm:text-2xl ${color} tabular-nums`}>
        {icon && <span className="mr-1">{icon}</span>}
        {value}
      </p>
      {sub && <p className="text-white/40 text-xs">{sub}</p>}
    </div>
  )
}
