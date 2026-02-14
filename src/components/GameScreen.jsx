import Timer from './Timer'
import ScoreBoard from './ScoreBoard'
import QuestionCard from './QuestionCard'
import BasketballHoop from './BasketballHoop'

export default function GameScreen({ game, backgroundImage }) {
  const {
    question,
    score,
    timeLeft,
    streak,
    feedback,
    submitAnswer,
  } = game

  return (
    <div className="court-floor min-h-dvh flex flex-col relative overflow-hidden">
      {/* Background image */}
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}

      <div className="relative z-10 flex flex-col min-h-dvh">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-3 pb-2 safe-area-top">
          <ScoreBoard score={score} streak={streak} />
          <Timer timeLeft={timeLeft} />
        </div>

        {/* Game area */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 pb-8 gap-4 sm:gap-6">
          <BasketballHoop animate={feedback?.type === 'correct'} />
          <QuestionCard
            question={question}
            onSubmit={submitAnswer}
            feedback={feedback}
          />
        </div>
      </div>
    </div>
  )
}
