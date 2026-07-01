/**
 * App header with title and theme/sound toggles.
 */
function Header({ darkMode, onToggleTheme, soundEnabled, onToggleSound }) {
  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__icon" aria-hidden="true">
          ✕○
        </span>
        <h1 className="header__title">Tic-Tac-Toe</h1>
      </div>

      <div className="header__controls">
        <button
          type="button"
          className="btn btn--toggle"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Disable sound effects' : 'Enable sound effects'}
        >
          {soundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}
        </button>
        <button
          type="button"
          className="btn btn--toggle"
          onClick={onToggleTheme}
          aria-pressed={darkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </header>
  )
}

export default Header
