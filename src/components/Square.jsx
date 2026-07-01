/**
 * Single clickable cell on the Tic-Tac-Toe board.
 */
function Square({ value, onClick, isWinning, disabled, index }) {
  return (
    <button
      type="button"
      className={`square ${value ? `square--${value.toLowerCase()}` : ''} ${
        isWinning ? 'square--winning' : ''
      }`}
      onClick={onClick}
      disabled={disabled}
      aria-label={value ? `Square ${index + 1}, ${value}` : `Empty square ${index + 1}`}
    >
      <span className="square__mark">{value}</span>
    </button>
  )
}

export default Square
