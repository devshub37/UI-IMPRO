import {
  ANIMATIONS,
  NEW_BADGE_WINDOW_MS,
  SECTIONS,
  buildAnimationPrompt,
  buildSectionPrompt,
  buildSelectedPrompts,
  isAnimationNew,
} from './animations-data.js';
import { buildSpecimenControl } from './specimen.js';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePtr = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const CART_KEY = 'ui-impro-cart-v1';

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    const valid = new Set(ANIMATIONS.map((a) => a.id));
    return new Set(Array.isArray(raw) ? raw.filter((id) => valid.has(id)) : []);
  } catch {
    return new Set();
  }
}

function saveCart(set) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify([...set]));
  } catch { /* ignore storage errors */ }
}

const state = {
  section: 'all', // 'all' | section.key
  query: '',
  autoWave: !reduced(),
  cart: loadCart(),
};

let waveTimer = null;
let liveCells = [];
let revealObserver = null;
let renderTimer = null;

let newBadgeTimer = null;

function pruneExpiredNewBadges() {
  const now = Date.now();
  document.querySelectorAll('.cell-new[data-added-at]').forEach((badge) => {
    if (!isAnimationNew({ addedAt: badge.dataset.addedAt }, now)) {
      badge.remove();
    }
  });
}

function scheduleNewBadgeExpiry() {
  clearTimeout(newBadgeTimer);
  newBadgeTimer = null;
  const now = Date.now();
  let nextExpiry = Infinity;
  for (const anim of ANIMATIONS) {
    if (!isAnimationNew(anim, now)) continue;
    const expiry = Date.parse(anim.addedAt) + NEW_BADGE_WINDOW_MS;
    if (expiry < nextExpiry) nextExpiry = expiry;
  }
  if (!Number.isFinite(nextExpiry)) return;
  const delay = Math.min(2147483647, Math.max(0, nextExpiry - now + 50));
  newBadgeTimer = setTimeout(() => {
    pruneExpiredNewBadges();
    scheduleNewBadgeExpiry();
  }, delay);
}

function scheduleRenderSections() {
  clearTimeout(renderTimer);
  if (reduced()) {
    renderSections();
    return;
  }
  // Let the sliding tab pill start gliding smoothly at 60fps before rebuilding card DOM
  renderTimer = setTimeout(() => {
    requestAnimationFrame(renderSections);
  }, 90);
}

const ICON_PLUS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.25v9.5M3.25 8h9.5"/></svg>';
const ICON_CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.25 8.5l3 3 6.5-6.5"/></svg>';
const ICON_CLOSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5"/></svg>';

function syncAddButton(btn, anim) {
  const inCart = state.cart.has(anim.id);
  btn.setAttribute('aria-pressed', String(inCart));
  btn.setAttribute('aria-label', inCart ? `Remove ${anim.name} from cart` : `Add ${anim.name} to cart`);
  btn.title = inCart ? 'Remove from cart' : 'Add to cart';
  btn.innerHTML = inCart ? ICON_CHECK : ICON_PLUS;
}

function cartItems() {
  return ANIMATIONS.filter((a) => state.cart.has(a.id));
}

function syncCartUI(bump = false) {
  const count = state.cart.size;
  const countEl = document.getElementById('cart-count');
  const cartBtn = document.getElementById('cart-btn');
  const subEl = document.getElementById('cart-sub');
  const bodyEl = document.getElementById('cart-body');
  const copyBtn = document.getElementById('cart-copy-btn');
  const clearBtn = document.getElementById('cart-clear-btn');

  if (countEl) countEl.textContent = String(count);
  if (bump && cartBtn && !reduced()) pulseEl(cartBtn, 'is-bump', 380);
  if (subEl) subEl.textContent = `${count} selected`;
  if (copyBtn) copyBtn.disabled = count === 0;
  if (clearBtn) clearBtn.disabled = count === 0;

  if (bodyEl) {
    bodyEl.innerHTML = '';
    const items = cartItems();
    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'cart-empty';
      empty.textContent = 'Your cart is empty. Click + on any animation to select multiple at once.';
      bodyEl.append(empty);
    } else {
      items.forEach((anim) => {
        const row = document.createElement('div');
        row.className = 'cart-item';
        const num = document.createElement('span');
        num.className = 'cart-item-num';
        num.textContent = anim.num;
        const name = document.createElement('span');
        name.className = 'cart-item-name';
        name.textContent = anim.name;
        const tag = document.createElement('span');
        tag.className = 'cell-tag';
        tag.dataset.tag = anim.tag;
        tag.textContent = anim.tag;
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'cart-item-rm';
        rm.innerHTML = ICON_CLOSE;
        rm.setAttribute('aria-label', `Remove ${anim.name} from cart`);
        rm.addEventListener('click', () => toggleCartItem(anim));
        row.append(num, name, tag, rm);
        bodyEl.append(row);
      });
    }
  }

  document.querySelectorAll('.cell-add[data-id]').forEach((btn) => {
    const anim = ANIMATIONS.find((a) => a.id === btn.dataset.id);
    if (anim) syncAddButton(btn, anim);
  });
}

