export default function ScoreBoard({ score, streak }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="flex items-center gap-2 px-4 py-2 bg-basketball/20 rounded-xl">
        <span className="text-basketball text-sm sm:text-base font-medium">Score</span>
        <span className="text-white font-bold text-lg sm:text-xl tabular-nums">{score}</span>
      </div>

      {streak > 0 && (
        <div className="flex items-center gap-1 px-3 py-2 bg-gold/20 rounded-xl animate-score-pop">
          <span className="text-gold text-lg">&#x1F525;</span>
          <span className="text-gold font-bold text-lg sm:text-xl tabular-nums">{streak}</span>
        </div>
      )}
    </div>
  )
}
