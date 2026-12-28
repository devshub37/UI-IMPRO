import {
  ALL_RULES,
  RULE_MAP,
  PARTS,
  PART_MAP,
  PACK_META,
  ACTIVATION_PROMPT,
  WORKFLOW_STEPS,
  PRIORITIES,
  GUARDRAILS,
  A11Y_BASELINE,
  MOTION_BASELINE,
  FOLLOW_UP_PROMPTS,
  STACK_REFERENCE,
  SOURCES,
} from './data/index.js';
import { searchRules } from './search.js';
import { buildRulePrompt, buildRuleVerifyText, buildCombinedPrompt, buildCompletionReport } from './prompt-builder.js';
import { createDemoStage } from './demo-stage.js';
import { renderAnimatedDemo } from './animated-demos.js';
import { initAmbientCanvas } from './canvas-bg.js';

const STORAGE_PACK = 'uicraft_pack_v1';
const STORAGE_RECENT = 'uicraft_recent_v1';
const STORAGE_CHECKLIST = 'uicraft_checklist_v1';
const STORAGE_NOTES = 'uicraft_checklist_notes_v1';
const STORAGE_SCROLL = 'uicraft_gallery_scroll_y';

let internalNavCount = 0;

const state = {
  view: 'home', // 'home' | 'detail' | 'notfound'
  activeRuleId: null,
  strandIdx: 0, // 0..49 across ALL 50 UI designs
  partFilter: 'all',
  priorityFilter: 'all',
  savedOnly: false,
  sortBy: 'default',
  query: '',
  globalDemoMode: 'animate', // 'animate' | 'live'
  packFormat: 'full',
  packStack: 'auto',
  packIds: loadJson(STORAGE_PACK, []),
  recentIds: loadJson(STORAGE_RECENT, []),
  checklist: loadJson(STORAGE_CHECKLIST, {}),
  checklistNotes: loadJson(STORAGE_NOTES, {}),
};

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing or quota full
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ── Toast / Live region ────────────────────────────────────────────────────
function showToast(message, { type = 'success', undoLabel = null, onUndo = null, duration = 3400 } = {}) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  while (region.children.length >= 2) {
    region.firstElementChild.remove();
  }
  const el = document.createElement('div');
  el.className = `toast is-${type}`;
  el.setAttribute('role', type === 'error' ? 'alert' : 'status');

  const span = document.createElement('span');
  span.textContent = message;
  el.appendChild(span);

  if (undoLabel && onUndo) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toast-undo';
    btn.textContent = undoLabel;
    btn.addEventListener('click', () => {
      onUndo();
      el.remove();
    });
    el.appendChild(btn);
  }

  region.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 180ms ease';
    setTimeout(() => el.remove(), 200);
  }, duration);
}

async function copyText(text, triggerBtn = null, successMsg = 'Prompt copied to clipboard') {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (triggerBtn) {
      const prev = triggerBtn.dataset.origLabel || triggerBtn.textContent;
      triggerBtn.dataset.origLabel = prev;
      triggerBtn.classList.add('is-copied');
      triggerBtn.textContent = 'COPIED ✓';
      clearTimeout(Number(triggerBtn.dataset.copyTimer || 0));
      const tid = setTimeout(() => {
        triggerBtn.classList.remove('is-copied');
        triggerBtn.textContent = prev;
      }, 1600);
      triggerBtn.dataset.copyTimer = String(tid);
    }
    showToast(successMsg, { type: 'success' });
  } catch {
    showToast('Copy failed — select text manually and press Ctrl/Cmd+C.', { type: 'error' });
  }
}

// ── Preloader (.fl chromatic spark hairline) ───────────────────────────────
function runPreloader() {
  const pre = document.getElementById('preloader');
  if (!pre) return;
  if (reducedMotion() || sessionStorage.getItem('uicraft_loaded_v4')) {
    pre.remove();
    return;
  }
  const pctEl = pre.querySelector('.preloader-pct-num');
  const start = performance.now();
  const DURATION = 520;
  const frame = (now) => {
    const t = Math.min(1, (now - start) / DURATION);
    const eased = 1 - Math.pow(1 - t, 3);
    pre.style.setProperty('--p', eased.toFixed(4));
    if (pctEl) pctEl.textContent = String(Math.round(eased * 100));
    if (t < 1) requestAnimationFrame(frame);
    else {
      sessionStorage.setItem('uicraft_loaded_v4', '1');
      pre.classList.add('is-done');
      setTimeout(() => pre.remove(), 460);
    }
  };
  requestAnimationFrame(frame);
}

// ── Header Nav Pill Glide & Mobile Menu (R3.03 + R4.04) ────────────────────
function positionNavPill(activeEl, instant = false) {
  const track = document.getElementById('nav-pill-track');
  const pill = document.getElementById('nav-glide-pill');
  if (!track || !pill || !activeEl) return;
  const tr = track.getBoundingClientRect();
  const r = activeEl.getBoundingClientRect();
  if (!tr.width) return;
  pill.style.transition = instant || reducedMotion()
    ? 'none'
    : 'transform 460ms var(--ease-out-expo), width 460ms var(--ease-out-expo)';
  pill.style.width = `${r.width}px`;
  pill.style.transform = `translate3d(${r.left - tr.left}px, 0, 0)`;
}