function toggleCartItem(anim, btnEl = null) {
  const adding = !state.cart.has(anim.id);
  if (adding) state.cart.add(anim.id);
  else state.cart.delete(anim.id);
  saveCart(state.cart);
  syncCartUI(adding);
  if (btnEl && !reduced()) pulseEl(btnEl, 'is-pop', 320);
  showToast(adding ? `Added “${anim.name}” to cart` : `Removed “${anim.name}” from cart`);
}

function wireCartDrawer() {
  const openBtn = document.getElementById('cart-btn');
  const closeBtn = document.getElementById('cart-close');
  const scrim = document.getElementById('cart-scrim');
  const drawer = document.getElementById('cart-drawer');
  const copyBtn = document.getElementById('cart-copy-btn');
  const clearBtn = document.getElementById('cart-clear-btn');

  const setOpen = (open) => {
    if (open) {
      scrim.hidden = false;
      drawer.hidden = false;
      requestAnimationFrame(() => {
        scrim.classList.add('is-open');
        drawer.classList.add('is-open');
      });
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-cart-open');
      closeBtn.focus();
    } else {
      scrim.classList.remove('is-open');
      drawer.classList.remove('is-open');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-cart-open');
      setTimeout(() => {
        if (!drawer.classList.contains('is-open')) {
          scrim.hidden = true;
          drawer.hidden = true;
        }
      }, reduced() ? 0 : 320);
    }
  };

  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn.addEventListener('click', () => { setOpen(false); openBtn.focus(); });
  scrim.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      openBtn.focus();
    }
  });

  copyBtn.addEventListener('click', () => {
    const items = cartItems();
    if (!items.length) return;
    copyText(
      buildSelectedPrompts(items),
      copyBtn,
      `Copied ${items.length} selected ${items.length === 1 ? 'prompt' : 'prompts'}`
    );
  });

  clearBtn.addEventListener('click', () => {
    if (!state.cart.size) return;
    state.cart.clear();
    saveCart(state.cart);
    syncCartUI(false);
    showToast('Cleared cart');
  });

  syncCartUI(false);
}

function pulseEl(el, cls, ms = 540) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  clearTimeout(Number(el.dataset.pt || 0));
  el.dataset.pt = String(setTimeout(() => el.classList.remove(cls), ms));
}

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

function sectionItems(sec) {
  return ANIMATIONS.filter((a) => a.tag === sec.tag);
}

// Priority order for filling the single-row section tab; leftovers compress into "More"
const PRIMARY_SECTION_KEYS = ['buttons', 'ui', 'text', 'scroll', 'transitions', 'loaders', 'forms'];

let syncFilterUI = () => {};

