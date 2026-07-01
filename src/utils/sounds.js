/**
 * Lightweight sound helper using the Web Audio API.
 * Set enabled to false to mute all game sounds instantly.
 */

let audioContext = null

function getContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioContext
}

function playTone(frequency, duration, type = 'sine', volume = 0.08) {
  const context = getContext()
  const oscillator = context.createOscillator()
  const gainNode = context.createGain()

  oscillator.type = type
  oscillator.frequency.value = frequency
  gainNode.gain.value = volume

  oscillator.connect(gainNode)
  gainNode.connect(context.destination)

  oscillator.start()
  oscillator.stop(context.currentTime + duration)
}

export function playMoveSound(enabled) {
  if (!enabled) return
  playTone(520, 0.08)
}

export function playWinSound(enabled) {
  if (!enabled) return
  playTone(660, 0.12)
  setTimeout(() => playTone(880, 0.15), 120)
}

export function playDrawSound(enabled) {
  if (!enabled) return
  playTone(440, 0.1)
  setTimeout(() => playTone(330, 0.12), 100)
}

export function playRestartSound(enabled) {
  if (!enabled) return
  playTone(600, 0.06)
}