function initNav() {
  const nav = document.getElementById('strand-nav');
  const navItems = [...document.querySelectorAll('.nav-item')];
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('mobile-drawer-close');

  const syncActiveNav = (key) => {
    let target = navItems[0];
    navItems.forEach((item) => {
      const match = item.dataset.nav === key;
      item.classList.toggle('is-active', match);
      if (match) {
        item.setAttribute('aria-current', 'page');
        target = item;
      } else {
        item.removeAttribute('aria-current');
      }
    });
    positionNavPill(target, false);
    document.querySelectorAll('.mobile-drawer-link').forEach((link) => {
      if (link.dataset.nav === key) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  };
  window.__syncActiveNav = syncActiveNav;

  requestAnimationFrame(() => positionNavPill(navItems[0], true));
  window.addEventListener('resize', () => {
    const active = navItems.find((i) => i.classList.contains('is-active')) || navItems[0];
    positionNavPill(active, true);
    if (window.innerWidth > 900 && drawer.classList.contains('is-open')) closeDrawer();
  });
  document.fonts?.ready.then(() => {
    const active = navItems.find((i) => i.classList.contains('is-active')) || navItems[0];
    positionNavPill(active, true);
  });

  const floatMark = document.getElementById('floating-prism');
  window.addEventListener(
    'scroll',
    () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 36);
      if (floatMark) {
        const dist = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
        floatMark.classList.toggle('is-visible', window.scrollY > 420 && dist > 140);
      }
      if (state.view === 'home') {
        const galleryTop = document.getElementById('gallery')?.getBoundingClientRect().top ?? 9999;
        const protocolTop = document.getElementById('protocol')?.getBoundingClientRect().top ?? 9999;
        if (protocolTop <= window.innerHeight * 0.4) syncActiveNav('protocol');
        else if (galleryTop <= window.innerHeight * 0.4) syncActiveNav('gallery');
        else syncActiveNav('strand');
      }
    },
    { passive: true }
  );

  let lastTrigger = null;
  function openDrawer() {
    lastTrigger = document.activeElement;
    drawer.classList.add('is-open');
    drawer.removeAttribute('inert');
    mobileBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('inert', '');
    mobileBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  mobileBtn.addEventListener('click', () => (drawer.classList.contains('is-open') ? closeDrawer() : openDrawer()));
  closeBtn.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
  });
  drawer.querySelectorAll('a, button[data-action]').forEach((el) => {
    el.addEventListener('click', () => {
      if (el.id !== 'mobile-drawer-close') closeDrawer();
    });
  });

  document.querySelectorAll('[data-open-pack]').forEach((btn) => btn.addEventListener('click', openPackDialog));
}

// ── Pack Selection & Sticky Bar ────────────────────────────────────────────
function togglePackRule(ruleId) {
  const idx = state.packIds.indexOf(ruleId);
  const rule = RULE_MAP.get(ruleId);
  if (idx >= 0) {
    state.packIds.splice(idx, 1);
    saveJson(STORAGE_PACK, state.packIds);
    showToast(`Removed ${ruleId} from pack`, {
      undoLabel: 'Undo',
      onUndo: () => {
        if (!state.packIds.includes(ruleId)) {
          state.packIds.splice(idx, 0, ruleId);
          saveJson(STORAGE_PACK, state.packIds);
          syncPackUI();
        }
      },
    });
  } else {
    state.packIds.push(ruleId);
    saveJson(STORAGE_PACK, state.packIds);
    showToast(`Added ${ruleId} — ${rule?.title || ''} to pack`);
  }
  syncPackUI();
}

function syncPackUI() {
  const count = state.packIds.length;
  document.querySelectorAll('[data-pack-count]').forEach((el) => {
    el.textContent = String(count);
    el.classList.toggle('is-zero', count === 0);
  });
  const savedCnt = document.getElementById('saved-filter-count');
  if (savedCnt) savedCnt.textContent = String(count);

  document.querySelectorAll('[data-toggle-pack]').forEach((btn) => {
    const active = state.packIds.includes(btn.dataset.togglePack);
    btn.setAttribute('aria-pressed', String(active));
    btn.textContent = active ? '✓ In pack' : '+ Pack';
    btn.closest('.showcase-row')?.classList.toggle('is-selected', active);
  });

  // Sync spotlight pack button
  const activeRule = ALL_RULES[state.strandIdx];
  const spotPack = document.getElementById('spot-pack-btn');
  if (spotPack && activeRule) {
    const inPack = state.packIds.includes(activeRule.id);
    spotPack.setAttribute('aria-pressed', String(inPack));
    spotPack.textContent = inPack ? '✓ In pack' : '+ Pack';
  }

  const bar = document.getElementById('sticky-pack-bar');
  const lbl = document.getElementById('sticky-pack-label');
  if (bar && lbl) {
    const open = count > 0;
    bar.classList.toggle('is-open', open);
    bar.setAttribute('aria-hidden', String(!open));
    lbl.textContent = `${count} ${count === 1 ? 'rule' : 'rules'} selected in custom pack`;
    document.documentElement.style.setProperty('--sticky-bar-h', open ? '78px' : '0px');
  }

  if (state.savedOnly && state.view === 'home') renderShowcaseList();
}

// ── Native <dialog> Pack Builder ───────────────────────────────────────────
function openPackDialog() {
  const dialog = document.getElementById('pack-dialog');
  if (!dialog) return;
  renderPackDialog();
  if (!dialog.open) dialog.showModal();
}

function renderPackDialog() {
  const list = document.getElementById('pack-items-list');
  const preview = document.getElementById('pack-prompt-preview');
  const countHeading = document.getElementById('pack-dialog-count');
  const selected = state.packIds.map((id) => RULE_MAP.get(id)).filter(Boolean);

  countHeading.textContent = `${selected.length} ${selected.length === 1 ? 'rule' : 'rules'}`;
  document.getElementById('pack-clear-btn').disabled = selected.length === 0;
  document.getElementById('pack-copy-combined-btn').disabled = selected.length === 0;
  document.getElementById('pack-download-btn').disabled = selected.length === 0;

  list.innerHTML = '';
  if (!selected.length) {
    list.innerHTML = '<p class="demo-muted" style="margin:0;">No rules selected yet. Click "+ Pack" beside any design to build a combined prompt.</p>';
  } else {
    selected.forEach((rule) => {
      const chip = document.createElement('span');
      chip.className = 'pack-item-chip';
      const label = document.createElement('span');
      label.textContent = `${rule.id} · ${rule.title}`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'pack-item-remove';
      rm.setAttribute('aria-label', `Remove ${rule.id}`);
      rm.textContent = '×';
      rm.addEventListener('click', () => { togglePackRule(rule.id); renderPackDialog(); });
      chip.append(label, rm);
      list.appendChild(chip);
    });
  }
  preview.textContent = buildCombinedPrompt(selected, { format: state.packFormat, stack: state.packStack });
}