function renderFilterBar() {
  const bar = document.getElementById('seg-bar');
  bar.innerHTML = '';

  const orderedSections = [
    ...PRIMARY_SECTION_KEYS.map((key) => SECTIONS.find((s) => s.key === key)).filter(Boolean),
    ...SECTIONS.filter((s) => !PRIMARY_SECTION_KEYS.includes(s.key)),
  ];

  // #38 Tab Pill Glide — single sliding pill behind active filter tab
  const pill = document.createElement('span');
  pill.className = 'seg-pill';
  pill.setAttribute('aria-hidden', 'true');
  bar.append(pill);

  let prevLeft = 0;

  const makePrimaryBtn = (key, label, count) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'seg-btn';
    b.dataset.section = key;
    b.setAttribute('aria-pressed', String(state.section === key));
    b.innerHTML = `<span>${label}</span><span class="seg-count">${count}</span>`;
    b.addEventListener('click', () => {
      state.section = key;
      setMenuOpen(false);
      syncFilterUI(false);
      scheduleRenderSections();
    });
    return b;
  };

  const allBtn = makePrimaryBtn('all', 'All', ANIMATIONS.length);
  bar.append(allBtn);

  const secButtons = orderedSections.map((sec) => {
    const b = makePrimaryBtn(sec.key, sec.shortTitle, sectionItems(sec).length);
    bar.append(b);
    return { sec, btn: b };
  });

  // #86 Chevron Mega Menu + #41 Origin-Aware Menu for compressed leftover sections
  const moreWrap = document.createElement('div');
  moreWrap.className = 'seg-more-wrap';
  moreWrap.dataset.align = 'right';

  const moreBtn = document.createElement('button');
  moreBtn.type = 'button';
  moreBtn.className = 'seg-btn seg-more-btn';
  moreBtn.id = 'seg-more-btn';
  moreBtn.setAttribute('aria-expanded', 'false');
  moreBtn.setAttribute('aria-controls', 'seg-more-menu');
  moreBtn.setAttribute('aria-pressed', 'false');

  const moreMenu = document.createElement('div');
  moreMenu.className = 'seg-more-menu';
  moreMenu.id = 'seg-more-menu';
  moreMenu.setAttribute('role', 'region');
  moreMenu.setAttribute('aria-label', 'More animation categories');

  const menuHead = document.createElement('div');
  menuHead.className = 'seg-more-head';
  menuHead.innerHTML = '<span>More categories</span>';
  moreMenu.append(menuHead);

  const menuGrid = document.createElement('div');
  menuGrid.className = 'seg-more-grid';
  moreMenu.append(menuGrid);

  moreWrap.append(moreBtn, moreMenu);
  bar.append(moreWrap);

  let moreSections = [];
  let moreKeys = new Set();

  const populateMoreMenu = (leftovers) => {
    moreSections = leftovers;
    moreKeys = new Set(leftovers.map((s) => s.key));
    menuGrid.innerHTML = '';

    leftovers.forEach((sec, idx) => {
      const count = sectionItems(sec).length;
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'seg-more-item';
      item.dataset.section = sec.key;
      item.style.setProperty('--i', String(idx));
      item.setAttribute('aria-pressed', String(state.section === sec.key));
      item.innerHTML = `
        <span class="seg-more-num">${sec.num}</span>
        <span class="seg-more-name">${sec.shortTitle}</span>
        <span class="cell-tag" data-tag="${sec.tag}">${count}</span>
        <span class="seg-more-arr" aria-hidden="true">→</span>`;
      // #71 Spotlight Card fine-pointer hover glow
      item.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = item.getBoundingClientRect();
        item.style.setProperty('--sx', `${e.clientX - r.left}px`);
        item.style.setProperty('--sy', `${e.clientY - r.top}px`);
      });
      item.addEventListener('click', () => {
        state.section = sec.key;
        setMenuOpen(false);
        syncFilterUI(false);
        scheduleRenderSections();
      });
      menuGrid.append(item);
    });

    const allResetItem = document.createElement('button');
    allResetItem.type = 'button';
    allResetItem.className = 'seg-more-item seg-more-all';
    allResetItem.dataset.section = 'all';
    allResetItem.style.setProperty('--i', String(leftovers.length));
    allResetItem.innerHTML = `
      <span class="seg-more-num">ALL</span>
      <span class="seg-more-name">Show all</span>
      <span class="seg-more-arr" aria-hidden="true">↗</span>`;
    allResetItem.addEventListener('pointermove', (e) => {
      if (!finePtr() || reduced()) return;
      const r = allResetItem.getBoundingClientRect();
      allResetItem.style.setProperty('--sx', `${e.clientX - r.left}px`);
      allResetItem.style.setProperty('--sy', `${e.clientY - r.top}px`);
    });
    allResetItem.addEventListener('click', () => {
      state.section = 'all';
      setMenuOpen(false);
      syncFilterUI(false);
      scheduleRenderSections();
    });
    menuGrid.append(allResetItem);
  };

  const updateMenuAlign = () => {
    const br = moreBtn.getBoundingClientRect();
    const menuW = Math.min(430, window.innerWidth - 28);
    // Align from the side with enough viewport room so origin-aware popover stays on-screen
    if (br.right < menuW + 12) moreWrap.dataset.align = 'left';
    else moreWrap.dataset.align = 'right';
  };

  const setMenuOpen = (open) => {
    if (open) updateMenuAlign();
    moreWrap.classList.toggle('is-open', open);
    moreBtn.setAttribute('aria-expanded', String(open));
  };

  const movePill = (target, instant = false) => {
    if (!target || target.hidden) { pill.style.opacity = '0'; return; }
    // Measure layout offsets so transform animations (is-pop scale) never skew pill size or position
    let left = 0;
    let top = 0;
    let el = target;
    while (el && el !== bar) {
      left += el.offsetLeft;
      top += el.offsetTop;
      el = el.offsetParent;
    }
    const width = target.offsetWidth;
    const height = target.offsetHeight;
    if (!width || !height) return;
    const goingRight = left >= prevLeft;
    prevLeft = left;
    pill.style.opacity = '1';
    if (instant || reduced()) {
      pill.style.transition = 'none';
    } else {
      // Smooth, unhurried glide across filter tabs (#38 Tab Pill Glide)
      pill.style.transition = 'left 580ms cubic-bezier(0.22, 1, 0.36, 1), top 580ms cubic-bezier(0.22, 1, 0.36, 1), width 580ms cubic-bezier(0.22, 1, 0.36, 1), height 580ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease';
    }
    pill.style.left = `${left}px`;
    pill.style.top = `${top}px`;
    pill.style.width = `${width}px`;
    pill.style.height = `${height}px`;
  };

  const setMoreBtnContent = (activeSec, leftoverCount) => {
    if (activeSec) {
      moreBtn.setAttribute('aria-pressed', 'true');
      moreBtn.innerHTML = `<span>${activeSec.shortTitle}</span><span class="seg-count">${sectionItems(activeSec).length}</span><span class="seg-chev" aria-hidden="true">⌄</span>`;
    } else {
      moreBtn.setAttribute('aria-pressed', 'false');
      moreBtn.innerHTML = `<span>More</span><span class="seg-count">+${leftoverCount}</span><span class="seg-chev" aria-hidden="true">⌄</span>`;
    }
  };

  const packSingleRow = () => {
    const cs = getComputedStyle(bar);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const gap = parseFloat(cs.columnGap || cs.gap) || 4;
    const avail = bar.clientWidth - padL - padR;
    if (avail <= 0) return null;

    // Reveal all section buttons briefly to measure natural single-line widths
    secButtons.forEach(({ btn }) => { btn.hidden = false; });
    moreWrap.hidden = true;

    const allW = allBtn.offsetWidth;
    const widths = secButtons.map(({ btn }) => btn.offsetWidth);
    const totalAll = allW + widths.reduce((sum, w) => sum + gap + w, 0);

    if (totalAll <= avail) {
      populateMoreMenu([]);
      setMenuOpen(false);
      return null;
    }

    moreWrap.hidden = false;
    const activeCandidate = orderedSections.find((s) => s.key === state.section) || null;

    // Two-pass fit so if the active section falls into "More", its wider pill label is reserved
    let fitCount = 0;
    for (let pass = 0; pass < 2; pass++) {
      const reserveForActive = pass === 1 && activeCandidate && !orderedSections.slice(0, fitCount).some((s) => s.key === activeCandidate.key);
      setMoreBtnContent(reserveForActive ? activeCandidate : null, orderedSections.length);
      const moreW = moreBtn.offsetWidth;

      let used = allW;
      let count = 0;
      for (let i = 0; i < widths.length; i++) {
        const nextUsed = used + gap + widths[i];
        if (nextUsed + gap + moreW <= avail) {
          used = nextUsed;
          count++;
        } else {
          break;
        }
      }
      fitCount = count;
    }

    secButtons.forEach(({ btn }, i) => { btn.hidden = i >= fitCount; });
    const leftovers = orderedSections.slice(fitCount);
    populateMoreMenu(leftovers);

    const activeMoreSec = moreKeys.has(state.section)
      ? leftovers.find((s) => s.key === state.section)
      : null;
    setMoreBtnContent(activeMoreSec, leftovers.length);
    return activeMoreSec;
  };

  syncFilterUI = (instant = false) => {
    const activeMoreSec = packSingleRow();

    bar.querySelectorAll('.seg-btn:not(.seg-more-btn)').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.section === state.section));
    });
    moreMenu.querySelectorAll('.seg-more-item:not(.seg-more-all)').forEach((item) => {
      item.setAttribute('aria-pressed', String(item.dataset.section === state.section));
    });

    const activeTarget = activeMoreSec
      ? moreBtn
      : bar.querySelector(`.seg-btn[data-section="${state.section}"]`);

    requestAnimationFrame(() => movePill(activeTarget, instant));
  };

  moreBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !moreWrap.classList.contains('is-open');
    setMenuOpen(open);
  });

  document.addEventListener('click', (e) => {
    if (!moreWrap.contains(e.target)) setMenuOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && moreWrap.classList.contains('is-open')) {
      setMenuOpen(false);
      moreBtn.focus();
    }
  });

  let rzTimer = null;
  let lastW = bar.clientWidth;
  const onResize = () => {
    clearTimeout(rzTimer);
    rzTimer = setTimeout(() => {
      const nextW = bar.clientWidth;
      if (Math.abs(nextW - lastW) < 1) return;
      lastW = nextW;
      if (moreWrap.classList.contains('is-open')) updateMenuAlign();
      syncFilterUI(true);
    }, 50);
  };
  window.addEventListener('resize', onResize);
  if ('ResizeObserver' in window) {
    new ResizeObserver(onResize).observe(bar);
  }

  syncFilterUI(true);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncFilterUI(true));
  }
}

