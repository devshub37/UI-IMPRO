import {
  ALL_RULES,
  PARTS,
  ACTIVATION_PROMPT,
  FOLLOW_UP_PROMPTS,
  SOURCES,
} from './data/index.js';
import { searchRules } from './search.js';
import { buildRulePrompt } from './prompt-builder.js';
import { createDemoStage } from './demo-stage.js';

const state = {
  partFilter: 'all', // 'all' | '1' | '2' | '3' | '4'
  query: '',
  demoMode: 'animate', // 'animate' | 'live'
};

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function showToast(msg, isError = false) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  while (region.children.length >= 2) region.firstElementChild.remove();
  const el = document.createElement('div');
  el.className = `toast${isError ? ' is-error' : ''}`;
  el.setAttribute('role', isError ? 'alert' : 'status');
  el.textContent = msg;
  region.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

async function copyText(text, btn, okMsg) {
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
    if (btn) {
      const orig = btn.dataset.orig || btn.textContent;
      btn.dataset.orig = orig;
      btn.textContent = 'Copied ✓';
      btn.classList.add('is-copied');
      clearTimeout(Number(btn.dataset.tid || 0));
      btn.dataset.tid = String(setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('is-copied');
      }, 1500));
    }
    showToast(okMsg);
  } catch {
    showToast('Copy failed — select text and copy manually.', true);
  }
}

function renderAllParts() {
  const mount = document.getElementById('all-parts-mount');
  const emptyBox = document.getElementById('empty-box');
  const emptyTitle = document.getElementById('empty-title');
  const countEl = document.getElementById('results-count');

  let matching = ALL_RULES;
  if (state.partFilter !== 'all') {
    matching = matching.filter((r) => r.part === Number(state.partFilter));
  }
  if (state.query.trim()) {
    matching = searchRules(matching, state.query).items;
  }

  countEl.textContent = `Showing ${matching.length} of ${ALL_RULES.length} designs`;
  mount.innerHTML = '';

  if (!matching.length) {
    emptyBox.hidden = false;
    emptyTitle.textContent = `No matches for “${state.query.trim()}”`;
    return;
  }
  emptyBox.hidden = true;

  const chipClasses = { 1: 'ds-chip--sky', 2: 'ds-chip--butter', 3: 'ds-chip--mauve', 4: 'ds-chip--sage' };

  PARTS.forEach((part) => {
    const partRules = matching.filter((r) => r.part === part.id);
    if (!partRules.length) return;

    const section = document.createElement('section');
    section.className = 'part-section';
    section.id = `part-${part.id}`;
    section.innerHTML = `
      <div class="part-head">
        <div>
          <span class="ds-chip ${chipClasses[part.id]}">Part ${part.id} · ${escapeHtml(part.range)}</span>
          <h2 class="part-title">${escapeHtml(part.title)}</h2>
          <p class="part-sub">${escapeHtml(part.description)}</p>
        </div>
        <span class="mono" style="font-size:12px;font-weight:700;color:var(--ink-3);">${partRules.length} ${partRules.length === 1 ? 'design' : 'designs'}</span>
      </div>`;

    const grid = document.createElement('div');
    grid.className = 'rules-grid';

    partRules.forEach((rule) => {
      const promptText = buildRulePrompt(rule);
      const card = document.createElement('article');
      card.className = 'ds-card';
      card.id = rule.id;

      // Pastel header strip
      const strip = document.createElement('div');
      strip.className = `ds-card-strip strip-${part.id}`;
      strip.innerHTML = `
        <span class="strip-left">
          <span class="strip-id">${escapeHtml(rule.id)}</span>
          <span>${escapeHtml(rule.category)}</span>
        </span>
        <span class="priority-pill">${escapeHtml(rule.priority)}</span>`;

      const body = document.createElement('div');
      body.className = 'ds-card-body';

      const title = document.createElement('h3');
      title.className = 'ds-card-title';
      title.textContent = rule.title;

      const desc = document.createElement('p');
      desc.className = 'ds-card-desc';
      desc.textContent = rule.summary;

      body.append(title);
      if (rule.reelQuote) {
        const q = document.createElement('p');
        q.className = 'ds-card-quote';
        q.textContent = `“${rule.reelQuote}”`;
        body.append(q);
      }
      body.append(desc);

      // Dual-mode live demo stage (auto-animates + one-click Try live!)
      const stage = createDemoStage(rule, { initialMode: state.demoMode, size: 'card' });
      body.append(stage);

      // Clear Copy Prompt button right in front of every demo
      const actions = document.createElement('div');
      actions.className = 'ds-card-actions';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-dark';
      copyBtn.textContent = `Copy prompt (${rule.id})`;
      copyBtn.addEventListener('click', () => copyText(promptText, copyBtn, `Copied ${rule.id} prompt`));

      actions.append(copyBtn);
      if (rule.snippet) {
        const codeBtn = document.createElement('button');
        codeBtn.type = 'button';
        codeBtn.className = 'btn btn-light';
        codeBtn.textContent = 'Copy code';
        codeBtn.addEventListener('click', () => copyText(rule.snippet, codeBtn, `Copied ${rule.id} snippet`));
        actions.append(codeBtn);
      }
      body.append(actions);

      // Clean inline disclosure for full prompt & checklist steps (no extra pages!)
      const details = document.createElement('details');
      details.className = 'prompt-details';
      details.innerHTML = `
        <summary>View prompt &amp; steps</summary>
        <div class="prompt-details-body">
          <pre class="inline-pre">${escapeHtml(promptText)}</pre>
          <div>
            <div class="mono" style="font-size:11px;font-weight:700;color:var(--ink-1);margin-bottom:4px;">DONE WHEN</div>
            <ul class="inline-list">${rule.verify.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}</ul>
          </div>
        </div>`;
      body.append(details);

      card.append(strip, body);
      grid.append(card);
    });

    section.append(grid);
    mount.append(section);
  });
}

