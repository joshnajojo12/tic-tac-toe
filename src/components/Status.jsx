/**
 * Displays current turn, winner, or draw message.
 */
function Status({ winner, isDraw, xIsNext, moveCount }) {
  let message = ''
  let statusClass = 'status__message'

  if (winner) {
    message = `Player ${winner} wins!`
    statusClass += ' status__message--winner'
  } else if (isDraw) {
    message = "It's a draw!"
    statusClass += ' status__message--draw'
  } else {
    message = `Player ${xIsNext ? 'X' : 'O'}'s turn`
  }

  return (
    <div className="status">
      <p className={statusClass}>{message}</p>
      <p className="status__moves">Moves: {moveCount}</p>
    </div>
  )
}

export default Status