function observeReveals(nodes) {
  if (revealObserver) revealObserver.disconnect();
  if (reduced() || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-in'));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '80px 0px -20px 0px', threshold: 0.01 }
  );
  nodes.forEach((n, idx) => {
    if (idx < 1) n.classList.add('is-in');
    else revealObserver.observe(n);
  });
}

function renderSections() {
  const root = document.getElementById('sections-root');
  const q = state.query.trim().toLowerCase();

  root.innerHTML = '';
  liveCells = [];

  const matchedSections = SECTIONS.map((sec) => {
    if (state.section !== 'all' && sec.key !== state.section) return null;
    const allInSec = sectionItems(sec);
    const items = q
      ? allInSec.filter((a) =>
          `${a.num} ${a.name} ${a.tag} ${isAnimationNew(a) ? 'new' : ''} ${sec.title} ${sec.shortTitle} ${a.desc || ''} ${a.spec} ${a.quote || ''}`
            .toLowerCase()
            .includes(q)
        )
      : allInSec;
    return items.length ? { sec, items, total: allInSec.length } : null;
  }).filter(Boolean);

  if (!matchedSections.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-card';
    empty.innerHTML = `<p>No animations matched “${q.replace(/[<>&"]/g, '')}”.</p><button type="button" class="header-cta" id="reset-btn">Show all</button>`;
    empty.querySelector('#reset-btn').addEventListener('click', () => {
      state.section = 'all';
      state.query = '';
      document.getElementById('anim-search').value = '';
      document.getElementById('search-clear').hidden = true;
      const sw = document.getElementById('search-wrap');
      const st = document.getElementById('search-toggle');
      if (sw) sw.classList.remove('is-open');
      if (st) { st.setAttribute('aria-expanded', 'false'); st.setAttribute('aria-label', 'Open search'); }
      document.getElementById('anim-search').setAttribute('tabindex', '-1');
      syncFilterUI(false);
      renderSections();
    });
    root.append(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  const revealedNodes = [];

  matchedSections.forEach(({ sec, items, total }) => {
    const sheet = document.createElement('section');
    sheet.className = 'poster-sheet is-reveal';
    sheet.id = `sec-${sec.key}`;
    sheet.setAttribute('aria-label', `${sec.title} animations`);

    const head = document.createElement('div');
    head.className = 'poster-head';

    const left = document.createElement('div');
    left.className = 'sec-head-left';
    left.innerHTML = `
      <div class="sec-kicker">
        <span class="sec-num">${sec.num}</span>
        <span class="cell-tag" data-tag="${sec.tag}">${sec.tag}</span>
      </div>
      <h2 class="poster-title">${sec.title}</h2>
      <p class="poster-sub">${sec.subtitle}</p>
      <p class="sec-intro">${sec.intro}</p>`;

    const meta = document.createElement('div');
    meta.className = 'poster-meta';
    meta.innerHTML = `<span class="poster-coral-dot" aria-hidden="true"></span>`;
    head.append(left, meta);

    const grid = document.createElement('div');
    grid.className = 'specimen-grid';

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
      copyBtn.addEventListener('click', () =>
        copyText(buildAnimationPrompt(anim), copyBtn, `Copied “${anim.name}” prompt`)
      );

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'cell-add';
      addBtn.dataset.id = anim.id;
      syncAddButton(addBtn, anim);
      addBtn.addEventListener('click', () => toggleCartItem(anim, addBtn));

      const numWrap = document.createElement('div');
      numWrap.className = 'cell-num-wrap';
      numWrap.append(num);
      if (isAnimationNew(anim)) {
        const newTag = document.createElement('span');
        newTag.className = 'cell-new';
        newTag.dataset.addedAt = anim.addedAt;
        newTag.textContent = 'New';
        numWrap.append(newTag);
      }

      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'cell-actions';
      actionsWrap.append(addBtn, copyBtn);
      top.append(numWrap, actionsWrap);

      const stage = document.createElement('div');
      stage.className = 'cell-stage';
      const { element, triggerDemo } = buildSpecimenControl(anim);
      const slot = document.createElement('div');
      slot.className = 'cell-stage-slot';
      const fit = document.createElement('div');
      fit.className = 'cell-stage-fit';
      fit.append(element);
      slot.append(fit);
      stage.append(slot);

      const foot = document.createElement('div');
      foot.className = 'cell-meta';
      const footRow = document.createElement('div');
      footRow.className = 'cell-foot';
      const name = document.createElement('span');
      name.className = 'cell-name';
      name.textContent = anim.name;
      const tag = document.createElement('span');
      tag.className = 'cell-tag';
      tag.textContent = anim.tag;
      tag.dataset.tag = anim.tag;
      footRow.append(name, tag);

      const desc = document.createElement('p');
      desc.className = 'cell-desc';
      desc.textContent = anim.desc;

      foot.append(footRow, desc);
      cell.append(top, stage, foot);
      grid.append(cell);

      // Register cell for Auto Wave only when it has a non-empty trigger handler
      const isNoop = triggerDemo.toString().replace(/\s+/g, '') === '()=>{}';
      if (!isNoop) liveCells.push({ cell, triggerDemo });
    });

    const pfoot = document.createElement('div');
    pfoot.className = 'poster-foot';
    const note = document.createElement('span');
    note.textContent = `${sec.title}: hover, click, drag, or copy any prompt.`;

    const actions = document.createElement('div');
    actions.className = 'sec-foot-actions';

    const secCopy = document.createElement('button');
    secCopy.type = 'button';
    secCopy.className = 'sec-copy-btn';
    secCopy.textContent = 'Copy section prompts';
    secCopy.addEventListener('click', () =>
      copyText(buildSectionPrompt(sec, items), secCopy, `Copied ${sec.shortTitle} prompts`)
    );

    const topLink = document.createElement('a');
    topLink.href = '#top';
    topLink.className = 'top-roll';
    topLink.innerHTML = '<span aria-hidden="true">↑</span><span class="top-roll-win"><span>Top</span><span>Top</span></span>';

    actions.append(secCopy, topLink);
    pfoot.append(note, actions);

    sheet.append(head, grid, pfoot);
    frag.append(sheet);
    revealedNodes.push(sheet);
  });

  root.append(frag);
  fitAllStages();
  observeReveals(revealedNodes);
}

