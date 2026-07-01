import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Status from './components/Status.jsx'
import Board from './components/Board.jsx'
import RestartButton from './components/RestartButton.jsx'
import { calculateWinner, isDraw } from './utils/gameLogic.js'
import {
  playMoveSound,
  playWinSound,
  playDrawSound,
  playRestartSound,
} from './utils/sounds.js'

const EMPTY_BOARD = Array(9).fill(null)

const DEFAULT_STATS = { xWins: 0, oWins: 0, draws: 0 }

/**
 * Main application component — manages game state, statistics, and settings.
 */
function App() {
  const [squares, setSquares] = useState(EMPTY_BOARD)
  const [xIsNext, setXIsNext] = useState(true)
  const [moveCount, setMoveCount] = useState(0)
  const [stats, setStats] = useState(DEFAULT_STATS)
  const [darkMode, setDarkMode] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [gameRecorded, setGameRecorded] = useState(false)

  const { winner, line: winningLine } = calculateWinner(squares)
  const draw = isDraw(squares, winner)
  const gameOver = Boolean(winner || draw)

  // Load saved preferences and statistics from localStorage on first render
  useEffect(() => {
    const savedStats = localStorage.getItem('ticTacToeStats')
    const savedTheme = localStorage.getItem('ticTacToeDarkMode')
    const savedSound = localStorage.getItem('ticTacToeSound')

    if (savedStats) {
      setStats(JSON.parse(savedStats))
    }
    if (savedTheme) {
      setDarkMode(savedTheme === 'true')
    }
    if (savedSound) {
      setSoundEnabled(savedSound === 'true')
    }
  }, [])

  // Apply theme class to the document root
  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    localStorage.setItem('ticTacToeDarkMode', String(darkMode))
  }, [darkMode])

  // Persist sound preference
  useEffect(() => {
    localStorage.setItem('ticTacToeSound', String(soundEnabled))
  }, [soundEnabled])

  // Update statistics once when a game ends
  useEffect(() => {
    if (gameOver && !gameRecorded) {
      setStats((prev) => {
        const updated = { ...prev }
        if (winner === 'X') updated.xWins += 1
        else if (winner === 'O') updated.oWins += 1
        else if (draw) updated.draws += 1

        localStorage.setItem('ticTacToeStats', JSON.stringify(updated))
        return updated
      })
      setGameRecorded(true)

      if (winner) playWinSound(soundEnabled)
      else if (draw) playDrawSound(soundEnabled)
    }
  }, [gameOver, gameRecorded, winner, draw, soundEnabled])

  /**
   * Handles a square click — ignores invalid moves and updates board state.
   */
  function handleSquareClick(index) {
    if (gameOver || squares[index]) return

    const nextSquares = squares.slice()
    nextSquares[index] = xIsNext ? 'X' : 'O'

    setSquares(nextSquares)
    setXIsNext(!xIsNext)
    setMoveCount((count) => count + 1)
    playMoveSound(soundEnabled)
  }

  /**
   * Resets the board for a new round while keeping statistics intact.
   */
  function handleRestart() {
    setSquares(EMPTY_BOARD)
    setXIsNext(true)
    setMoveCount(0)
    setGameRecorded(false)
    playRestartSound(soundEnabled)
  }

  function handleToggleTheme() {
    setDarkMode((prev) => !prev)
  }

  function handleToggleSound() {
    setSoundEnabled((prev) => !prev)
  }

  return (
    <div className="app">
      <div className="app__background" aria-hidden="true" />

      <main className="app__container">
        <Header
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        <section className="game-card">
          <Status
            winner={winner}
            isDraw={draw}
            xIsNext={xIsNext}
            moveCount={moveCount}
          />

          <Board
            squares={squares}
            onSquareClick={handleSquareClick}
            winningLine={winningLine}
            gameOver={gameOver}
          />

          <RestartButton onRestart={handleRestart} />
        </section>

        <section className="stats-card" aria-label="Game statistics">
          <h2 className="stats-card__title">Statistics</h2>
          <div className="stats-card__grid">
            <div className="stat stat--x">
              <span className="stat__label">X Wins</span>
              <span className="stat__value">{stats.xWins}</span>
            </div>
            <div className="stat stat--o">
              <span className="stat__label">O Wins</span>
              <span className="stat__value">{stats.oWins}</span>
            </div>
            <div className="stat stat--draw">
              <span className="stat__label">Draws</span>
              <span className="stat__value">{stats.draws}</span>
            </div>
          </div>
        </section>

        <footer className="app__footer">
          <p>Built with React + Vite · Two-player local game</p>
        </footer>
      </main>
    </div>
  )
}

export default App