function initPackDialog() {
  const dialog = document.getElementById('pack-dialog');
  const confirmDialog = document.getElementById('confirm-clear-dialog');
  document.getElementById('pack-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  document.getElementById('pack-format-select').addEventListener('change', (e) => { state.packFormat = e.target.value; renderPackDialog(); });
  document.getElementById('pack-stack-select').addEventListener('change', (e) => { state.packStack = e.target.value; renderPackDialog(); });

  const copyCombined = (btn) => {
    const rules = state.packIds.map((id) => RULE_MAP.get(id)).filter(Boolean);
    if (!rules.length) return;
    copyText(buildCombinedPrompt(rules, { format: state.packFormat, stack: state.packStack }), btn, `Copied combined prompt (${rules.length} rules)`);
  };
  document.getElementById('pack-copy-combined-btn').addEventListener('click', (e) => copyCombined(e.currentTarget));
  document.getElementById('sticky-copy-btn').addEventListener('click', (e) => copyCombined(e.currentTarget));
  document.getElementById('pack-download-btn').addEventListener('click', () => {
    const rules = state.packIds.map((id) => RULE_MAP.get(id)).filter(Boolean);
    if (!rules.length) return;
    const blob = new Blob([buildCombinedPrompt(rules, { format: state.packFormat, stack: state.packStack })], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ui-craft-pack-${rules.length}-rules.md`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Downloaded ui-craft-pack-${rules.length}-rules.md`);
  });

  document.getElementById('pack-clear-btn').addEventListener('click', () => confirmDialog.showModal());
  document.getElementById('confirm-clear-cancel').addEventListener('click', () => confirmDialog.close());
  document.getElementById('confirm-clear-yes').addEventListener('click', () => {
    const prev = [...state.packIds];
    state.packIds = [];
    saveJson(STORAGE_PACK, state.packIds);
    confirmDialog.close();
    renderPackDialog();
    syncPackUI();
    showToast('Cleared custom pack', {
      undoLabel: 'Undo',
      onUndo: () => { state.packIds = prev; saveJson(STORAGE_PACK, state.packIds); syncPackUI(); },
    });
  });
}

// ── 00 / 3D VERTICAL CURVED STRAND (ALL 50 DESIGNS, virtualized ±4 cards) ─
function renderStrandWindow() {
  const viewport = document.getElementById('strand-viewport');
  if (!viewport) return;
  const n = ALL_RULES.length;
  const active = state.strandIdx;
  viewport.innerHTML = '';

  // Render window of 7 cards around active index (-3 .. +3) for buttery 60fps 3D helix
  for (let diff = -3; diff <= 3; diff++) {
    const idx = ((active + diff) % n + n) % n;
    const rule = ALL_RULES[idx];
    const part = PART_MAP.get(rule.part);
    const abs = Math.abs(diff);
    const isActive = diff === 0;

    const card = document.createElement('div');
    card.className = `strand-card${isActive ? ' is-active' : ''}`;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', isActive ? '0' : '-1');
    card.setAttribute('aria-label', `${String(idx + 1).padStart(2, '0')} ${rule.id}: ${rule.title}`);

    const ty = diff * 88;
    const tx = abs === 0 ? 0 : -16 * abs;
    const tz = -abs * 118;
    const rotX = -diff * 16;
    const rotY = diff * 6;
    const scale = isActive ? 1 : abs === 1 ? 0.87 : abs === 2 ? 0.74 : 0.62;
    const op = isActive ? 1 : abs === 1 ? 0.54 : abs === 2 ? 0.24 : 0.08;

    card.style.zIndex = String(20 - abs);
    card.style.opacity = String(op);
    card.style.transform = reducedMotion()
      ? (isActive ? 'none' : `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`)
      : `translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`;

    card.innerHTML = `
      <div class="strand-card-top">
        <span style="display:inline-flex;align-items:center;gap:6px;">
          <span class="part-dot ${part.dotClass}"></span>
          <span>${String(idx + 1).padStart(2, '0')} · ${escapeHtml(rule.id)}</span>
        </span>
        <span>${escapeHtml(rule.priority)}</span>
      </div>`;

    const thumb = document.createElement('div');
    thumb.className = 'strand-card-thumb';
    if (abs <= 1) {
      thumb.appendChild(renderAnimatedDemo(rule, { compact: true }));
    } else {
      thumb.innerHTML = `<span class="eyebrow">${escapeHtml(rule.category)}</span>`;
    }

    const foot = document.createElement('div');
    foot.style.display = 'flex';
    foot.style.alignItems = 'center';
    foot.style.justifyContent = 'space-between';
    foot.style.gap = '10px';
    foot.innerHTML = `<div style="min-width:0;"><h3 class="strand-card-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(rule.title)}</h3><span class="strand-card-tag">${escapeHtml(part.shortTitle)} · ${escapeHtml(rule.category)}</span></div>`;

    card.append(thumb, foot);
    card.addEventListener('click', () => {
      if (!isActive) setStrandIndex(idx);
      else navigateToRule(rule.id);
    });
    viewport.appendChild(card);
  }

  // Update right-hand Spotlight with active design's dual-mode demo stage & COPY PROMPT
  const cur = ALL_RULES[active];
  const curPart = PART_MAP.get(cur.part);
  document.getElementById('strand-counter').textContent = `${String(active + 1).padStart(2, '0')} / ${n}`;
  document.getElementById('strand-scrub').value = String(active);

  document.getElementById('spot-eyebrow').innerHTML = `
    <span class="part-dot ${curPart.dotClass}"></span>
    <span>${String(active + 1).padStart(2, '0')}</span><span>/</span>
    <span>${escapeHtml(cur.id)}</span><span>/</span>
    <span>${escapeHtml(curPart.shortTitle)}</span><span>/</span>
    <span>${escapeHtml(cur.priority)}</span>`;
  document.getElementById('spot-title').textContent = cur.title;

  const qEl = document.getElementById('spot-quote');
  if (cur.reelQuote) {
    qEl.hidden = false;
    qEl.textContent = `“${cur.reelQuote}”`;
  } else {
    qEl.hidden = true;
  }

  document.getElementById('spot-summary').textContent = cur.summary;
  document.getElementById('spot-detail-link').href = `#rule/${cur.id}`;
  document.getElementById('spot-prompt-pre').textContent = buildRulePrompt(cur, state.packStack);

  const demoMount = document.getElementById('spot-demo-mount');
  demoMount.innerHTML = '';
  demoMount.appendChild(createDemoStage(cur, { initialMode: 'animate', size: 'spotlight' }));

  const spotPack = document.getElementById('spot-pack-btn');
  const inPack = state.packIds.includes(cur.id);
  spotPack.setAttribute('aria-pressed', String(inPack));
  spotPack.textContent = inPack ? '✓ In pack' : '+ Pack';

  // Sync quick-part highlight
  document.querySelectorAll('[data-strand-jump]').forEach((btn) => {
    const startIdx = Number(btn.dataset.strandJump);
    const activePartStart = cur.part === 1 ? 0 : cur.part === 2 ? 10 : cur.part === 3 ? 20 : 40;
    btn.setAttribute('aria-pressed', String(startIdx === activePartStart));
  });
}

function setStrandIndex(nextIdx) {
  const n = ALL_RULES.length;
  state.strandIdx = ((nextIdx % n) + n) % n;
  renderStrandWindow();
}

function initStrand() {
  document.getElementById('strand-prev').addEventListener('click', () => setStrandIndex(state.strandIdx - 1));
  document.getElementById('strand-next').addEventListener('click', () => setStrandIndex(state.strandIdx + 1));
  document.getElementById('strand-scrub').addEventListener('input', (e) => setStrandIndex(Number(e.target.value)));

  document.querySelectorAll('[data-strand-jump]').forEach((btn) => {
    btn.addEventListener('click', () => setStrandIndex(Number(btn.dataset.strandJump)));
  });

  // Wheel inside the 3D strand viewport cycles designs smoothly without trapping main page scroll
  let wheelLock = 0;
  document.getElementById('strand-viewport').addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaY) < 12) return;
      e.preventDefault();
      const now = Date.now();
      if (now - wheelLock < 180) return;
      wheelLock = now;
      setStrandIndex(state.strandIdx + (e.deltaY > 0 ? 1 : -1));
    },
    { passive: false }
  );

  // Keyboard ↑ / ↓ while on the strand hero
  document.addEventListener('keydown', (e) => {
    if (state.view !== 'home') return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (window.scrollY > window.innerHeight * 0.65) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setStrandIndex(state.strandIdx + 1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setStrandIndex(state.strandIdx - 1); }
  });

  document.getElementById('spot-copy-btn').addEventListener('click', (e) => {
    const rule = ALL_RULES[state.strandIdx];
    copyText(buildRulePrompt(rule, state.packStack), e.currentTarget, `Copied ${rule.id} prompt`);
  });

  document.getElementById('spot-pack-btn').addEventListener('click', () => {
    togglePackRule(ALL_RULES[state.strandIdx].id);
  });

  const toggleBtn = document.getElementById('spot-toggle-prompt');
  const drawer = document.getElementById('spot-prompt-drawer');
  toggleBtn.addEventListener('click', () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.textContent = open ? 'Hide prompt' : 'View prompt';
  });

  renderStrandWindow();
}

