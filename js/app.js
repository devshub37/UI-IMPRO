import { ANIMATIONS, SOURCE_REELS, buildAnimationPrompt, buildAllAnimationsPrompt } from './animations-data.js';
import { buildSpecimenControl } from './specimen.js';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const state = {
  group: 'all', // 'all' | 'button' | 'transition'
  query: '',
  autoWave: !reduced(),
};

let waveTimer = null;
let liveCells = [];

function showToast(msg) {
  const region = document.getElementById('toast-region');
  while (region.children.length >= 2) region.firstElementChild.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = msg;
  region.append(el);
  setTimeout(() => el.remove(), 2200);
}

async function copyText(text, btn, msg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (btn) {
      const orig = btn.dataset.orig || btn.textContent;
      btn.dataset.orig = orig;
      btn.textContent = 'Copied ✓';
      btn.classList.add('is-copied');
      clearTimeout(Number(btn.dataset.tid || 0));
      btn.dataset.tid = String(setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('is-copied');
      }, 1400));
    }
    showToast(msg);
  } catch {
    showToast('Copy failed — please copy manually');
  }
}

function renderGrid() {
  const grid = document.getElementById('specimen-grid');
  const countEl = document.getElementById('count-label');
  const q = state.query.trim().toLowerCase();

  const items = ANIMATIONS.filter((a) => {
    if (state.group !== 'all' && a.group !== state.group) return false;
    if (!q) return true;
    return `${a.num} ${a.name} ${a.tag || ''} ${a.desc || ''} ${a.spec} ${a.quote || ''}`.toLowerCase().includes(q);
  });

  countEl.textContent = `${items.length} ${items.length === 1 ? 'animation' : 'animations'}`;
  grid.innerHTML = '';
  liveCells = [];

  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `<p>No animations matched “${q.replace(/[<>&"]/g, '')}”.</p><button type="button" class="header-cta" id="reset-btn">Show all 74</button>`;
    empty.querySelector('#reset-btn').addEventListener('click', () => {
      state.group = 'all'; state.query = '';
      document.getElementById('anim-search').value = '';
      document.getElementById('search-clear').hidden = true;
      document.querySelectorAll('.seg-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.group === 'all')));
      renderGrid();
    });
    grid.append(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  items.forEach((anim) => {
    const cell = document.createElement('article');
    cell.className = 'spec-cell';
    cell.dataset.id = anim.id;

    const top = document.createElement('div');
    top.className = 'cell-top';
    const num = document.createElement('span');
    num.className = 'cell-num';
    num.textContent = anim.num;

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'cell-copy';
    copyBtn.textContent = 'Copy';
    copyBtn.setAttribute('aria-label', `Copy prompt for ${anim.name}`);
    copyBtn.addEventListener('click', () => copyText(buildAnimationPrompt(anim), copyBtn, `Copied “${anim.name}” prompt`));
    top.append(num, copyBtn);

    const stage = document.createElement('div');
    stage.className = 'cell-stage';
    const { element, triggerDemo } = buildSpecimenControl(anim);
    stage.append(element);

    const foot = document.createElement('div');
    foot.className = 'cell-meta';
    const footRow = document.createElement('div');
    footRow.className = 'cell-foot';
    const name = document.createElement('span');
    name.className = 'cell-name';
    name.textContent = anim.name;
    const tag = document.createElement('span');
    tag.className = 'cell-tag';
    const tagText = anim.tag || (anim.group === 'transition' ? 'UI' : 'BTN');
    tag.textContent = tagText;
    tag.dataset.tag = tagText;
    footRow.append(name, tag);

    const desc = document.createElement('p');
    desc.className = 'cell-desc';
    desc.textContent = anim.desc;

    foot.append(footRow, desc);
    cell.append(top, stage, foot);
    frag.append(cell);
    liveCells.push({ cell, triggerDemo });
  });

  grid.append(frag);
}

// Asynchronous wave playback mimicking the live Instagram reel poster
function startAutoWave() {
  stopAutoWave();
  if (!state.autoWave || reduced()) return;
  waveTimer = setInterval(() => {
    if (!liveCells.length || document.hidden) return;
    // Trigger 2 visible cells at random so the specimen feels alive without chaos
    const visible = liveCells.filter(({ cell }) => {
      const r = cell.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    });
    const pool = visible.length ? visible : liveCells.slice(0, 6);
    for (let i = 0; i < Math.min(2, pool.length); i++) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick.cell.matches(':hover')) continue;
      pick.cell.classList.remove('is-demo');
      void pick.cell.offsetWidth;
      pick.cell.classList.add('is-demo');
      pick.triggerDemo();
      setTimeout(() => pick.cell.classList.remove('is-demo'), 900);
    }
  }, 1150);
}

function stopAutoWave() {
  if (waveTimer) { clearInterval(waveTimer); waveTimer = null; }
}

function init() {
  renderGrid();

  // Credits line
  const credits = document.getElementById('credits-line');
  credits.innerHTML = SOURCE_REELS.map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.creator}</a>`).join(' · ') + ` · © ${new Date().getFullYear()} UI Craft`;

  // Search
  const inp = document.getElementById('anim-search');
  const clr = document.getElementById('search-clear');
  let t = null;
  inp.addEventListener('input', () => {
    clr.hidden = !inp.value;
    clearTimeout(t);
    t = setTimeout(() => { state.query = inp.value; renderGrid(); }, 100);
  });
  clr.addEventListener('click', () => { inp.value = ''; clr.hidden = true; state.query = ''; renderGrid(); inp.focus(); });

  // Group filter
  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.group = btn.dataset.group;
      document.querySelectorAll('.seg-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderGrid();
    });
  });

  // Auto wave toggle
  const waveBtn = document.getElementById('wave-toggle');
  const waveLbl = document.getElementById('wave-label');
  const syncWave = () => {
    waveBtn.setAttribute('aria-pressed', String(state.autoWave));
    waveLbl.textContent = `Auto wave: ${state.autoWave ? 'ON' : 'OFF'}`;
    if (state.autoWave) startAutoWave(); else stopAutoWave();
  };
  waveBtn.addEventListener('click', () => { state.autoWave = !state.autoWave; syncWave(); });
  syncWave();

  // Copy all prompts
  document.getElementById('copy-all-btn').addEventListener('click', (e) => {
    copyText(buildAllAnimationsPrompt(), e.currentTarget, 'Copied all 74 animation prompts');
  });
}

document.addEventListener('DOMContentLoaded', init);
