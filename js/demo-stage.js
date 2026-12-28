// Shared dual-mode demo stage: live auto-playing animation + one-click real interactable widget
import { renderAnimatedDemo } from './animated-demos.js';
import { renderRuleDemo } from './demos.js';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Builds a forged.build obsidian glass demo stage supporting BOTH:
 *  - 'animate' (default): live looping motion demonstration of the design
 *  - 'live': real interactive HTML/JS widget the user can click, type, drag & test
 * Clicking the stage's pill switch — or clicking anywhere on an animated Part 1-3 preview —
 * smoothly flips straight into live interactive mode.
 */
export function createDemoStage(rule, { initialMode = 'animate', size = 'gallery' } = {}) {
  const stage = document.createElement('div');
  stage.className = `demo-stage-shell demo-stage-shell--${size}`;
  stage.dataset.ruleId = rule.id;

  const isPart4 = rule.part === 4;
  let mode = reducedMotion() ? 'live' : initialMode;

  const bar = document.createElement('div');
  bar.className = 'demo-stage-bar';

  const statusWrap = document.createElement('span');
  statusWrap.className = 'demo-stage-status';

  const dot = document.createElement('span');
  dot.className = 'demo-stage-dot';

  const statusText = document.createElement('span');
  statusText.className = 'mono';
  statusWrap.append(dot, statusText);

  const controls = document.createElement('div');
  controls.className = 'demo-stage-controls';

  const animBtn = document.createElement('button');
  animBtn.type = 'button';
  animBtn.className = 'stage-mode-btn';
  animBtn.textContent = 'Animate';

  const liveBtn = document.createElement('button');
  liveBtn.type = 'button';
  liveBtn.className = 'stage-mode-btn';
  liveBtn.textContent = 'Try live';

  const replayBtn = document.createElement('button');
  replayBtn.type = 'button';
  replayBtn.className = 'stage-mode-btn';
  replayBtn.setAttribute('aria-label', `Replay ${rule.id} animation`);
  replayBtn.textContent = '↻';

  controls.append(animBtn, liveBtn, replayBtn);
  bar.append(statusWrap, controls);

  const canvas = document.createElement('div');
  canvas.className = 'demo-stage-canvas';

  // Subtle bottom cue when viewing animation mode
  const hint = document.createElement('div');
  hint.className = 'demo-stage-hint mono';
  hint.textContent = isPart4
    ? 'Live animated · click or switch to Try live to play directly'
    : 'Auto-playing demo · click Try live to interact';

  function mount(nextMode) {
    mode = nextMode;
    canvas.innerHTML = '';
    animBtn.setAttribute('aria-pressed', String(mode === 'animate'));
    liveBtn.setAttribute('aria-pressed', String(mode === 'live'));
    stage.classList.toggle('is-live', mode === 'live');
    replayBtn.hidden = mode === 'live';

    if (mode === 'animate') {
      dot.className = 'demo-stage-dot is-anim';
      statusText.textContent = `${rule.id} · ANIMATING`;
      hint.textContent = isPart4
        ? 'Animation demo · switch to Try live for direct pointer/keyboard control'
        : 'Animation demo · click anywhere or Try live to interact';
      canvas.appendChild(renderAnimatedDemo(rule));
    } else {
      dot.className = 'demo-stage-dot is-live';
      statusText.textContent = `${rule.id} · INTERACTIVE`;
      hint.textContent = 'Interactive mode — click, type, toggle or drag directly';
      canvas.appendChild(renderRuleDemo(rule, `${size}-${Date.now().toString(36)}`));
    }
  }

  animBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mount('animate');
  });
  liveBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mount('live');
  });
  replayBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mount('animate');
  });

  // For Part 1-3 animated previews, clicking the preview canvas jumps straight into live interaction
  canvas.addEventListener('click', (e) => {
    if (mode === 'animate' && !isPart4 && !e.target.closest('button, a, input, label')) {
      mount('live');
    }
  });

  stage.append(bar, canvas, hint);
  mount(mode);

  stage.setMode = mount;
  return stage;
}