// ── R2.10 Recently Viewed ──────────────────────────────────────────────────
function recordRecentlyViewed(ruleId) {
  state.recentIds = [ruleId, ...state.recentIds.filter((id) => id !== ruleId)].slice(0, 6);
  saveJson(STORAGE_RECENT, state.recentIds);
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  const wrap = document.getElementById('recently-viewed');
  const rail = document.getElementById('recently-rail');
  if (!wrap || !rail) return;
  const items = state.recentIds.filter((id) => id !== state.activeRuleId).map((id) => RULE_MAP.get(id)).filter(Boolean);
  if (!items.length) { wrap.hidden = true; return; }
  wrap.hidden = false;
  rail.innerHTML = '';
  items.forEach((r) => {
    const part = PART_MAP.get(r.part);
    const a = document.createElement('a');
    a.href = `#rule/${r.id}`;
    a.className = 'recent-chip';
    a.innerHTML = `<span class="part-dot ${part.dotClass}"></span><span class="mono" style="color:var(--ink-muted)">${escapeHtml(r.id)}</span><span>${escapeHtml(r.title)}</span>`;
    rail.appendChild(a);
  });
}

// ── 01 / ALL 50 EDITORIAL SHOWCASE ROWS ────────────────────────────────────
function moveFilterGlide(activeTab, instant = false) {
  const track = document.getElementById('part-glide-tabs');
  const pill = document.getElementById('part-glide-pill');
  if (!track || !pill || !activeTab) return;
  const tr = track.getBoundingClientRect();
  const r = activeTab.getBoundingClientRect();
  if (!tr.width) return;
  const left = r.left - tr.left;
  const curLeft = parseFloat(pill.style.left || '0');
  const rightDir = left >= curLeft;
  pill.style.transition = instant || reducedMotion()
    ? 'none'
    : rightDir
      ? 'left 300ms 75ms var(--ease-out-expo), width 250ms var(--ease-out-expo)'
      : 'left 240ms var(--ease-out-expo), width 310ms 75ms var(--ease-out-expo)';
  pill.style.left = `${left}px`;
  pill.style.width = `${r.width}px`;
}

function getFilteredRules() {
  let pool = ALL_RULES;
  if (state.partFilter !== 'all') pool = pool.filter((r) => r.part === Number(state.partFilter));
  if (state.priorityFilter !== 'all') pool = pool.filter((r) => r.priority === state.priorityFilter);
  if (state.savedOnly) pool = pool.filter((r) => state.packIds.includes(r.id));

  let suggestion = null;
  if (state.query.trim()) {
    const res = searchRules(pool, state.query);
    pool = res.items;
    suggestion = res.suggestion;
  }

  const out = [...pool];
  if (state.sortBy === 'priority') {
    const ord = { P0: 0, P1: 1, P2: 2 };
    out.sort((a, b) => ord[a.priority] - ord[b.priority] || a.id.localeCompare(b.id));
  } else if (state.sortBy === 'title') {
    out.sort((a, b) => a.title.localeCompare(b.title));
  }
  return { items: out, suggestion };
}

