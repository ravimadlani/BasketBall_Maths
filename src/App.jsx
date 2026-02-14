import { usePexels } from './hooks/usePexels'
import { useGame } from './hooks/useGame'
import StartScreen from './components/StartScreen'
import GameScreen from './components/GameScreen'
import ResultsScreen from './components/ResultsScreen'

function App() {
  const { images } = usePexels()
  const game = useGame()

  if (game.gameState === 'idle') {
    return (
      <StartScreen
        onStart={game.startGame}
        backgroundImage={images.court}
      />
    )
  }

  if (game.gameState === 'playing') {
    return (
      <GameScreen
        game={game}
        backgroundImage={images.court}
      />
    )
  }

  return (
    <ResultsScreen
      game={game}
      onPlayAgain={game.startGame}
      backgroundImage={images.court}
    />
  )
}

export default App
