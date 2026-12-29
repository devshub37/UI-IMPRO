// Builds interactive specimen demos 91–132 across expanded animation categories.
// Imported by specimen.js; delegates demos 133–168 to specimen-pack2.js.

import { buildPack2SpecimenControl } from './specimen-pack2.js';

export function buildExtraSpecimenControl(anim, wrap, helpers) {
  const { uid, reduced, finePtr, pulseClass } = helpers;
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── UI CONTROLS (+2 → 18) ──────────────────────────────────────────────
    case 'avatar-stack-fan': {
      const box = document.createElement('div');
      box.className = 'av-stack';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Fan team avatars');
      const members = [
        ['AR', '#141414', '#fff'],
        ['SK', '#ef4423', '#fff'],
        ['MJ', '#2a67ee', '#fff'],
        ['NK', '#edde91', '#141414'],
      ];
      box.innerHTML = members
        .map(([init, bg, fg], i) => `<span class="av-dot" style="--i:${i};background:${bg};color:${fg};">${init}</span>`)
        .join('');
      const toggle = () => box.classList.toggle('is-fanned');
      box.addEventListener('click', toggle);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-fanned', 950);
      break;
    }

    case 'star-rating-pop': {
      const row = document.createElement('div');
      row.className = 'sr-group';
      row.setAttribute('role', 'group');
      row.setAttribute('aria-label', 'Star rating');
      let rating = 4;
      const stars = Array.from({ length: 5 }, (_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sr-star';
        b.textContent = '★';
        b.setAttribute('aria-label', `Rate ${i + 1} of 5`);
        b.style.transitionDelay = `${i * 32}ms`;
        b.addEventListener('click', () => setRating(i + 1, true));
        b.addEventListener('pointerenter', () => { if (finePtr()) paint(i + 1, false); });
        row.append(b);
        return b;
      });
      const paint = (val, pop) => {
        stars.forEach((s, i) => {
          const on = i < val;
          s.classList.toggle('is-on', on);
          s.setAttribute('aria-pressed', String(i + 1 === rating));
          if (pop && on) pulseClass(s, 'is-pop', 360 + i * 40);
        });
      };
      const setRating = (val, pop) => { rating = val; paint(val, pop); };
      row.addEventListener('pointerleave', () => paint(rating, false));
      paint(rating, false);
      wrap.append(row);
      triggerDemo = () => {
        const next = rating >= 5 ? 3 : rating + 1;
        setRating(next, true);
      };
      break;
    }

    // ── SCROLL & PARALLAX (+1 → 9) ─────────────────────────────────────────
    case 'horizontal-scroll-strip': {
      const f = document.createElement('div');
      f.className = 'lp-frame hs-frame';
      const sid = uid('hs');
      const cards = [['01 Intro', '#fff'], ['02 Work', '#edde91'], ['03 Specs', '#c7e2e7'], ['04 Ship', '#ef4423']];
      f.innerHTML = `<div class="hs-viewport"><div class="hs-track">${cards
        .map(([lbl, bg], i) => `<div class="hs-card" style="background:${bg};color:${i === 3 ? '#fff' : '#141414'};">${lbl}</div>`)
        .join('')}</div></div><label for="${sid}" class="sr-only">Scroll strip</label><input id="${sid}" class="hs-range" type="range" min="0" max="100" value="0">`;
      const track = f.querySelector('.hs-track');
      const rng = f.querySelector('.hs-range');
      const setP = (v) => {
        track.style.transform = `translateX(${-Math.round((v / 100) * 144)}px)`;
      };
      rng.addEventListener('input', () => setP(Number(rng.value)));
      wrap.append(f);
      triggerDemo = () => {
        rng.value = '88'; setP(88);
        setTimeout(() => { rng.value = '0'; setP(0); }, 980);
      };
      break;
    }

    // ── PAGE & OVERLAY TRANSITIONS (+1 → 6) ────────────────────────────────
    case 'drawer-slide-over': {
      const f = document.createElement('div');
      f.className = 'lp-frame dr-frame';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle slide-over drawer');
      f.innerHTML = '<div class="dr-base"><span class="lp-mini-lbl" style="font-size:13px;">Open drawer →</span></div><div class="dr-scrim"></div><aside class="dr-sheet" aria-label="Details"><strong>Details</strong><span>Saved ✓</span><span class="dr-pill">Close</span></aside>';
      const toggle = (force) => {
        const next = typeof force === 'boolean' ? force : !f.classList.contains('is-open');
        f.classList.toggle('is-open', next);
      };
      f.addEventListener('click', () => toggle());
      f.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') toggle(false);
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
      wrap.append(f);
      triggerDemo = () => { toggle(true); setTimeout(() => toggle(false), 980); };
      break;
    }

    // ── CURSOR & POINTER FX (+1 → 6) ───────────────────────────────────────
    case 'custom-cursor-morph': {
      const f = document.createElement('div');
      f.className = 'lp-frame ccm-frame';
      f.innerHTML = '<div class="ccm-target" data-cursor="VIEW">Case 04</div><div class="ccm-dot" aria-hidden="true"><span>VIEW</span></div>';
      const target = f.querySelector('.ccm-target');
      const dot = f.querySelector('.ccm-dot');
      const move = (x, y, onTarget) => {
        dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        dot.classList.toggle('is-view', onTarget);
      };
      f.addEventListener('pointermove', (e) => {
        if (!finePtr()) return;
        const r = f.getBoundingClientRect();
        const over = e.target === target || target.contains(e.target);
        move(e.clientX - r.left, e.clientY - r.top, over);
      });
      f.addEventListener('pointerleave', () => move(36, 56, false));
      move(36, 56, false);
      wrap.append(f);
      triggerDemo = () => {
        move(98, 56, true);
        setTimeout(() => move(36, 56, false), 820);
      };
      break;
    }

    // ── IMAGE & MEDIA REVEALS (+2 → 6) ─────────────────────────────────────
    case 'before-after-slider': {
      const f = document.createElement('div');
      f.className = 'lp-frame ba-frame';
      f.style.setProperty('--pos', '52%');
      const sid = uid('ba');
      f.innerHTML = `<div class="ba-layer ba-before"><span>DRAFT</span></div><div class="ba-layer ba-after"><span>FINAL</span></div><div class="ba-handle" aria-hidden="true">↔</div><label for="${sid}" class="sr-only">Compare before and after</label><input id="${sid}" class="ba-input" type="range" min="10" max="90" value="52">`;
      const inp = f.querySelector('.ba-input');
      const setPos = (v) => f.style.setProperty('--pos', `${v}%`);
      inp.addEventListener('input', () => setPos(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => {
        inp.value = '82'; setPos(82);
        setTimeout(() => { inp.value = '22'; setPos(22); }, 420);
        setTimeout(() => { inp.value = '52'; setPos(52); }, 860);
      };
      break;
    }

    case 'ken-burns-zoom': {
      const f = document.createElement('div');
      f.className = 'lp-frame kb-frame';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Pause or play Ken Burns zoom');
      f.innerHTML = '<div class="kb-scene" aria-hidden="true"><i class="kb-sun"></i><i class="kb-hill kb-h1"></i><i class="kb-hill kb-h2"></i></div><span class="kb-lbl">Slow pan</span>';
      const toggle = () => f.classList.toggle('is-paused');
      f.addEventListener('click', toggle);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-pulse', 600);
      break;
    }

    // ── LOADERS & PROGRESS (+5 → 6) ────────────────────────────────────────
    case 'orbit-ring-spinner': {
      wrap.innerHTML = '<div class="orb-wrap" role="status" aria-label="Loading"><svg class="orb-svg" viewBox="0 0 64 64"><circle class="orb-outer" cx="32" cy="32" r="24"/><circle class="orb-inner" cx="32" cy="32" r="14"/></svg><span class="orb-lbl">Syncing…</span></div>';
      break;
    }

    case 'pulse-skeleton-card': {
      const c = document.createElement('div');
      c.className = 'psc-card';
      c.setAttribute('role', 'button');
      c.setAttribute('tabindex', '0');
      c.setAttribute('aria-label', 'Replay skeleton pulse card');
      c.innerHTML = '<div class="psc-av psc-shim"></div><div class="psc-lines"><i class="psc-shim"></i><i class="psc-shim" style="width:72%;"></i></div>';
      c.addEventListener('click', () => pulseClass(c, 'is-flash', 450));
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pulseClass(c, 'is-flash', 450); } });
      wrap.append(c);
      triggerDemo = () => pulseClass(c, 'is-flash', 450);
      break;
    }

    case 'step-progress-tracker': {
      const box = document.createElement('div');
      box.className = 'stp-wrap';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Advance step progress');
      box.innerHTML = '<div class="stp-track"><i class="stp-fill"></i></div>' + [1, 2, 3, 4].map((n) => `<span class="stp-dot" data-s="${n}">${n}</span>`).join('');
      const fill = box.querySelector('.stp-fill');
      const dots = [...box.querySelectorAll('.stp-dot')];
      let step = 2;
      const paint = () => {
        fill.style.transform = `scaleX(${(step - 1) / 3})`;
        dots.forEach((d, i) => d.classList.toggle('is-on', i < step));
      };
      const next = () => { step = (step % 4) + 1; paint(); };
      box.addEventListener('click', next);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } });
      paint();
      wrap.append(box);
      triggerDemo = next;
      break;
    }

    case 'circular-progress-ring': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cpr-wrap';
      btn.setAttribute('aria-label', 'Animate circular progress ring');
      const r = 24;
      const circ = 2 * Math.PI * r;
      btn.innerHTML = `<svg class="cpr-svg" viewBox="0 0 64 64"><circle class="cpr-bg" cx="32" cy="32" r="${r}"/><circle class="cpr-fg" cx="32" cy="32" r="${r}" style="stroke-dasharray:${circ.toFixed(1)};stroke-dashoffset:${(circ * 0.28).toFixed(1)}"/></svg><span class="cpr-val">72%</span>`;
      const fg = btn.querySelector('.cpr-fg');
      const val = btn.querySelector('.cpr-val');
      const steps = [72, 100, 38];
      let idx = 0;
      const run = () => {
        idx = (idx + 1) % steps.length;
        const p = steps[idx];
        fg.style.strokeDashoffset = (circ * (1 - p / 100)).toFixed(1);
        val.textContent = `${p}%`;
      };
      btn.addEventListener('click', run);
      wrap.append(btn);
      triggerDemo = run;
      break;
    }

    case 'wave-bars-loader': {
      wrap.innerHTML = '<div class="wbl-row" role="status" aria-label="Loading audio"><i></i><i></i><i></i><i></i><i></i></div>';
      break;
    }

    // ── SVG & PATH DRAWING (+4 → 6) ────────────────────────────────────────
    case 'hamburger-to-x': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ham-btn';
      b.setAttribute('aria-expanded', 'false');
      b.setAttribute('aria-label', 'Toggle menu icon');
      b.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><line class="hl-1" x1="4" y1="7" x2="20" y2="7"/><line class="hl-2" x1="4" y1="12" x2="20" y2="12"/><line class="hl-3" x1="4" y1="17" x2="20" y2="17"/></svg>';
      const flip = () => {
        const open = b.getAttribute('aria-expanded') !== 'true';
        b.setAttribute('aria-expanded', String(open));
        b.classList.toggle('is-open', open);
      };
      b.addEventListener('click', flip);
      wrap.append(b);
      triggerDemo = flip;
      break;
    }

    case 'hand-drawn-circle': {
      const el = document.createElement('div');
      el.className = 'hdc-wrap';
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', 'Replay hand-drawn circle');
      el.innerHTML = '<span class="hdc-txt">Free plan</span><svg class="hdc-svg" viewBox="0 0 132 52" aria-hidden="true"><path class="hdc-path" pathLength="1" d="M22 10 C62 2, 122 8, 124 26 C126 44, 62 49, 20 42 C2 39, 4 14, 34 8"/></svg>';
      const replay = () => {
        el.classList.add('is-reset');
        void el.offsetWidth;
        setTimeout(() => el.classList.remove('is-reset'), 45);
      };
      el.addEventListener('click', replay);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(el);
      triggerDemo = replay;
      break;
    }

    case 'route-pin-draw': {
      const f = document.createElement('div');
      f.className = 'lp-frame rp-frame';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Replay route draw');
      f.innerHTML = '<svg class="rp-svg" viewBox="0 0 180 90" aria-hidden="true"><path class="rp-base" d="M22 66 C56 16, 108 82, 152 34"/><path class="rp-line" pathLength="1" d="M22 66 C56 16, 108 82, 152 34"/><circle class="rp-start" cx="22" cy="66" r="5"/><g class="rp-pin" transform="translate(152,34)"><circle cx="0" cy="-10" r="8" fill="#ef4423" stroke="#141414" stroke-width="2"/><circle cx="0" cy="-10" r="3" fill="#fff"/></g></svg>';
      const replay = () => {
        f.classList.add('is-reset');
        void f.offsetWidth;
        setTimeout(() => f.classList.remove('is-reset'), 50);
      };
      f.addEventListener('click', replay);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(f);
      triggerDemo = replay;
      break;
    }

    case 'logo-signature-draw': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ls-box';
      btn.setAttribute('aria-label', 'Replay logo signature draw');
      btn.innerHTML = '<svg class="ls-svg" viewBox="0 0 120 48"><path class="ls-p ls-p1" pathLength="1" d="M16 14 V30 A10 10 0 0 0 36 30 V14"/><path class="ls-p ls-p2" pathLength="1" d="M68 18 A12 12 0 1 0 68 34"/><path class="ls-p ls-p3" pathLength="1" d="M84 34 L98 14 L106 34"/></svg>';
      const replay = () => {
        btn.classList.add('is-reset');
        void btn.offsetWidth;
        setTimeout(() => btn.classList.remove('is-reset'), 50);
      };
      btn.addEventListener('click', replay);
      wrap.append(btn);
      triggerDemo = replay;
      break;
    }

    // ── 3D & PERSPECTIVE (+5 → 6) ──────────────────────────────────────────
    case 'flip-card-3d': {
      const box = document.createElement('div');
      box.className = 'fc3-wrap';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Flip 3D info card');
      box.innerHTML = '<div class="fc3-inner"><div class="fc3-face fc3-front"><span>Front</span><small>Click to flip ↻</small></div><div class="fc3-face fc3-back"><span>Back</span><small>Clean CSS 3D</small></div></div>';
      const flip = () => box.classList.toggle('is-flipped');
      box.addEventListener('click', flip);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      wrap.append(box);
      triggerDemo = () => { box.classList.add('is-flipped'); setTimeout(() => box.classList.remove('is-flipped'), 980); };
      break;
    }

    case 'isometric-layer-lift': {
      const box = document.createElement('div');
      box.className = 'iso-wrap';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Toggle isometric layer lift');
      box.innerHTML = '<div class="iso-stack"><span class="iso-l iso-l1">DB</span><span class="iso-l iso-l2">API</span><span class="iso-l iso-l3">UI</span></div>';
      const toggle = () => box.classList.toggle('is-lifted');
      box.addEventListener('click', toggle);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-lifted', 980);
      break;
    }

    case 'rotating-3d-cube': {
      const stage = document.createElement('div');
      stage.className = 'cb-stage';
      stage.setAttribute('role', 'button');
      stage.setAttribute('tabindex', '0');
      stage.setAttribute('aria-label', 'Pause or resume 3D cube');
      stage.innerHTML = '<div class="cb-cube"><i class="cf cf-1">1</i><i class="cf cf-2">2</i><i class="cf cf-3">3</i><i class="cf cf-4">4</i><i class="cf cf-5">5</i><i class="cf cf-6">6</i></div>';
      stage.addEventListener('click', () => stage.classList.toggle('is-paused'));
      stage.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stage.classList.toggle('is-paused'); } });
      wrap.append(stage);
      break;
    }

    case 'coverflow-tilt-strip': {
      const row = document.createElement('div');
      row.className = 'cfw-wrap';
      const labels = ['A', 'B', 'C'];
      const colors = ['#edde91', '#ef4423', '#c7e2e7'];
      let active = 1;
      const cards = labels.map((lbl, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cfw-card';
        b.textContent = lbl;
        b.style.background = colors[i];
        b.style.color = i === 1 ? '#fff' : '#141414';
        b.addEventListener('click', () => { active = i; paint(); });
        row.append(b);
        return b;
      });
      const paint = () => {
        cards.forEach((c, i) => {
          const diff = i - active;
          c.dataset.pos = diff === 0 ? 'center' : diff < 0 ? 'left' : 'right';
          c.setAttribute('aria-pressed', String(diff === 0));
        });
      };
      paint();
      wrap.append(row);
      triggerDemo = () => { active = (active + 1) % 3; paint(); };
      break;
    }

    case 'perspective-door-open': {
      const box = document.createElement('div');
      box.className = 'pdo-wrap';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Open perspective door card');
      box.innerHTML = '<div class="pdo-inside">Hello!</div><div class="pdo-door">Open →</div>';
      const toggle = () => box.classList.toggle('is-open');
      box.addEventListener('click', toggle);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-open', 980);
      break;
    }

    // ── AMBIENT & BACKGROUND FX (+3 → 6) ───────────────────────────────────
    case 'border-beam-orbit': {
      wrap.innerHTML = '<div class="bb-card"><span>Beam orbit</span></div>';
      break;
    }

    case 'gradient-mesh-drift': {
      wrap.innerHTML = '<div class="lp-frame gm-frame"><span class="gm-lbl">Warm mesh</span></div>';
      break;
    }

    case 'floating-particles': {
      const f = document.createElement('div');
      f.className = 'lp-frame fp-frame';
      const dots = Array.from({ length: 12 }, (_, i) => {
        const left = 8 + ((i * 19) % 84);
        const dur = (3.4 + (i % 5) * 0.65).toFixed(2);
        const delay = (-i * 0.45).toFixed(2);
        const sz = i % 3 === 0 ? 5 : 3;
        const col = i % 4 === 0 ? '#ef4423' : '#fffdf6';
        return `<i style="left:${left}%;width:${sz}px;height:${sz}px;background:${col};animation-duration:${dur}s;animation-delay:${delay}s;"></i>`;
      }).join('');
      f.innerHTML = `${dots}<span class="fp-lbl">Particles</span>`;
      wrap.append(f);
      break;
    }

    // ── CHARTS & DATA VIZ (+6 → 6) ─────────────────────────────────────────
    case 'bar-chart-grow': {
      const box = document.createElement('div');
      box.className = 'bc-frame lp-frame';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Replay bar chart growth');
      const heights = [0.42, 0.72, 0.56, 0.94, 0.68];
      const days = ['M', 'T', 'W', 'T', 'F'];
      box.innerHTML = `<div class="bc-bars">${heights
        .map((h, i) => `<span class="bc-col"><i style="--h:${h};transition-delay:${i * 55}ms;"></i><small>${days[i]}</small></span>`)
        .join('')}</div>`;
      const replay = () => {
        box.classList.add('is-zero');
        void box.offsetWidth;
        setTimeout(() => box.classList.remove('is-zero'), 90);
      };
      box.addEventListener('click', replay);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(box);
      triggerDemo = replay;
      break;
    }

    case 'donut-ring-sweep': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'dn-chart';
      box.setAttribute('aria-label', 'Replay donut ring chart');
      box.innerHTML = '<svg viewBox="0 0 64 64"><circle class="dnc-s dnc-1" pathLength="100" cx="32" cy="32" r="22"/><circle class="dnc-s dnc-2" pathLength="100" cx="32" cy="32" r="22"/><circle class="dnc-s dnc-3" pathLength="100" cx="32" cy="32" r="22"/></svg><span class="dnc-lbl">100%</span>';
      const replay = () => {
        box.classList.add('is-reset');
        void box.offsetWidth;
        setTimeout(() => box.classList.remove('is-reset'), 60);
      };
      box.addEventListener('click', replay);
      wrap.append(box);
      triggerDemo = replay;
      break;
    }

    case 'sparkline-draw': {
      const f = document.createElement('div');
      f.className = 'lp-frame spk-frame';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Replay sparkline draw');
      f.innerHTML = '<svg viewBox="0 0 180 76" aria-hidden="true"><path class="spk-area" d="M10 62 L40 48 L70 54 L102 32 L134 38 L166 16 L166 70 L10 70 Z"/><polyline class="spk-line" pathLength="1" points="10,62 40,48 70,54 102,32 134,38 166,16"/><circle class="spk-dot" cx="166" cy="16" r="5"/></svg><span class="spk-tag">+24%</span>';
      const replay = () => {
        f.classList.add('is-reset');
        void f.offsetWidth;
        setTimeout(() => f.classList.remove('is-reset'), 55);
      };
      f.addEventListener('click', replay);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(f);
      triggerDemo = replay;
      break;
    }

    case 'kpi-delta-tick': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kpi-card';
      const states = [
        ['1,248', '+12%', 'up'],
        ['1,690', '+35%', 'up'],
        ['1,104', '-8%', 'down'],
      ];
      let ki = 0;
      btn.innerHTML = '<span class="kpi-val">1,248</span><span class="kpi-pill is-up">+12%</span>';
      const val = btn.querySelector('.kpi-val');
      const pill = btn.querySelector('.kpi-pill');
      const swap = () => {
        ki = (ki + 1) % states.length;
        const [v, d, dir] = states[ki];
        val.classList.add('is-swap');
        setTimeout(() => {
          val.textContent = v;
          pill.textContent = d;
          pill.className = `kpi-pill is-${dir}`;
          val.classList.remove('is-swap');
          pulseClass(pill, 'is-hop', 360);
        }, 120);
      };
      btn.addEventListener('click', swap);
      wrap.append(btn);
      triggerDemo = swap;
      break;
    }

    case 'progress-meter-gauge': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'pmg-wrap';
      box.setAttribute('aria-label', 'Cycle gauge score');
      const scores = [78, 94, 42];
      let si = 0;
      box.innerHTML = '<svg class="pmg-svg" viewBox="0 0 120 72"><path class="pmg-bg" pathLength="100" d="M14 60 A46 46 0 0 1 106 60"/><path class="pmg-fg" pathLength="100" d="M14 60 A46 46 0 0 1 106 60"/></svg><i class="pmg-needle"></i><span class="pmg-score">78</span>';
      const fg = box.querySelector('.pmg-fg');
      const needle = box.querySelector('.pmg-needle');
      const sc = box.querySelector('.pmg-score');
      const setScore = (v) => {
        fg.style.strokeDashoffset = String(100 - v);
        needle.style.transform = `translateX(-50%) rotate(${Math.round(-90 + (v / 100) * 180)}deg)`;
        sc.textContent = String(v);
      };
      setScore(78);
      const next = () => { si = (si + 1) % scores.length; setScore(scores[si]); };
      box.addEventListener('click', next);
      wrap.append(box);
      triggerDemo = next;
      break;
    }

    case 'heatmap-wave': {
      const box = document.createElement('div');
      box.className = 'hm-grid';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Replay heatmap wave');
      const levels = [1, 2, 0, 3, 2, 1, 3, 2, 3, 1, 2, 3, 0, 2, 0, 1, 2, 2, 3, 1, 2];
      box.innerHTML = levels
        .map((lv, i) => `<i data-lv="${lv}" style="transition-delay:${(i % 7) * 38 + Math.floor(i / 7) * 34}ms;"></i>`)
        .join('');
      const replay = () => {
        box.classList.add('is-dim');
        void box.offsetWidth;
        setTimeout(() => box.classList.remove('is-dim'), 110);
      };
      box.addEventListener('click', replay);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(box);
      triggerDemo = replay;
      break;
    }

    // ── FORMS & INPUTS (+6 → 6) ────────────────────────────────────────────
    case 'floating-label-input': {
      const fid = uid('fl');
      const box = document.createElement('div');
      box.className = 'fl-field';
      box.innerHTML = `<input id="${fid}" class="fl-inp" type="text" placeholder=" " autocomplete="off"><label for="${fid}" class="fl-lbl">Your name</label>`;
      const inp = box.querySelector('input');
      wrap.append(box);
      triggerDemo = () => {
        if (inp.value && document.activeElement === inp) return;
        inp.value = 'Maya';
        box.classList.add('is-demo');
        setTimeout(() => { inp.value = ''; box.classList.remove('is-demo'); }, 1050);
      };
      break;
    }

    case 'password-peek-toggle': {
      const pid = uid('pw');
      const box = document.createElement('div');
      box.className = 'pw-field';
      box.innerHTML = `<label for="${pid}" class="sr-only">Password</label><input id="${pid}" class="pw-inp" type="password" value="craft123" autocomplete="off"><button type="button" class="pw-btn" aria-pressed="false" aria-label="Show password">👁</button>`;
      const inp = box.querySelector('input');
      const btn = box.querySelector('button');
      const toggle = (force) => {
        const show = typeof force === 'boolean' ? force : inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        btn.setAttribute('aria-pressed', String(show));
        btn.classList.toggle('is-open', show);
      };
      btn.addEventListener('click', () => toggle());
      wrap.append(box);
      triggerDemo = () => { toggle(true); setTimeout(() => toggle(false), 950); };
      break;
    }

    case 'otp-code-advance': {
      const row = document.createElement('div');
      row.className = 'otp-row';
      const boxes = Array.from({ length: 4 }, (_, i) => {
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.inputMode = 'numeric';
        inp.maxLength = 1;
        inp.className = 'otp-box';
        inp.setAttribute('aria-label', `Code digit ${i + 1}`);
        inp.addEventListener('input', () => {
          inp.value = inp.value.replace(/\D/g, '').slice(0, 1);
          if (inp.value) {
            pulseClass(inp, 'is-pop', 260);
            if (i < 3) boxes[i + 1].focus();
          }
        });
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace' && !inp.value && i > 0) boxes[i - 1].focus();
        });
        row.append(inp);
        return inp;
      });
      wrap.append(row);
      triggerDemo = () => {
        if (row.contains(document.activeElement)) return;
        const code = ['4', '8', '2', '9'];
        boxes.forEach((b) => { b.value = ''; b.classList.remove('is-focus'); });
        code.forEach((d, i) => {
          setTimeout(() => {
            boxes.forEach((x, k) => x.classList.toggle('is-focus', k === i));
            boxes[i].value = d;
            pulseClass(boxes[i], 'is-pop', 260);
          }, i * 160);
        });
        setTimeout(() => boxes.forEach((b) => { b.value = ''; b.classList.remove('is-focus'); }), 1150);
      };
      break;
    }

    case 'tag-chip-pop': {
      const box = document.createElement('div');
      box.className = 'tc-wrap';
      const chipsRow = document.createElement('div');
      chipsRow.className = 'tc-list';
      const pool = ['UI', 'Motion', 'Web', 'SVG'];
      let idx = 2;
      const addChip = (label) => {
        const chip = document.createElement('span');
        chip.className = 'tc-chip is-enter';
        chip.innerHTML = `${label}<button type="button" aria-label="Remove ${label}">×</button>`;
        chip.querySelector('button').addEventListener('click', () => {
          chip.classList.add('is-exit');
          setTimeout(() => chip.remove(), 190);
        });
        chipsRow.append(chip);
        requestAnimationFrame(() => chip.classList.remove('is-enter'));
      };
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'tc-add';
      addBtn.textContent = '+ Tag';
      addBtn.addEventListener('click', () => {
        if (chipsRow.children.length >= 3) chipsRow.firstElementChild.remove();
        addChip(pool[idx % pool.length]);
        idx++;
      });
      box.append(chipsRow, addBtn);
      addChip('UI');
      addChip('Web');
      wrap.append(box);
      triggerDemo = () => {
        if (chipsRow.children.length >= 3) {
          const first = chipsRow.firstElementChild;
          first.classList.add('is-exit');
          setTimeout(() => first.remove(), 190);
        }
        addChip(pool[idx % pool.length]);
        idx++;
      };
      break;
    }

    case 'range-value-bubble': {
      const box = document.createElement('div');
      box.className = 'rvb-wrap';
      const rid = uid('rvb');
      box.innerHTML = `<span class="rvb-bubble">60%</span><label for="${rid}" class="sr-only">Value slider</label><input id="${rid}" class="rvb-inp" type="range" min="0" max="100" value="60">`;
      const bub = box.querySelector('.rvb-bubble');
      const inp = box.querySelector('.rvb-inp');
      let last = 60;
      const sync = (v) => {
        const lean = Math.max(-10, Math.min(10, (v - last) * 1.4));
        last = v;
        bub.textContent = `${v}%`;
        bub.style.left = `calc(${v}% * 0.88 + 6%)`;
        bub.style.transform = `translateX(-50%) rotate(${lean.toFixed(1)}deg)`;
        setTimeout(() => { bub.style.transform = 'translateX(-50%) rotate(0deg)'; }, 140);
      };
      sync(60);
      inp.addEventListener('input', () => sync(Number(inp.value)));
      wrap.append(box);
      triggerDemo = () => {
        inp.value = '88'; sync(88);
        setTimeout(() => { inp.value = '28'; sync(28); }, 360);
        setTimeout(() => { inp.value = '60'; sync(60); }, 760);
      };
      break;
    }

    case 'validation-check': {
      const box = document.createElement('div');
      box.className = 'vc-wrap';
      const vid = uid('vc');
      box.innerHTML = `<label for="${vid}" class="sr-only">Email check</label><div class="vc-field"><input id="${vid}" class="vc-inp" type="email" value="hi@uiimpro.dev" autocomplete="off"><span class="vc-ico" aria-hidden="true">✓</span></div><div class="vc-btns"><button type="button" data-s="ok">Valid</button><button type="button" data-s="err">Error</button></div>`;
      const field = box.querySelector('.vc-field');
      const ico = box.querySelector('.vc-ico');
      const inp = box.querySelector('.vc-inp');
      const setState = (s) => {
        field.classList.remove('is-ok', 'is-err');
        if (s === 'ok') {
          inp.value = 'hi@uiimpro.dev';
          ico.textContent = '✓';
          field.classList.add('is-ok');
        } else {
          inp.value = 'not-an-email';
          ico.textContent = '!';
          void field.offsetWidth;
          field.classList.add('is-err');
        }
      };
      field.classList.add('is-ok');
      box.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => setState(b.dataset.s)));
      wrap.append(box);
      triggerDemo = () => { setState('err'); setTimeout(() => setState('ok'), 860); };
      break;
    }

    // ── LAYOUT, LISTS & FEEDBACK (+6 → 6) ──────────────────────────────────
    case 'smooth-accordion': {
      const box = document.createElement('div');
      box.className = 'acc-box';
      box.innerHTML = '<button type="button" class="acc-head" aria-expanded="false"><span>How fast is it?</span><span class="acc-plus" aria-hidden="true">+</span></button><div class="acc-panel"><div class="acc-inner">Pure CSS grid rows — smooth 60fps with zero height jump.</div></div>';
      const head = box.querySelector('.acc-head');
      const toggle = (force) => {
        const open = typeof force === 'boolean' ? force : !box.classList.contains('is-open');
        box.classList.toggle('is-open', open);
        head.setAttribute('aria-expanded', String(open));
      };
      head.addEventListener('click', () => toggle());
      wrap.append(box);
      triggerDemo = () => { toggle(true); setTimeout(() => toggle(false), 1020); };
      break;
    }

    case 'toast-slide-stack': {
      const f = document.createElement('div');
      f.className = 'lp-frame ts-frame';
      f.innerHTML = '<button type="button" class="ts-trigger">Show toast</button><div class="ts-stack" aria-live="polite"></div>';
      const stack = f.querySelector('.ts-stack');
      const msgs = ['Saved ✓', 'Link copied', 'Sent!'];
      let mi = 0;
      const push = () => {
        while (stack.children.length >= 2) stack.firstElementChild.remove();
        const t = document.createElement('div');
        t.className = 'ts-pill is-in';
        t.textContent = msgs[mi % msgs.length];
        mi++;
        stack.append(t);
        requestAnimationFrame(() => t.classList.remove('is-in'));
        setTimeout(() => t.remove(), 1450);
      };
      f.querySelector('.ts-trigger').addEventListener('click', push);
      wrap.append(f);
      triggerDemo = push;
      break;
    }

    case 'list-item-slide-in': {
      const box = document.createElement('div');
      box.className = 'li-list';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Replay list slide-in');
      box.innerHTML = ['Inbox ready', '3 notes added', 'Design exported']
        .map((t, i) => `<div class="li-row" style="transition-delay:${i * 65}ms;"><span></span>${t}</div>`)
        .join('');
      const replay = () => {
        box.classList.add('is-reset');
        void box.offsetWidth;
        setTimeout(() => box.classList.remove('is-reset'), 70);
      };
      box.addEventListener('click', replay);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(box);
      triggerDemo = replay;
      break;
    }

    case 'grid-filter-reflow': {
      const box = document.createElement('div');
      box.className = 'gf-wrap';
      const tags = [['all', 'All'], ['warm', 'Warm'], ['cool', 'Cool']];
      const tiles = ['warm', 'cool', 'warm', 'cool', 'cool', 'warm'];
      box.innerHTML = `<div class="gf-tabs">${tags
        .map(([k, l], i) => `<button type="button" data-k="${k}" aria-pressed="${i === 0}">${l}</button>`)
        .join('')}</div><div class="gf-grid">${tiles
        .map((k) => `<i class="gf-tile gf-${k}" data-k="${k}"></i>`)
        .join('')}</div>`;
      const btns = [...box.querySelectorAll('.gf-tabs button')];
      const cells = [...box.querySelectorAll('.gf-tile')];
      let cur = 0;
      const apply = (i) => {
        cur = i;
        const k = btns[i].dataset.k;
        btns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
        cells.forEach((c) => c.classList.toggle('is-dim', k !== 'all' && c.dataset.k !== k));
      };
      btns.forEach((b, i) => b.addEventListener('click', () => apply(i)));
      wrap.append(box);
      triggerDemo = () => apply((cur + 1) % btns.length);
      break;
    }

    case 'swipe-to-dismiss': {
      const box = document.createElement('div');
      box.className = 'sw-track';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Swipe row to dismiss');
      box.innerHTML = '<div class="sw-bg">Delete</div><div class="sw-row"><span>New message</span><small>← Swipe</small></div>';
      const run = () => {
        if (box.classList.contains('is-gone')) return;
        box.classList.add('is-swiped');
        setTimeout(() => {
          box.classList.add('is-gone');
          setTimeout(() => box.classList.remove('is-swiped', 'is-gone'), 680);
        }, 380);
      };
      box.addEventListener('click', run);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(); } });
      wrap.append(box);
      triggerDemo = run;
      break;
    }

    case 'notification-banner': {
      const f = document.createElement('div');
      f.className = 'lp-frame nb-frame';
      f.innerHTML = '<div class="nb-bar"><span>New version live!</span><button type="button" class="nb-x" aria-label="Dismiss">×</button></div><button type="button" class="nb-btn">Show banner</button>';
      const toggle = (on) => f.classList.toggle('is-open', on);
      f.querySelector('.nb-btn').addEventListener('click', () => toggle(true));
      f.querySelector('.nb-x').addEventListener('click', () => toggle(false));
      wrap.append(f);
      triggerDemo = () => { toggle(true); setTimeout(() => toggle(false), 1020); };
      break;
    }

    default: {
      triggerDemo = buildPack2SpecimenControl(anim, wrap, helpers);
      break;
    }
  }

  return triggerDemo;
}