function renderShowcaseList() {
  const list = document.getElementById('showcase-list');
  const status = document.getElementById('results-status');
  const hint = document.getElementById('search-hint-line');
  if (!list) return;

  const { items, suggestion } = getFilteredRules();
  status.textContent = `Showing ${items.length} of ${ALL_RULES.length} rules`;

  hint.innerHTML = '';
  if (suggestion) {
    const sp = document.createElement('span');
    sp.textContent = 'Did you mean:';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'did-you-mean-btn';
    b.textContent = suggestion;
    b.addEventListener('click', () => {
      state.query = suggestion;
      document.getElementById('rule-search').value = suggestion;
      document.getElementById('rule-search-clear').hidden = false;
      renderShowcaseList();
    });
    hint.append(sp, b);
  } else if (state.query.trim()) {
    hint.textContent = `Forgiving search active for “${state.query.trim()}” — handles typos, partials & synonyms.`;
  }

  list.innerHTML = '';
  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const isSavedEmpty = state.savedOnly && state.packIds.length === 0;
    empty.innerHTML = `
      <h3>${isSavedEmpty ? 'No rules saved in your pack yet' : `No matches for “${escapeHtml(state.query || state.priorityFilter)}”`}</h3>
      <p>${isSavedEmpty ? 'Click "+ Pack" on any design to build a combined agent prompt.' : 'Try a shorter keyword or jump straight to a popular rule group.'}</p>
      <div class="empty-chips"></div>`;
    const chips = empty.querySelector('.empty-chips');
    const sug = isSavedEmpty
      ? [{ label: 'Browse all 50', fn: resetFilters }]
      : [
          { label: 'Reset filters', fn: resetFilters },
          { label: 'Motion', fn: () => applySearch('motion') },
          { label: 'Validation', fn: () => applySearch('validation') },
          { label: '404 page', fn: () => applySearch('404') },
        ];
    sug.forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn-secondary';
      b.textContent = s.label;
      b.addEventListener('click', s.fn);
      chips.appendChild(b);
    });
    list.appendChild(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  items.forEach((rule) => {
    const globalIdx = ALL_RULES.findIndex((r) => r.id === rule.id);
    const part = PART_MAP.get(rule.part);
    const selected = state.packIds.includes(rule.id);

    const row = document.createElement('article');
    row.className = `showcase-row${selected ? ' is-selected' : ''}`;
    row.dataset.ruleId = rule.id;

    // Far-left forged.build index rail
    const idxCol = document.createElement('div');
    idxCol.className = 'showcase-index';
    idxCol.innerHTML = `
      <span style="color:var(--ink-soft);">${String(globalIdx + 1).padStart(2, '0')}</span>
      <span class="part-dot ${part.dotClass}"></span>`;

    // Middle: title, rule summary, and COPY PROMPT button right in front of the demo
    const copyCol = document.createElement('div');
    copyCol.className = 'showcase-copy-col';
    copyCol.innerHTML = `
      <div class="showcase-eyebrow eyebrow">
        <span>${escapeHtml(rule.id)}</span><span>/</span>
        <span>${escapeHtml(part.shortTitle)}</span><span>/</span>
        <span>${escapeHtml(rule.category)}</span>
        <span class="priority-tag priority-tag--${rule.priority.toLowerCase()}">${escapeHtml(rule.priority)}</span>
      </div>
      <h3 class="showcase-title"><a href="#rule/${rule.id}">${escapeHtml(rule.title)}</a></h3>
      ${rule.reelQuote ? `<p class="spotlight-quote" style="font-size:14px;">“${escapeHtml(rule.reelQuote)}”</p>` : ''}
      <p class="showcase-desc">${escapeHtml(rule.summary)}</p>`;

    const actions = document.createElement('div');
    actions.className = 'showcase-actions';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'row-copy-btn';
    copyBtn.textContent = 'Copy Prompt';
    copyBtn.setAttribute('aria-label', `Copy AI prompt for ${rule.id} ${rule.title}`);
    copyBtn.addEventListener('click', () => copyText(buildRulePrompt(rule, state.packStack), copyBtn, `Copied ${rule.id} prompt`));

    const packBtn = document.createElement('button');
    packBtn.type = 'button';
    packBtn.className = 'pack-toggle-pill';
    packBtn.dataset.togglePack = rule.id;
    packBtn.setAttribute('aria-pressed', String(selected));
    packBtn.textContent = selected ? '✓ In pack' : '+ Pack';
    packBtn.addEventListener('click', () => togglePackRule(rule.id));

    const inspect = document.createElement('a');
    inspect.href = `#rule/${rule.id}`;
    inspect.className = 'inspect-link';
    inspect.textContent = 'Spec ↗';

    actions.append(copyBtn, packBtn, inspect);
    copyCol.appendChild(actions);

    // Right: Dual-mode Animated + Interactable demo stage
    const stage = createDemoStage(rule, { initialMode: state.globalDemoMode, size: 'gallery' });

    row.append(idxCol, copyCol, stage);
    frag.appendChild(row);
  });

  list.appendChild(frag);
}

function resetFilters() {
  state.partFilter = 'all';
  state.priorityFilter = 'all';
  state.savedOnly = false;
  state.query = '';
  state.sortBy = 'default';
  document.getElementById('rule-search').value = '';
  document.getElementById('rule-search-clear').hidden = true;
  document.getElementById('sort-select').value = 'default';
  syncFilterButtons();
  renderShowcaseList();
}

function applySearch(q) {
  state.query = q;
  state.partFilter = 'all';
  state.priorityFilter = 'all';
  state.savedOnly = false;
  document.getElementById('rule-search').value = q;
  document.getElementById('rule-search-clear').hidden = !q;
  syncFilterButtons();
  renderShowcaseList();
}

function syncFilterButtons() {
  const tabs = [...document.querySelectorAll('#part-glide-tabs .glide-tab')];
  let active = tabs[0];
  tabs.forEach((tab) => {
    const match = tab.dataset.part === state.partFilter;
    tab.setAttribute('aria-selected', String(match));
    if (match) active = tab;
  });
  moveFilterGlide(active, false);
  document.querySelectorAll('[data-priority]').forEach((chip) => {
    chip.setAttribute('aria-pressed', String(chip.dataset.priority === state.priorityFilter));
  });
  document.getElementById('saved-only-chip').setAttribute('aria-pressed', String(state.savedOnly));
}