function renderPromptsAndSources() {
  document.getElementById('hero-activation-pre').textContent = ACTIVATION_PROMPT;
  document.getElementById('header-copy-btn').addEventListener('click', (e) => copyText(ACTIVATION_PROMPT, e.currentTarget, 'Copied activation prompt'));
  document.getElementById('hero-copy-btn').addEventListener('click', (e) => copyText(ACTIVATION_PROMPT, e.currentTarget, 'Copied activation prompt'));
  document.getElementById('window-copy-btn').addEventListener('click', (e) => copyText(ACTIVATION_PROMPT, e.currentTarget, 'Copied activation prompt'));

  const pg = document.getElementById('prompts-grid');
  pg.innerHTML = '';
  FOLLOW_UP_PROMPTS.forEach((fp) => {
    const card = document.createElement('article');
    card.className = 'prompt-card';
    card.innerHTML = `
      <div class="prompt-card-head">
        <h3>${escapeHtml(fp.title)}</h3>
        <button type="button" class="btn btn-dark" style="min-height:36px;padding:0 14px;font-size:13px;">Copy</button>
      </div>
      <p>${escapeHtml(fp.prompt)}</p>`;
    card.querySelector('button').addEventListener('click', (e) => copyText(fp.prompt, e.currentTarget, `Copied “${fp.title}”`));
    pg.append(card);
  });

  document.getElementById('sources-list').innerHTML = SOURCES.map((s) => `
    <div class="source-card">
      <strong>${escapeHtml(s.part)} · ${escapeHtml(s.creator)}</strong><br>
      <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.url)} ↗</a>
      <div style="font-size:12px;color:var(--ink-3);margin-top:4px;">${escapeHtml(s.date)} · ${escapeHtml(s.type)}</div>
    </div>`).join('');

  document.getElementById('copyright-year').textContent = String(new Date().getFullYear());
}

function initControls() {
  const searchInput = document.getElementById('rule-search');
  const clearBtn = document.getElementById('search-clear-btn');
  let debounce = null;

  searchInput.addEventListener('input', () => {
    clearBtn.hidden = !searchInput.value;
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      state.query = searchInput.value;
      renderAllParts();
    }, 140);
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.hidden = true;
    state.query = '';
    searchInput.focus();
    renderAllParts();
  });

  const partBtns = [...document.querySelectorAll('.seg-btn[data-part]')];
  partBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.partFilter = btn.dataset.part;
      partBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderAllParts();
    });
  });

  document.getElementById('empty-reset-btn').addEventListener('click', () => {
    state.partFilter = 'all';
    state.query = '';
    searchInput.value = '';
    clearBtn.hidden = true;
    partBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.part === 'all')));
    renderAllParts();
  });

  const toggleAllBtn = document.getElementById('toggle-all-mode-btn');
  toggleAllBtn.addEventListener('click', () => {
    state.demoMode = state.demoMode === 'animate' ? 'live' : 'animate';
    toggleAllBtn.textContent = state.demoMode === 'animate' ? 'Try live all' : 'Animate all';
    document.querySelectorAll('.demo-stage-shell').forEach((sh) => sh.setMode?.(state.demoMode));
    showToast(state.demoMode === 'live' ? 'All 50 demos switched to interactive mode' : 'All 50 demos switched to animated mode');
  });

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const closeMenu = () => {
    mobileNav.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  };
  menuBtn.addEventListener('click', () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileNav.hidden) {
      closeMenu();
      menuBtn.focus();
    }
  });

  // Active nav pill tracking on scroll
  const navLinks = [...document.querySelectorAll('.nav-pill')];
  const ids = ['prompts', 'part-4', 'part-3', 'part-2', 'part-1', 'catalog'];
  window.addEventListener('scroll', () => {
    let active = 'catalog';
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 160) {
        active = id;
        break;
      }
    }
    navLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.nav === active));
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  renderPromptsAndSources();
  initControls();
  renderAllParts();
});