// Extra headroom on phones for demos that expand, fan out, or swing past their resting box
const STAGE_RESERVE = {
  'perspective-door-open': { w: 222, h: 104 },
  'gooey-split': { w: 196, h: 64 },
  'dynamic-island-pill': { w: 170, h: 48 },
  'polaroid-print-out': { w: 124, h: 134 },
  'circular-text-spin': { w: 136, h: 136 },
  'chevron-mega-menu': { w: 132, h: 112 },
  'origin-menu': { w: 186, h: 158 },
  'inline-edit-morph': { w: 162, h: 48 },
  'reactions': { w: 168, h: 108 },
  'tooltip': { w: 132, h: 98 },
  'vinyl-record-sleeve': { w: 136, h: 92 },
  'folder-float-fan': { w: 140, h: 110 },
  'isometric-layer-lift': { w: 122, h: 128 },
  'gradual-spacing-expand': { w: 148, h: 48 },
  'tilt-stack-shadows': { w: 134, h: 82 },
  'stacked-deck': { w: 178, h: 116 },
  'photo-tilt-stack': { w: 204, h: 102 },
  'coin-spin-flip': { w: 92, h: 98 },
  'tear-ticket-button': { w: 140, h: 64 },
  'shine': { w: 138, h: 64 },
  'echo-ring': { w: 168, h: 84 },
  'letters-assemble': { w: 140, h: 62 },
  'perspective-lean-text': { w: 132, h: 56 },
  'breadcrumb-expand': { w: 162, h: 38 },
  'button-progress': { w: 158, h: 54 },
  'citation-source-pop': { w: 214, h: 48 },
  'shredder-action-btn': { w: 120, h: 92 },
  'pocket-map-unfold': { w: 96, h: 82 },
  'gyroscope-rings-spin': { w: 88, h: 88 },
};