function initGalleryControls() {
  const inp = document.getElementById('rule-search');
  const clr = document.getElementById('rule-search-clear');
  let timer = null;

  inp.addEventListener('input', () => {
    clr.hidden = !inp.value;
    clearTimeout(timer);
    timer = setTimeout(() => { state.query = inp.value; renderShowcaseList(); }, 150);
  });
  clr.addEventListener('click', () => {
    inp.value = '';
    clr.hidden = true;
    state.query = '';
    inp.focus();
    renderShowcaseList();
  });

  const tabs = [...document.querySelectorAll('#part-glide-tabs .glide-tab')];
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => { state.partFilter = tab.dataset.part; syncFilterButtons(); renderShowcaseList(); });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        next.focus();
        next.click();
      }
    });
  });

  new ResizeObserver(() => {
    const active = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
    moveFilterGlide(active, true);
  }).observe(document.getElementById('part-glide-tabs'));

  document.querySelectorAll('[data-priority]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.priorityFilter = state.priorityFilter === chip.dataset.priority ? 'all' : chip.dataset.priority;
      syncFilterButtons();
      renderShowcaseList();
    });
  });

  document.getElementById('saved-only-chip').addEventListener('click', () => {
    state.savedOnly = !state.savedOnly;
    syncFilterButtons();
    renderShowcaseList();
  });

  document.getElementById('sort-select').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderShowcaseList();
  });

  document.getElementById('clear-recent-btn').addEventListener('click', () => {
    state.recentIds = [];
    saveJson(STORAGE_RECENT, state.recentIds);
    renderRecentlyViewed();
    showToast('Cleared recently viewed history');
  });

  // Master toggle: switch ALL 50 visible demos between Animate / Try live
  const modeBtn = document.getElementById('toggle-all-mode-btn');
  modeBtn.addEventListener('click', () => {
    state.globalDemoMode = state.globalDemoMode === 'animate' ? 'live' : 'animate';
    modeBtn.textContent = state.globalDemoMode === 'animate' ? 'Switch all to Try live' : 'Switch all to Animate';
    document.querySelectorAll('#showcase-list .demo-stage-shell').forEach((shell) => {
      shell.setMode?.(state.globalDemoMode);
    });
    showToast(state.globalDemoMode === 'live' ? 'All demos switched to live interactive mode' : 'All demos switched to auto-playing animation');
  });

  requestAnimationFrame(() => moveFilterGlide(tabs[0], true));
}

// ── RULE DETAIL VIEW (#rule/<ID>) ──────────────────────────────────────────
function renderDetailView(rule) {
  const container = document.getElementById('detail-view');
  const part = PART_MAP.get(rule.part);
  const idx = ALL_RULES.findIndex((r) => r.id === rule.id);
  const nextRule = ALL_RULES[(idx + 1) % ALL_RULES.length];
  const nextPart = PART_MAP.get(nextRule.part);
  const inPack = state.packIds.includes(rule.id);

  container.innerHTML = `
    <div class="wrap">
      <a href="#gallery" class="back-crumb" id="detail-back-link">‹ BACK TO SHOWCASE</a>

      <section class="detail-hero" aria-label="Rule overview">
        <div class="detail-hero-card">
          <div>
            <div class="detail-hero-top">
              <span class="eyebrow" style="display:inline-flex;align-items:center;gap:8px;">
                <span class="part-dot ${part.dotClass}"></span>
                ${String(idx + 1).padStart(2, '0')} / ${ALL_RULES.length}
              </span>
              <span class="eyebrow">${escapeHtml(part.date)}</span>
            </div>
            <span class="eyebrow" style="color:${part.color};">${escapeHtml(part.shortTitle)} · ${escapeHtml(rule.category)}</span>
            <h1 class="detail-h1 chroma-text">${escapeHtml(rule.title)}</h1>
            ${rule.reelQuote ? `<blockquote class="detail-quote">“${escapeHtml(rule.reelQuote)}”</blockquote>` : ''}
            <p class="detail-rule-lead">${escapeHtml(rule.rule)}</p>
          </div>
          <div>
            <dl class="detail-meta-grid">
              <div class="detail-meta-item"><dt>Rule ID</dt><dd>${escapeHtml(rule.id)}</dd></div>
              <div class="detail-meta-item"><dt>Priority</dt><dd>${escapeHtml(rule.priority)}</dd></div>
              <div class="detail-meta-item"><dt>Creator</dt><dd>${escapeHtml(part.creator)}</dd></div>
            </dl>
            <div class="detail-hero-actions">
              <button type="button" class="btn-primary" id="detail-copy-primary">Copy AI Prompt</button>
              <button type="button" class="btn-secondary" id="detail-pack-toggle" aria-pressed="${inPack}">
                ${inPack ? '✓ Saved in pack' : '+ Add to pack'}
              </button>
            </div>
          </div>
        </div>

        <div id="detail-playground-mount" style="display:flex;"></div>
      </section>

      <section class="editorial-section" style="padding-block:48px;">
        <div class="section-meta"><span class="section-meta-idx">02</span><span class="section-meta-label">Copyable Prompt Spec</span></div>
        <div class="prompt-box">
          <div class="prompt-box-head">
            <div style="display:flex;flex-wrap:wrap;gap:6px;" role="tablist" aria-label="Prompt output format">
              <button type="button" role="tab" class="filter-chip" data-ptab="agent" aria-selected="true" aria-pressed="true">Agent Prompt</button>
              ${rule.snippet ? `<button type="button" role="tab" class="filter-chip" data-ptab="snippet" aria-selected="false" aria-pressed="false">Reference Snippet</button>` : ''}
              <button type="button" role="tab" class="filter-chip" data-ptab="verify" aria-selected="false" aria-pressed="false">Verify Checks</button>
            </div>
            <button type="button" class="copy-pill" id="detail-copy-box">COPY</button>
          </div>
          <pre class="prompt-pre" id="detail-prompt-pre"></pre>
        </div>
      </section>

      <section class="editorial-section" style="padding-block:48px;">
        <div class="section-meta"><span class="section-meta-idx">03</span><span class="section-meta-label">${rule.part === 4 ? 'Build It & Done When' : rule.part === 3 ? 'What To Do & Verify' : 'Implement & Done When'}</span></div>
        <div class="detail-two-col">
          <div class="spec-panel"><h3>${rule.part === 4 ? 'Build It' : rule.part === 3 ? 'What To Do' : 'Implement'}</h3><ul class="spec-list">${rule.implement.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul></div>
          <div class="spec-panel"><h3>${rule.part === 3 ? 'Verify' : 'Done When'}</h3><ul class="spec-list">${rule.verify.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}</ul></div>
        </div>
      </section>

      <section class="editorial-section" style="padding-block:48px 0;">
        <div class="section-meta"><span class="section-meta-idx">04</span><span class="section-meta-label">Next Rule</span></div>
        <a href="#rule/${nextRule.id}" class="next-rule-link">
          <span class="next-rule-title"><span class="part-dot ${nextPart.dotClass}" style="width:12px;height:12px;"></span><span>${escapeHtml(nextRule.title)} ↗</span></span>
          <span class="eyebrow">${escapeHtml(nextRule.id)}  /  ${escapeHtml(nextPart.shortTitle)}  /  ${escapeHtml(nextRule.category)}</span>
        </a>
      </section>
    </div>`;

  // Mount dual-mode enlarged stage (defaults to interactive live mode on detail page!)
  document.getElementById('detail-playground-mount').appendChild(
    createDemoStage(rule, { initialMode: 'live', size: 'detail' })
  );

  const pre = document.getElementById('detail-prompt-pre');
  const getTabText = (tab) => (tab === 'snippet' && rule.snippet ? rule.snippet : tab === 'verify' ? buildRuleVerifyText(rule) : buildRulePrompt(rule, state.packStack));
  let activeTab = 'agent';
  pre.textContent = getTabText(activeTab);

  container.querySelectorAll('[data-ptab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.ptab;
      container.querySelectorAll('[data-ptab]').forEach((x) => {
        x.setAttribute('aria-selected', String(x === btn));
        x.setAttribute('aria-pressed', String(x === btn));
      });
      pre.textContent = getTabText(activeTab);
    });
  });

  document.getElementById('detail-copy-primary').addEventListener('click', (e) => copyText(buildRulePrompt(rule, state.packStack), e.currentTarget, `Copied ${rule.id} AI prompt`));
  document.getElementById('detail-copy-box').addEventListener('click', (e) => copyText(getTabText(activeTab), e.currentTarget, `Copied ${rule.id} (${activeTab})`));
  document.getElementById('detail-pack-toggle').addEventListener('click', (e) => {
    togglePackRule(rule.id);
    const active = state.packIds.includes(rule.id);
    e.currentTarget.setAttribute('aria-pressed', String(active));
    e.currentTarget.textContent = active ? '✓ Saved in pack' : '+ Add to pack';
  });
  document.getElementById('detail-back-link').addEventListener('click', (e) => {
    e.preventDefault();
    if (internalNavCount > 0) history.back();
    else window.location.hash = 'gallery';
  });
}

