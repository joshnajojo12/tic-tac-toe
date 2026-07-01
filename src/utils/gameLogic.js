// Winning line combinations (row, column, diagonal indices)
const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

/**
 * Checks all winning lines and returns the winner plus the winning indices.
 */
export function calculateWinner(squares) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line }
    }
  }
  return { winner: null, line: null }
}

/**
 * Returns true when the board is full and there is no winner.
 */
export function isDraw(squares, winner) {
  return !winner && squares.every((square) => square !== null)
}
