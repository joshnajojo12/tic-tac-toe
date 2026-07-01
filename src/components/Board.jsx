import Square from './Square.jsx'

/**
 * Renders the 3x3 game grid using nine Square components.
 */
function Board({ squares, onSquareClick, winningLine, gameOver }) {
  return (
    <div className="board" role="grid" aria-label="Tic-Tac-Toe board">
      {squares.map((value, index) => (
        <Square
          key={index}
          index={index}
          value={value}
          onClick={() => onSquareClick(index)}
          isWinning={winningLine?.includes(index)}
          disabled={gameOver || Boolean(value)}
        />
      ))}
    </div>
  )
}

export default Board