// ── Protocol, Checklist, Sources & Contact ─────────────────────────────────
function renderStaticSections() {
  document.getElementById('activation-prompt-pre').textContent = ACTIVATION_PROMPT;
  document.getElementById('copy-activation-btn').addEventListener('click', (e) => copyText(ACTIVATION_PROMPT, e.currentTarget, 'Copied activation prompt'));
  document.getElementById('workflow-steps').innerHTML = WORKFLOW_STEPS.map((s) => `<div class="protocol-step"><span class="eyebrow">${escapeHtml(s.step)}</span><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.body)}</p></div>`).join('');
  document.getElementById('priorities-grid').innerHTML = PRIORITIES.map((p) => `<div class="spec-panel" style="border-top:2px solid ${p.color};"><h3 style="display:flex;justify-content:space-between;gap:8px;color:var(--ink);"><span>${escapeHtml(p.id)} · ${escapeHtml(p.label)}</span><span class="mono" style="color:${p.color};font-size:10px;">${escapeHtml(p.rules)}</span></h3><p style="margin:0;font-size:14px;line-height:1.55;color:var(--ink-body);">${escapeHtml(p.body)}</p></div>`).join('');
  document.getElementById('guardrails-list').innerHTML = GUARDRAILS.map((g) => `<li>${escapeHtml(g)}</li>`).join('');
  document.getElementById('a11y-list').innerHTML = A11Y_BASELINE.map((g) => `<li>${escapeHtml(g)}</li>`).join('');
  document.getElementById('motion-list').innerHTML = MOTION_BASELINE.map((g) => `<li>${escapeHtml(g)}</li>`).join('');

  const fg = document.getElementById('followup-grid');
  fg.innerHTML = '';
  FOLLOW_UP_PROMPTS.forEach((fp) => {
    const card = document.createElement('article');
    card.className = 'followup-card';
    card.innerHTML = `<div class="followup-head"><h3 class="followup-title">${escapeHtml(fp.title)}</h3><button type="button" class="copy-pill">COPY</button></div><p class="followup-prompt">${escapeHtml(fp.prompt)}</p>`;
    card.querySelector('button').addEventListener('click', (e) => copyText(fp.prompt, e.currentTarget, `Copied “${fp.title}” prompt`));
    fg.appendChild(card);
  });

  document.getElementById('stack-grid').innerHTML = STACK_REFERENCE.map((st) => `<div class="stack-card"><h3>${escapeHtml(st.title)}</h3><p>${escapeHtml(st.body)}</p></div>`).join('');
  document.getElementById('sources-list').innerHTML = SOURCES.map((src) => `<div class="source-row"><span class="eyebrow">${escapeHtml(src.part)}</span><div><h3>${escapeHtml(src.creator)}</h3><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.url)} ↗</a><p>${escapeHtml(src.note)}</p></div><span class="eyebrow" style="text-align:right;white-space:nowrap;">${escapeHtml(src.date)}<br>${escapeHtml(src.type)}</span></div>`).join('');

  document.getElementById('copy-email-btn').addEventListener('click', (e) => copyText(PACK_META.email, e.currentTarget, `Copied ${PACK_META.email}`));
  document.getElementById('copyright-year').textContent = String(new Date().getFullYear());
}