// Scales oversized specimen demos down to fit inside narrow mobile/tablet cells
function fitAllStages() {
  const slots = document.querySelectorAll('#sections-root .cell-stage-slot');
  if (!slots.length) return;
  const vw = window.innerWidth;
  const useReserve = vw <= 820;
  const maxH = vw <= 380 ? 116 : vw <= 640 ? 128 : Infinity;
  const padX = vw <= 640 ? 12 : 8;

  // Batch write reset -> read natural sizes -> batch write scaled boxes (no layout thrash)
  const items = [];
  for (const slot of slots) {
    const stage = slot.parentElement;
    const fit = slot.firstElementChild;
    const cell = stage && stage.parentElement;
    if (!stage || !fit) continue;
    slot.style.width = '';
    slot.style.height = '';
    fit.style.width = '';
    fit.style.height = '';
    fit.style.transform = '';
    items.push({ stage, slot, fit, id: cell ? cell.dataset.id : '' });
  }

  const metrics = items.map(({ stage, slot, fit, id }) => {
    const child = fit.firstElementChild;
    const rawW = Math.max(fit.offsetWidth, child ? child.offsetWidth : 0);
    const rawH = Math.max(fit.offsetHeight, child ? child.offsetHeight : 0);
    const reserve = useReserve ? STAGE_RESERVE[id] : null;
    const natW = reserve ? Math.max(rawW, reserve.w) : rawW;
    const natH = reserve ? Math.max(rawH, reserve.h) : rawH;
    const availW = Math.max(0, stage.clientWidth - padX);
    return { slot, fit, natW, natH, availW };
  });

  for (const { slot, fit, natW, natH, availW } of metrics) {
    if (!availW || !natW || !natH) continue;
    const scaleW = availW / natW;
    const scaleH = Number.isFinite(maxH) ? maxH / natH : 1;
    const scale = Math.min(1, scaleW, scaleH);
    if (scale < 0.995) {
      slot.style.width = `${Math.ceil(natW * scale)}px`;
      slot.style.height = `${Math.ceil(natH * scale)}px`;
      fit.style.width = `${natW}px`;
      fit.style.height = `${natH}px`;
      fit.style.transform = `scale(${scale.toFixed(4)})`;
    }
  }
}

