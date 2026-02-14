import { useState, useCallback, useRef, useEffect } from 'react'

const GAME_DURATION = 5 * 60 // 5 minutes in seconds
const QUICK_ANSWER_THRESHOLD = 3 // seconds for bonus points
const BASE_POINTS = 10
const QUICK_BONUS = 5
const STREAK_BONUS = 2

function generateQuestion() {
  const a = Math.floor(Math.random() * 11) + 2 // 2-12
  const b = Math.floor(Math.random() * 11) + 2 // 2-12
  return { a, b, answer: a * b }
}

export function useGame() {
  const [gameState, setGameState] = useState('idle') // idle, playing, finished
  const [question, setQuestion] = useState(generateQuestion())
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [totalAnswered, setTotalAnswered] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [feedback, setFeedback] = useState(null) // { type: 'correct'|'wrong', points }
  const [questionTimes, setQuestionTimes] = useState([])

  const questionStartTime = useRef(Date.now())
  const timerRef = useRef(null)

  useEffect(() => {
    if (gameState === 'playing') {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current)
            setGameState('finished')
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [gameState])

  const startGame = useCallback(() => {
    setGameState('playing')
    setScore(0)
    setTimeLeft(GAME_DURATION)
    setStreak(0)
    setBestStreak(0)
    setTotalAnswered(0)
    setCorrectAnswers(0)
    setFeedback(null)
    setQuestionTimes([])
    setQuestion(generateQuestion())
    questionStartTime.current = Date.now()
  }, [])

  const submitAnswer = useCallback((userAnswer) => {
    const timeTaken = (Date.now() - questionStartTime.current) / 1000
    setTotalAnswered(prev => prev + 1)

    if (userAnswer === question.answer) {
      const newStreak = streak + 1
      let points = BASE_POINTS
      if (timeTaken <= QUICK_ANSWER_THRESHOLD) points += QUICK_BONUS
      points += Math.min(newStreak, 10) * STREAK_BONUS

      setScore(prev => prev + points)
      setStreak(newStreak)
      setBestStreak(prev => Math.max(prev, newStreak))
      setCorrectAnswers(prev => prev + 1)
      setQuestionTimes(prev => [...prev, timeTaken])
      setFeedback({ type: 'correct', points, quick: timeTaken <= QUICK_ANSWER_THRESHOLD })
    } else {
      setStreak(0)
      setFeedback({ type: 'wrong', correctAnswer: question.answer })
    }

    setTimeout(() => {
      setFeedback(null)
      setQuestion(generateQuestion())
      questionStartTime.current = Date.now()
    }, 1200)
  }, [question, streak])

  const averageTime = questionTimes.length > 0
    ? questionTimes.reduce((a, b) => a + b, 0) / questionTimes.length
    : 0

  const accuracy = totalAnswered > 0
    ? Math.round((correctAnswers / totalAnswered) * 100)
    : 0

  return {
    gameState,
    question,
    score,
    timeLeft,
    streak,
    bestStreak,
    totalAnswered,
    correctAnswers,
    accuracy,
    averageTime,
    feedback,
    startGame,
    submitAnswer,
  }
}
