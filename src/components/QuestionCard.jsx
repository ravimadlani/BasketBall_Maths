import { useState, useRef, useEffect } from 'react'

export default function QuestionCard({ question, onSubmit, feedback }) {
  const [answer, setAnswer] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    setAnswer('')
    if (inputRef.current && !feedback) {
      inputRef.current.focus()
    }
  }, [question, feedback])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (answer === '' || feedback) return
    onSubmit(parseInt(answer, 10))
    setAnswer('')
  }

  return (
    <div className="relative w-full max-w-sm mx-auto">
      <div
        className={`
          relative bg-white/10 backdrop-blur-sm rounded-3xl p-6 sm:p-8
          border border-white/20 shadow-2xl
          transition-all duration-300
          ${feedback?.type === 'correct' ? 'border-success/50' : ''}
          ${feedback?.type === 'wrong' ? 'animate-shake border-danger/50' : ''}
        `}
      >
        {/* Question */}
        <div className="text-center mb-6">
          <p className="text-white/60 text-sm sm:text-base mb-2">What is...</p>
          <p className="text-4xl sm:text-5xl font-bold text-white">
            {question.a} <span className="text-basketball">&times;</span> {question.b}
          </p>
        </div>

        {/* Answer input */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            ref={inputRef}
            type="number"
            inputMode="numeric"
            pattern="[0-9]*"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={!!feedback}
            placeholder="?"
            autoFocus
            className="
              w-full text-center text-3xl sm:text-4xl font-bold
              bg-white/10 border-2 border-white/30 rounded-2xl
              py-3 px-4 text-white placeholder-white/30
              focus:outline-none focus:border-basketball focus:ring-2 focus:ring-basketball/30
              disabled:opacity-50
              transition-all duration-200
            "
          />
          <button
            type="submit"
            disabled={answer === '' || !!feedback}
            className="
              w-full py-3 sm:py-4 px-6 rounded-2xl font-bold text-lg sm:text-xl
              bg-basketball text-white
              active:scale-95 transition-all duration-150
              disabled:opacity-40 disabled:cursor-not-allowed
              hover:bg-basketball-dark
              touch-manipulation
            "
          >
            Shoot!
          </button>
        </form>

        {/* Feedback overlay */}
        {feedback && (
          <div
            className={`
              absolute inset-0 flex flex-col items-center justify-center
              rounded-3xl backdrop-blur-sm
              ${feedback.type === 'correct' ? 'bg-success/20' : 'bg-danger/20'}
              animate-fade-up
            `}
          >
            {feedback.type === 'correct' ? (
              <>
                <span className="text-5xl sm:text-6xl mb-2">&#x1F3C0;</span>
                <p className="text-success font-bold text-2xl sm:text-3xl">Swish!</p>
                <p className="text-gold font-bold text-xl">+{feedback.points} pts</p>
                {feedback.quick && (
                  <p className="text-yellow-400 text-sm mt-1">Quick shot bonus!</p>
                )}
              </>
            ) : (
              <>
                <span className="text-5xl sm:text-6xl mb-2">&#x274C;</span>
                <p className="text-danger font-bold text-2xl sm:text-3xl">Miss!</p>
                <p className="text-white/80 text-lg">
                  Answer: <span className="font-bold">{feedback.correctAnswer}</span>
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