// Asynchronous wave playback across visible interactive cells
function startAutoWave() {
  stopAutoWave();
  if (!state.autoWave || reduced()) return;
  waveTimer = setInterval(() => {
    if (!liveCells.length || document.hidden) return;
    const visible = liveCells.filter(({ cell }) => {
      const r = cell.getBoundingClientRect();
      return r.bottom > 40 && r.top < window.innerHeight - 20;
    });
    const pool = visible.length ? visible : liveCells.slice(0, 6);
    for (let i = 0; i < Math.min(2, pool.length); i++) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick.cell.matches(':hover')) continue;
      pulseEl(pick.cell, 'is-demo', 900);
      pick.triggerDemo();
    }
  }, 1150);
}

function stopAutoWave() {
  if (waveTimer) { clearInterval(waveTimer); waveTimer = null; }
}

function wireChromeEffects() {
  // #52 Scroll Progress Bar + floating Back-to-Top pill
  const bar = document.getElementById('scroll-progress-bar');
  const fab = document.getElementById('fab-top');
  let ticking = false;
  const syncScroll = () => {
    ticking = false;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const prog = Math.min(1, Math.max(0, window.scrollY / max));
    bar.style.setProperty('--page-prog', prog.toFixed(4));
    fab.classList.toggle('is-show', window.scrollY > 420);
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(syncScroll);
    }
  }, { passive: true });
  syncScroll();

  // #04 Magnetic Brand Mark
  const mark = document.getElementById('brand-mark');
  if (mark) {
    const brand = mark.parentElement;
    brand.addEventListener('pointermove', (e) => {
      if (!finePtr() || reduced()) return;
      const r = mark.getBoundingClientRect();
      const dx = Math.max(-5, Math.min(5, (e.clientX - (r.left + r.width / 2)) * 0.28));
      const dy = Math.max(-5, Math.min(5, (e.clientY - (r.top + r.height / 2)) * 0.28));
      mark.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    brand.addEventListener('pointerleave', () => { mark.style.transform = ''; });
  }
}

function init() {
  renderFilterBar();
  renderSections();
  wireChromeEffects();

  // Search Expand (#35) — icon on right expands smoothly leftward
  const sw = document.getElementById('search-wrap');
  const st = document.getElementById('search-toggle');
  const inp = document.getElementById('anim-search');
  const clr = document.getElementById('search-clear');
  const setSearchOpen = (open, focusInput = false) => {
    sw.classList.toggle('is-open', open);
    st.setAttribute('aria-expanded', String(open));
    st.setAttribute('aria-label', open ? 'Close search' : 'Open search');
    inp.setAttribute('tabindex', open ? '0' : '-1');
    if (open && focusInput) setTimeout(() => inp.focus(), reduced() ? 0 : 90);
  };
  let t = null;
  st.addEventListener('click', () => {
    const open = sw.classList.contains('is-open');
    if (!open) {
      setSearchOpen(true, true);
    } else if (!inp.value.trim()) {
      setSearchOpen(false);
    } else {
      inp.focus();
    }
  });
  inp.addEventListener('input', () => {
    clr.hidden = !inp.value;
    clearTimeout(t);
    t = setTimeout(() => { state.query = inp.value; renderSections(); }, 100);
  });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (inp.value) {
        inp.value = '';
        clr.hidden = true;
        state.query = '';
        renderSections();
      }
      setSearchOpen(false);
      st.focus();
    }
  });
  clr.addEventListener('click', () => {
    inp.value = '';
    clr.hidden = true;
    state.query = '';
    renderSections();
    inp.focus();
  });
  document.addEventListener('click', (e) => {
    if (sw.classList.contains('is-open') && !sw.contains(e.target) && !inp.value.trim()) {
      setSearchOpen(false);
    }
  });

  // Floating bottom-left Auto toggle with #03 Jelly effect
  const waveBtn = document.getElementById('wave-toggle');
  const waveLbl = document.getElementById('wave-label');
  const syncWave = () => {
    const label = `Auto wave: ${state.autoWave ? 'ON' : 'OFF'}`;
    waveBtn.setAttribute('aria-pressed', String(state.autoWave));
    waveBtn.setAttribute('aria-label', label);
    waveBtn.title = label;
    waveLbl.textContent = 'Auto';
    if (state.autoWave) startAutoWave();
    else stopAutoWave();
  };
  waveBtn.addEventListener('click', () => {
    state.autoWave = !state.autoWave;
    syncWave();
    if (!reduced()) pulseEl(waveBtn, 'is-jelly', 540);
  });
  syncWave();

  // Cart drawer (replaces Copy all prompts)
  wireCartDrawer();

  // Top-right Day / Night theme toggle
  wireThemeToggle();

  // Auto-remove NEW badges exactly 24 hours after each animation's addedAt timestamp
  scheduleNewBadgeExpiry();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      pruneExpiredNewBadges();
      scheduleNewBadgeExpiry();
    }
  });

  // Keep 3-column mobile/tablet stages fitted cleanly on resize and font load
  const rootEl = document.getElementById('sections-root');
  let fitTimer = null;
  let lastRootW = rootEl ? rootEl.clientWidth : 0;
  const scheduleFit = (force = false) => {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(() => {
      const nextW = rootEl ? rootEl.clientWidth : window.innerWidth;
      if (!force && Math.abs(nextW - lastRootW) < 1) return;
      lastRootW = nextW;
      fitAllStages();
    }, 60);
  };
  window.addEventListener('resize', () => scheduleFit(false));
  if (rootEl && 'ResizeObserver' in window) {
    new ResizeObserver(() => scheduleFit(false)).observe(rootEl);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => fitAllStages());
  }
}

function wireThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const THEME_KEY = 'ui-impro-theme-v1';
  const meta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (dark, persist = false) => {
    if (dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    const label = dark ? 'Switch to day mode' : 'Switch to night mode';
    btn.setAttribute('aria-checked', String(dark));
    btn.setAttribute('aria-label', label);
    btn.title = label;
    if (meta) meta.content = dark ? '#121210' : '#f5f1ea';
    if (persist) {
      try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch { /* ignore */ }
    }
  };

  applyTheme(document.documentElement.dataset.theme === 'dark', false);

  btn.addEventListener('click', () => {
    const nextDark = document.documentElement.dataset.theme !== 'dark';
    const commit = () => {
      applyTheme(nextDark, true);
      showToast(nextDark ? 'Night mode on' : 'Day mode on');
    };

    if (!reduced() && typeof document.startViewTransition === 'function') {
      const r = btn.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const maxR = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      document.documentElement.style.setProperty('--vt-x', `${x}px`);
      document.documentElement.style.setProperty('--vt-y', `${y}px`);
      document.documentElement.style.setProperty('--vt-r', `${Math.ceil(maxR)}px`);
      document.startViewTransition(commit);
    } else {
      commit();
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