function renderChecklist() {
  const mount = document.getElementById('checklist-mount');
  if (!mount) return;
  let applied = 0;
  let na = 0;
  mount.innerHTML = '';
  PARTS.forEach((part) => {
    const partRules = ALL_RULES.filter((r) => r.part === part.id);
    const block = document.createElement('div');
    block.className = 'checklist-part-block';
    block.innerHTML = `<div class="checklist-part-head"><h3><span class="part-dot ${part.dotClass}"></span>Part ${part.id} · ${escapeHtml(part.title)}</h3><span class="eyebrow">${partRules.length} rules</span></div>`;
    const rows = document.createElement('div');
    rows.className = 'checklist-rows';
    partRules.forEach((rule) => {
      const st = state.checklist[rule.id] || 'pending';
      if (st === 'applied') applied++;
      if (st === 'na') na++;
      const row = document.createElement('div');
      row.className = `check-row${st === 'applied' ? ' is-applied' : st === 'na' ? ' is-na' : ''}`;
      row.innerHTML = `<div class="check-row-label"><span class="mono">${escapeHtml(rule.id)}</span><a href="#rule/${rule.id}" class="check-row-title" style="text-decoration:none;">${escapeHtml(rule.title)}</a></div><button type="button" class="check-cycle-btn" aria-label="${rule.id} status: ${st}">${st === 'applied' ? 'Applied ✓' : st === 'na' ? 'N/A' : 'Pending'}</button>`;
      row.querySelector('button').addEventListener('click', () => {
        const next = st === 'pending' ? 'applied' : st === 'applied' ? 'na' : 'pending';
        state.checklist[rule.id] = next;
        if (next === 'na' && !state.checklistNotes[rule.id]) state.checklistNotes[rule.id] = 'Not applicable to this project';
        saveJson(STORAGE_CHECKLIST, state.checklist);
        saveJson(STORAGE_NOTES, state.checklistNotes);
        renderChecklist();
      });
      rows.appendChild(row);
    });
    block.appendChild(rows);
    mount.appendChild(block);
  });
  document.getElementById('checklist-progress').value = applied + na;
  document.getElementById('checklist-count-label').textContent = `${applied} applied · ${na} N/A · ${ALL_RULES.length - applied - na} pending`;
}

function initChecklistActions() {
  document.getElementById('copy-report-btn').addEventListener('click', (e) => copyText(buildCompletionReport(ALL_RULES, state.checklist, state.checklistNotes), e.currentTarget, 'Copied 50-rule Markdown report'));
  document.getElementById('reset-checklist-btn').addEventListener('click', () => {
    const prev = { ...state.checklist };
    state.checklist = {};
    saveJson(STORAGE_CHECKLIST, state.checklist);
    renderChecklist();
    showToast('Checklist reset to pending', { undoLabel: 'Undo', onUndo: () => { state.checklist = prev; saveJson(STORAGE_CHECKLIST, state.checklist); renderChecklist(); } });
  });
}

// ── Router & Scroll Restoration (R1.04) ────────────────────────────────────
function navigateToRule(ruleId) {
  internalNavCount++;
  sessionStorage.setItem(STORAGE_SCROLL, String(window.scrollY));
  window.location.hash = `rule/${ruleId}`;
}

function handleRoute() {
  const hash = (window.location.hash || '').replace(/^#/, '');
  const homeView = document.getElementById('home-view');
  const detailView = document.getElementById('detail-view');
  const notFoundView = document.getElementById('notfound-view');

  if (hash.startsWith('rule/')) {
    const rid = hash.slice(5).toUpperCase();
    const rule = RULE_MAP.get(rid);
    if (rule) {
      if (state.view === 'home') sessionStorage.setItem(STORAGE_SCROLL, String(window.scrollY));
      state.view = 'detail';
      state.activeRuleId = rule.id;
      homeView.hidden = true;
      notFoundView.hidden = true;
      detailView.hidden = false;
      renderDetailView(rule);
      recordRecentlyViewed(rule.id);
      document.title = `${rule.title} — UI Craft Prompt Pack`;
      window.scrollTo({ top: 0, behavior: 'auto' });
      window.__syncActiveNav?.('gallery');
      return;
    }
    state.view = 'notfound';
    homeView.hidden = true;
    detailView.hidden = true;
    notFoundView.hidden = false;
    document.title = 'Rule not found — UI Craft Prompt Pack';
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }

  const wasDetail = state.view === 'detail';
  state.view = 'home';
  state.activeRuleId = null;
  detailView.hidden = true;
  notFoundView.hidden = true;
  homeView.hidden = false;
  document.title = 'UI Craft Prompt Pack — 50 Animated & Interactable UI Demos + Prompts';
  renderRecentlyViewed();

  if (hash && ['strand', 'gallery', 'protocol', 'checklist', 'sources', 'contact'].includes(hash)) {
    const target = document.getElementById(hash);
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto' }));
      window.__syncActiveNav?.(hash === 'strand' ? 'strand' : hash === 'gallery' ? 'gallery' : 'protocol');
      return;
    }
  }
  if (wasDetail) {
    const saved = Number(sessionStorage.getItem(STORAGE_SCROLL) || 0);
    requestAnimationFrame(() => window.scrollTo({ top: saved, behavior: 'auto' }));
  }
  window.__syncActiveNav?.('strand');
}

function boot() {
  initAmbientCanvas();
  runPreloader();
  initNav();
  initPackDialog();
  initStrand();
  initGalleryControls();
  renderShowcaseList();
  renderStaticSections();
  renderChecklist();
  initChecklistActions();
  syncPackUI();
  renderRecentlyViewed();

  document.getElementById('brand-home-link').addEventListener('click', (e) => {
    if (!window.location.hash || window.location.hash === '#top') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
  });

  document.getElementById('notfound-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('notfound-search-input').value.trim();
    window.location.hash = 'gallery';
    applySearch(q);
  });

  window.addEventListener('hashchange', handleRoute);
  const qParam = new URLSearchParams(window.location.search).get('q');
  if (qParam) {
    applySearch(qParam);
    if (!window.location.hash) window.location.hash = 'gallery';
  }
  handleRoute();
}

document.addEventListener('DOMContentLoaded', boot);
