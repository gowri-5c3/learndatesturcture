/* ============================================================
 * AnimationEngine — step-based playback controller.
 * Drives a list of "steps" (each a function that mutates the
 * VisualizationEngine) with play/pause, speed control, step
 * forward/back, and reset. Emits state + log messages.
 * ============================================================ */

import { VisualizationEngine } from './visualizationEngine.js';

/**
 * @typedef {Object} AnimStep
 * @property {string} label
 * @property {(eng) => void} apply
 */

/**
 * @typedef {Object} AnimController
 * @property {HTMLElement} root
 * @property {(steps[]) => void} load
 * @property {() => Promise<void>} play
 * @property {() => void} pause
 * @property {() => void} stepForward
 * @property {() => void} stepBack
 * @property {() => void} reset
 * @property {(mult) => void} setSpeed
 * @property {() => boolean} isPlaying
 */

/** @returns {AnimController} */
export function createAnimationEngine(engine) {
  let steps = [];
  let cursor = 0;
  let playing = false;
  let speed = 1; // multiplier
  let baseDelay = 600; // ms at 1x

  const root = document.createElement('div');
  root.className = 'anim-controls';
  root.innerHTML = `
    <button class="anim-btn" data-act="back" title="Step back">${stepIcon('back')}</button>
    <button class="anim-btn anim-play" data-act="play" title="Play/Pause">${playIcon()}</button>
    <button class="anim-btn" data-act="fwd" title="Step forward">${stepIcon('fwd')}</button>
    <div class="anim-speed">
      <span>Speed</span>
      <input type="range" min="0.25" max="4" step="0.25" value="1" data-speed />
      <span class="anim-speed-val">1x</span>
    </div>
    <button class="anim-btn anim-reset" data-act="reset" title="Reset">${resetIcon()}</button>
    <div class="anim-progress"><div class="anim-progress-fill" data-prog></div></div>
    <div class="anim-step-label" data-label>No steps loaded</div>
  `;

  const playBtn = root.querySelector('[data-act="play"]') ;
  const labelEl = root.querySelector('[data-label]') ;
  const progEl = root.querySelector('[data-prog]') ;
  const speedSlider = root.querySelector('[data-speed]') ;
  const speedVal = root.querySelector('.anim-speed-val') ;

  function updateUI() {
    labelEl.textContent = steps.length ? `Step ${cursor}/${steps.length}: ${steps[cursor - 1]?.label ?? 'Ready'}` : 'No steps loaded';
    progEl.style.width = steps.length ? `${(cursor / steps.length) * 100}%` : '0%';
    playBtn.innerHTML = playing ? pauseIcon() : playIcon();
  }

  function applyStep(i) {
    if (i < 0 || i >= steps.length) return;
    steps[i].apply(engine);
    cursor = i + 1;
    updateUI();
  }

  async function play() {
    if (playing || cursor >= steps.length) {
      if (cursor >= steps.length) cursor = 0; // replay from start
    }
    playing = true;
    updateUI();
    while (playing && cursor < steps.length) {
      applyStep(cursor);
      await delay(baseDelay / speed);
    }
    playing = false;
    updateUI();
  }

  function pause() {
    playing = false;
    updateUI();
  }

  function stepForward() {
    if (playing) pause();
    if (cursor < steps.length) applyStep(cursor);
  }

  function stepBack() {
    if (playing) pause();
    if (cursor <= 0) return;
    // Replay from the beginning up to the step before the current cursor.
    const replayTo = Math.max(-1, cursor - 2);
    cursor = 0;
    engine.clear();
    for (let i = 0; i <= replayTo; i++) applyStep(i);
    updateUI();
  }

  function reset() {
    pause();
    cursor = 0;
    engine.clear();
    updateUI();
  }

  function setSpeed(mult) {
    speed = mult;
    speedVal.textContent = `${mult}x`;
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  // wire buttons
  playBtn.addEventListener('click', () => { if (playing) pause(); else void play(); });
  root.querySelector('[data-act="fwd"]').addEventListener('click', stepForward);
  root.querySelector('[data-act="back"]').addEventListener('click', stepBack);
  root.querySelector('[data-act="reset"]').addEventListener('click', reset);
  speedSlider.addEventListener('input', () => setSpeed(parseFloat(speedSlider.value)));

  return {
    root,
    load: (s) => { steps = s; cursor = 0; engine.clear(); updateUI(); },
    play,
    pause,
    stepForward,
    stepBack,
    reset,
    setSpeed,
    isPlaying: () => playing,
  };
}

/* ---- icons ---- */
function playIcon() { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>'; }
function pauseIcon() { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'; }
function stepIcon(dir) {
  return dir === 'fwd'
    ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>'
    : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>';
}
function resetIcon() { return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>'; }
