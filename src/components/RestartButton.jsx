/**
 * Resets the current game board without clearing statistics.
 */
function RestartButton({ onRestart }) {
  return (
    <button type="button" className="btn btn--primary" onClick={onRestart}>
      Restart Game
    </button>
  )
}

export default RestartButton
