// Builds interactive specimen demos for Pack 2; delegates Pack 3A–3D & Pack 4 by ID.
import { buildPack3ADemo } from './specimen-pack3a.js';
import { buildPack3BDemo } from './specimen-pack3b.js';
import { buildPack3CDemo } from './specimen-pack3c.js';
import { buildPack3DDemo } from './specimen-pack3d.js';
import { buildPack4Demo } from './specimen-pack4.js';
import { buildPack5ADemo } from './specimen-pack5a.js';
import { buildPack5BDemo } from './specimen-pack5b.js';

export function buildPack2SpecimenControl(anim, wrap, helpers) {
  const { uid, reduced, finePtr, pulseClass } = helpers;
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 03 TXT: TEXT & TYPOGRAPHY (+3 → 12) ────────────────────────────────
    case 'glitch-text': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p2-glitch';
      btn.dataset.text = 'SIGNAL';
      btn.textContent = 'SIGNAL';
      btn.setAttribute('aria-label', 'Trigger glitch text');
      const fire = () => pulseClass(btn, 'is-on', 520);
      btn.addEventListener('click', fire);
      btn.addEventListener('pointerenter', () => { if (finePtr()) fire(); });
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }

    case 'circular-text-spin': {
      const pid = uid('ct');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p2-circ';
      btn.setAttribute('aria-label', 'Reverse circular text spin');
      btn.innerHTML = `<svg viewBox="0 0 110 110" aria-hidden="true"><defs><path id="${pid}" d="M55,55 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><text><textPath href="#${pid}" startOffset="0%">UI IMPRO · LIVE SPECIMEN · MOTION · </textPath></text></svg><span class="p2-circ-dot" aria-hidden="true">↗</span>`;
      const flip = () => btn.classList.toggle('is-rev');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-boost', 850);
      break;
    }

    case 'sliding-digit-roll': {
      const values = ['048', '168', '920', '305'];
      let vi = 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p2-odo';
      btn.setAttribute('aria-label', 'Roll sliding digits');
      const reels = [0, 1, 2].map(() => {
        const win = document.createElement('span');
        win.className = 'p2-odo-win';
        const strip = document.createElement('span');
        strip.className = 'p2-odo-strip';
        strip.innerHTML = Array.from({ length: 10 }, (_, d) => `<i>${d}</i>`).join('');
        win.append(strip);
        btn.append(win);
        return strip;
      });
      const setVal = (str) => {
        reels.forEach((strip, idx) => {
          const d = Number(str[idx] || 0);
          strip.style.transitionDelay = `${idx * 55}ms`;
          strip.style.transform = `translateY(${-d * 30}px)`;
        });
      };
      setVal(values[0]);
      const next = () => {
        vi = (vi + 1) % values.length;
        setVal(values[vi]);
      };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }

    // ── 04 SCR: SCROLL & PARALLAX (+3 → 12) ────────────────────────────────
    case 'shrinking-sticky-header': {
      const f = document.createElement('div');
      f.className = 'lp-frame p2-ssh-frame';
      const sid = uid('ssh');
      f.innerHTML = `<div class="p2-ssh-bar"><strong>UI</strong><span>Docs</span></div><div class="p2-ssh-body"><i></i><i style="width:74%"></i><i style="width:58%"></i></div><label for="${sid}" class="sr-only">Scroll header</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="0">`;
      const inp = f.querySelector('.p2-range');
      const body = f.querySelector('.p2-ssh-body');
      const setP = (v) => {
        f.classList.toggle('is-slim', v > 28);
        body.style.transform = `translateY(${-Math.round((v / 100) * 26)}px)`;
      };
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => {
        inp.value = '80'; setP(80);
        setTimeout(() => { inp.value = '0'; setP(0); }, 980);
      };
      break;
    }

    case 'sticky-section-index': {
      const f = document.createElement('div');
      f.className = 'lp-frame p2-ssi-frame';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Step active chapter index');
      f.innerHTML = '<div class="p2-ssi-nav"><i class="p2-ssi-dot"></i><span>01</span><span>02</span><span>03</span></div><div class="p2-ssi-pages"><div class="p2-ssi-card is-on">Intro</div><div class="p2-ssi-card">Motion</div><div class="p2-ssi-card">Specs</div></div>';
      const dot = f.querySelector('.p2-ssi-dot');
      const cards = [...f.querySelectorAll('.p2-ssi-card')];
      let idx = 0;
      const setIdx = (i) => {
        idx = i % 3;
        dot.style.transform = `translateY(${idx * 22}px)`;
        cards.forEach((c, k) => c.classList.toggle('is-on', k === idx));
      };
      const step = () => setIdx(idx + 1);
      f.addEventListener('click', step);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); step(); } });
      setIdx(0);
      wrap.append(f);
      triggerDemo = step;
      break;
    }

    case 'hero-zoom-parallax': {
      const f = document.createElement('div');
      f.className = 'lp-frame p2-hzp-frame';
      const sid = uid('hzp');
      f.innerHTML = `<span class="p2-hzp-side p2-hzp-l">FAST</span><div class="p2-hzp-box"><span>HERO</span></div><span class="p2-hzp-side p2-hzp-r">CRISP</span><label for="${sid}" class="sr-only">Zoom hero frame</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="0">`;
      const inp = f.querySelector('.p2-range');
      const box = f.querySelector('.p2-hzp-box');
      const left = f.querySelector('.p2-hzp-l');
      const right = f.querySelector('.p2-hzp-r');
      const setP = (v) => {
        const t = v / 100;
        box.style.transform = `scale(${(0.72 + t * 0.42).toFixed(3)})`;
        left.style.transform = `translateX(${-Math.round(t * 28)}px)`;
        right.style.transform = `translateX(${Math.round(t * 28)}px)`;
        left.style.opacity = String((1 - t * 0.85).toFixed(2));
        right.style.opacity = String((1 - t * 0.85).toFixed(2));
      };
      inp.addEventListener('input', () => setP(Number(inp.value)));
      setP(0);
      wrap.append(f);
      triggerDemo = () => {
        inp.value = '100'; setP(100);
        setTimeout(() => { inp.value = '0'; setP(0); }, 980);
      };
      break;
    }

    // ── 05 TRN: PAGE & OVERLAY TRANSITIONS (+3 → 9) ────────────────────────
    case 'morphing-popover': {
      const f = document.createElement('div');
      f.className = 'lp-frame p2-mp-frame';
      f.innerHTML = '<button type="button" class="p2-mp-btn">+ Note</button><div class="p2-mp-pop"><div class="p2-mp-head"><strong>Quick note</strong><button type="button" class="p2-mp-x" aria-label="Close note">×</button></div><p>Saved right where you clicked.</p></div>';
      const setOpen = (on) => f.classList.toggle('is-open', on);
      f.querySelector('.p2-mp-btn').addEventListener('click', () => setOpen(true));
      f.querySelector('.p2-mp-x').addEventListener('click', () => setOpen(false));
      wrap.append(f);
      triggerDemo = () => { setOpen(true); setTimeout(() => setOpen(false), 1020); };
      break;
    }

    case 'bottom-drag-sheet': {
      const f = document.createElement('div');
      f.className = 'lp-frame p2-bds-frame';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle bottom drag sheet');
      f.innerHTML = '<div class="p2-bds-bg"><span>Tap for sheet</span></div><div class="p2-bds-sheet"><i class="p2-bds-grab"></i><strong>Share link</strong><small>Ready to paste</small></div>';
      const toggle = (force) => f.classList.toggle('is-open', typeof force === 'boolean' ? force : !f.classList.contains('is-open'));
      f.addEventListener('click', () => toggle());
      f.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') toggle(false);
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
      wrap.append(f);
      triggerDemo = () => { toggle(true); setTimeout(() => toggle(false), 980); };
      break;
    }

    case 'genie-minimize': {
      const f = document.createElement('div');
      f.className = 'lp-frame p2-gen-frame';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Minimize and restore window');
      f.innerHTML = '<div class="p2-gen-win"><span class="p2-gen-dots"><i></i><i></i></span><strong>Preview</strong></div><div class="p2-gen-dock"><span></span><span class="is-app"></span><span></span></div>';
      const toggle = (force) => f.classList.toggle('is-min', typeof force === 'boolean' ? force : !f.classList.contains('is-min'));
      f.addEventListener('click', () => toggle());
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(f);
      triggerDemo = () => { toggle(true); setTimeout(() => toggle(false), 820); };
      break;
    }

    // ── 06 CUR: CURSOR & POINTER FX (+3 → 9) ───────────────────────────────
    case 'glare-foil-card': {
      const card = document.createElement('div');
      card.className = 'p2-glare';
      card.innerHTML = '<span class="p2-glare-top">PASS · 142</span><strong>FOIL</strong><i class="p2-glare-sheen" aria-hidden="true"></i>';
      const move = (px, py) => {
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(420px) rotateX(${((0.5 - py) * 18).toFixed(1)}deg) rotateY(${((px - 0.5) * 20).toFixed(1)}deg)`;
      };
      card.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = card.getBoundingClientRect();
        move((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
        card.style.setProperty('--gx', '30%');
        card.style.setProperty('--gy', '25%');
      });
      wrap.append(card);
      triggerDemo = () => {
        card.classList.add('is-demo');
        move(0.78, 0.24);
        setTimeout(() => { card.classList.remove('is-demo'); card.style.transform = ''; }, 820);
      };
      break;
    }

    case 'dock-magnification': {
      const dock = document.createElement('div');
      dock.className = 'p2-dock';
      const items = [
        ['A', '#141414'],
        ['B', '#ef4423'],
        ['C', '#2a67ee'],
        ['D', '#1b7847'],
        ['E', '#c2316b'],
      ].map(([lbl, bg]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'p2-dock-ico';
        b.textContent = lbl;
        b.style.background = bg;
        b.setAttribute('aria-label', `Dock item ${lbl}`);
        dock.append(b);
        return b;
      });
      const focusIdx = (idx) => {
        items.forEach((it, i) => {
          const dist = Math.abs(i - idx);
          const scale = idx < 0 ? 1 : Math.max(1, 1.46 - dist * 0.24);
          const lift = idx < 0 ? 0 : Math.max(0, 10 - dist * 5);
          it.style.transform = `translateY(${-lift}px) scale(${scale.toFixed(2)})`;
        });
      };
      dock.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = dock.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(0.99, (e.clientX - r.left) / r.width));
        focusIdx(ratio * (items.length - 1));
      });
      dock.addEventListener('pointerleave', () => focusIdx(-1));
      wrap.append(dock);
      let di = 0;
      triggerDemo = () => {
        focusIdx(di % items.length);
        di++;
        setTimeout(() => focusIdx(-1), 680);
      };
      break;
    }

    case 'magnetic-text-repel': {
      const row = document.createElement('div');
      row.className = 'p2-repel';
      row.setAttribute('role', 'button');
      row.setAttribute('tabindex', '0');
      row.setAttribute('aria-label', 'Scatter letters gently');
      const word = 'SCATTER';
      const spans = [...word].map((ch) => {
        const s = document.createElement('span');
        s.textContent = ch;
        row.append(s);
        return s;
      });
      const scatter = (cx) => {
        spans.forEach((s, i) => {
          const dx = i < cx ? -6 - (cx - i) * 2 : i > cx ? 6 + (i - cx) * 2 : 0;
          const dy = (i % 2 === 0 ? -1 : 1) * (i === Math.round(cx) ? 10 : 5);
          s.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 1.1}deg)`;
        });
      };
      const reset = () => spans.forEach((s) => { s.style.transform = ''; });
      row.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = row.getBoundingClientRect();
        scatter(((e.clientX - r.left) / r.width) * (spans.length - 1));
      });
      row.addEventListener('pointerleave', reset);
      row.addEventListener('click', () => { scatter(3); setTimeout(reset, 640); });
      wrap.append(row);
      triggerDemo = () => { scatter(3); setTimeout(reset, 760); };
      break;
    }

    // ── 07 IMG: IMAGE & MEDIA REVEALS (+3 → 9) ─────────────────────────────
    case 'shutter-slats-reveal': {
      const f = document.createElement('div');
      f.className = 'lp-frame p2-slat-frame';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle shutter slats reveal');
      f.innerHTML = `<div class="p2-slat-art"><span>OPEN</span></div><div class="p2-slats">${Array.from({ length: 5 }, (_, i) => `<i style="transition-delay:${i * 55}ms"></i>`).join('')}</div>`;
      const toggle = () => f.classList.toggle('is-open');
      f.addEventListener('click', toggle);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(f);
      triggerDemo = () => { f.classList.add('is-open'); setTimeout(() => f.classList.remove('is-open'), 1020); };
      break;
    }

    case 'photo-tilt-stack': {
      const box = document.createElement('div');
      box.className = 'p2-pol';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Fan polaroid photo stack');
      box.innerHTML = '<figure class="p2-pol-c p2-pol-1"><i style="background:#c7e2e7"></i><span>01</span></figure><figure class="p2-pol-c p2-pol-2"><i style="background:#edde91"></i><span>02</span></figure><figure class="p2-pol-c p2-pol-3"><i style="background:#ef4423"></i><span>03</span></figure>';
      const toggle = () => box.classList.toggle('is-fan');
      box.addEventListener('click', toggle);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-fan', 960);
      break;
    }

    case 'film-strip-scrub': {
      const f = document.createElement('div');
      f.className = 'lp-frame p2-film-frame';
      const sid = uid('flm');
      const cols = ['#ef4423', '#2a67ee', '#1b7847', '#eab01e', '#c2316b'];
      f.innerHTML = `<div class="p2-film-track">${cols.map((c, i) => `<span style="background:${c}">0${i + 1}</span>`).join('')}</div><label for="${sid}" class="sr-only">Scrub film strip</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="0">`;
      const track = f.querySelector('.p2-film-track');
      const inp = f.querySelector('.p2-range');
      const setP = (v) => { track.style.transform = `translateX(${-Math.round((v / 100) * 168)}px)`; };
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => {
        inp.value = '88'; setP(88);
        setTimeout(() => { inp.value = '0'; setP(0); }, 980);
      };
      break;
    }

    // ── 08 LDR: LOADERS & PROGRESS (+3 → 9) ────────────────────────────────
    case 'morphing-gooey-dots': {
      const fid = uid('goo');
      wrap.innerHTML = `<div class="p2-goo" role="status" aria-label="Loading"><svg width="0" height="0" aria-hidden="true"><defs><filter id="${fid}"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur"/><feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter></defs></svg><div class="p2-goo-stage" style="filter:url(#${fid})"><i class="p2-goo-a"></i><i class="p2-goo-b"></i></div></div>`;
      break;
    }

    case 'shimmer-text-sweep': {
      wrap.innerHTML = '<div class="p2-shim-pill"><span>Preparing preview…</span></div>';
      break;
    }

    case 'segmented-upload-bar': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'p2-segbar';
      box.setAttribute('aria-label', 'Replay segmented upload progress');
      box.innerHTML = `<div class="p2-segbar-row">${Array.from({ length: 8 }, () => '<i></i>').join('')}</div><span class="p2-segbar-lbl">Uploading…</span>`;
      const bars = [...box.querySelectorAll('i')];
      const lbl = box.querySelector('.p2-segbar-lbl');
      let timer = null;
      const run = () => {
        clearInterval(timer);
        bars.forEach((b) => b.classList.remove('is-on'));
        lbl.textContent = 'Uploading…';
        box.classList.remove('is-done');
        let n = 0;
        timer = setInterval(() => {
          if (n < bars.length) {
            bars[n].classList.add('is-on');
            n++;
          } else {
            clearInterval(timer);
            lbl.textContent = 'Done ✓';
            box.classList.add('is-done');
          }
        }, 110);
      };
      box.addEventListener('click', run);
      bars.slice(0, 5).forEach((b) => b.classList.add('is-on'));
      wrap.append(box);
      triggerDemo = run;
      break;
    }

    // ── 09 SVG: SVG & PATH DRAWING (+3 → 9) ────────────────────────────────
    case 'animated-connection-beam': {
      wrap.innerHTML = '<div class="p2-beam"><span class="p2-beam-node">IN</span><svg viewBox="0 0 104 42" aria-hidden="true"><path class="p2-beam-base" d="M2 21 C34 4, 70 38, 102 21"/><path class="p2-beam-go" pathLength="1" d="M2 21 C34 4, 70 38, 102 21"/></svg><span class="p2-beam-node is-accent">UI</span></div>';
      break;
    }

    case 'orbiting-circles': {
      wrap.innerHTML = '<div class="p2-orb" role="img" aria-label="Orbiting badges around a central hub"><svg class="p2-orb-ring" viewBox="0 0 108 108" aria-hidden="true"><circle cx="54" cy="54" r="24"/><circle cx="54" cy="54" r="44"/></svg><span class="p2-orb-hub">UI</span><i class="p2-orb-track p2-orb-t1"><b></b></i><i class="p2-orb-track p2-orb-t2"><b></b></i></div>';
      break;
    }

    case 'voice-waveform': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p2-voice';
      btn.setAttribute('aria-pressed', 'true');
      btn.setAttribute('aria-label', 'Toggle live voice waveform');
      btn.innerHTML = '<svg viewBox="0 0 140 44" aria-hidden="true"><path class="p2-voice-p" d="M6 22 Q20 6 34 22 T62 22 T90 22 T118 22 T134 22"/></svg><span>Live</span>';
      const lbl = btn.querySelector('span');
      const toggle = () => {
        const live = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(live));
        btn.classList.toggle('is-muted', !live);
        lbl.textContent = live ? 'Live' : 'Idle';
      };
      btn.addEventListener('click', toggle);
      wrap.append(btn);
      triggerDemo = toggle;
      break;
    }

    // ── 10 3D: 3D & PERSPECTIVE (+3 → 9) ───────────────────────────────────
    case 'wireframe-globe-spin': {
      const box = document.createElement('div');
      box.className = 'p2-globe';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Pause or spin wireframe globe');
      box.innerHTML = '<div class="p2-globe-sphere"><i class="p2-m p2-m1"></i><i class="p2-m p2-m2"></i><i class="p2-m p2-m3"></i><i class="p2-eq"></i></div>';
      const toggle = () => box.classList.toggle('is-paused');
      box.addEventListener('click', toggle);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-fast', 900);
      break;
    }

    case 'folder-float-fan': {
      const box = document.createElement('div');
      box.className = 'p2-fold';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Open paper folder');
      box.innerHTML = '<div class="p2-fold-back"></div><span class="p2-fold-doc p2-fd1"></span><span class="p2-fold-doc p2-fd2"></span><span class="p2-fold-doc p2-fd3"></span><div class="p2-fold-front"><span>Specs</span></div>';
      const toggle = () => box.classList.toggle('is-open');
      box.addEventListener('click', toggle);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-open', 980);
      break;
    }

    case 'accordion-fold-card': {
      const box = document.createElement('div');
      box.className = 'p2-ori';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Unfold accordion brochure');
      box.innerHTML = '<div class="p2-ori-p p2-ori-l">01</div><div class="p2-ori-p p2-ori-c">02</div><div class="p2-ori-p p2-ori-r">03</div>';
      const toggle = () => box.classList.toggle('is-flat');
      box.addEventListener('click', toggle);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-flat', 980);
      break;
    }

    // ── 11 FX: AMBIENT & BACKGROUND FX (+3 → 9) ────────────────────────────
    case 'meteor-shower': {
      wrap.innerHTML = '<div class="lp-frame p2-met"><i style="left:22%;animation-delay:0s"></i><i style="left:58%;animation-delay:-1.1s"></i><i style="left:82%;animation-delay:-2.1s"></i><span>Night sky</span></div>';
      break;
    }

    case 'lamp-light-header': {
      wrap.innerHTML = '<div class="lp-frame p2-lamp"><i class="p2-lamp-cone"></i><i class="p2-lamp-bar"></i><span>Spotlight</span></div>';
      break;
    }

    case 'twinkling-sparkles': {
      wrap.innerHTML = '<div class="p2-spk"><i style="left:8%;top:8%;animation-delay:0s">✦</i><i style="right:10%;top:2%;animation-delay:0.45s">✦</i><i style="left:18%;bottom:4%;animation-delay:0.9s">✦</i><i style="right:18%;bottom:8%;animation-delay:1.35s">✦</i><strong>Sparkle</strong></div>';
      break;
    }

    // ── 12 DATA: CHARTS & DATA VIZ (+3 → 9) ────────────────────────────────
    case 'stacked-segment-bar': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'p2-ssb';
      box.setAttribute('aria-label', 'Switch stacked segment data');
      const sets = [
        [46, 32, 22],
        [24, 48, 28],
        [62, 18, 20],
      ];
      let si = 0;
      box.innerHTML = '<div class="p2-ssb-track"><i class="s1"></i><i class="s2"></i><i class="s3"></i></div><div class="p2-ssb-leg"><span></span><span></span><span></span></div>';
      const segs = [...box.querySelectorAll('.p2-ssb-track i')];
      const legs = [...box.querySelectorAll('.p2-ssb-leg span')];
      const paint = () => {
        const d = sets[si];
        segs.forEach((el, k) => { el.style.width = `${d[k]}%`; });
        legs.forEach((el, k) => { el.textContent = `${['Web', 'App', 'API'][k]} ${d[k]}%`; });
      };
      paint();
      const next = () => { si = (si + 1) % sets.length; paint(); };
      box.addEventListener('click', next);
      wrap.append(box);
      triggerDemo = next;
      break;
    }

    case 'funnel-drop-off': {
      const box = document.createElement('div');
      box.className = 'p2-fun';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Replay funnel bars');
      const rows = [['Visit', '100%', 1, '#141414'], ['Try', '68%', 0.68, '#2a67ee'], ['Copy', '41%', 0.41, '#ef4423']];
      box.innerHTML = rows.map(([l, p, w, c], i) => `<div class="p2-fun-row"><small>${l}</small><div class="p2-fun-bar"><i style="--w:${w};background:${c};transition-delay:${i * 70}ms"></i></div><span>${p}</span></div>`).join('');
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

    case 'radial-multi-ring': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p2-rmr';
      btn.setAttribute('aria-label', 'Replay multi-ring chart');
      btn.innerHTML = '<svg viewBox="0 0 88 88"><circle class="rbg" cx="44" cy="44" r="34"/><circle class="rbg" cx="44" cy="44" r="24"/><circle class="rbg" cx="44" cy="44" r="14"/><circle class="rfg r1" pathLength="100" cx="44" cy="44" r="34"/><circle class="rfg r2" pathLength="100" cx="44" cy="44" r="24"/><circle class="rfg r3" pathLength="100" cx="44" cy="44" r="14"/></svg>';
      const replay = () => {
        btn.classList.add('is-reset');
        void btn.offsetWidth;
        setTimeout(() => btn.classList.remove('is-reset'), 70);
      };
      btn.addEventListener('click', replay);
      wrap.append(btn);
      triggerDemo = replay;
      break;
    }

    // ── 13 FRM: FORMS & INPUTS (+3 → 9) ────────────────────────────────────
    case 'copy-command-pill': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p2-cmd';
      const copySvg = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.6"/><path d="M10.5 5.5V3.9A1.4 1.4 0 0 0 9.1 2.5H3.9A1.4 1.4 0 0 0 2.5 3.9v5.2a1.4 1.4 0 0 0 1.4 1.4h1.6"/></svg>';
      const checkSvg = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>';
      btn.innerHTML = `<code>npm i motion</code><span class="p2-cmd-ico">${copySvg}</span>`;
      const ico = btn.querySelector('.p2-cmd-ico');
      const run = () => {
        btn.classList.add('is-ok');
        ico.innerHTML = checkSvg;
        clearTimeout(Number(btn.dataset.ct || 0));
        btn.dataset.ct = String(setTimeout(() => { btn.classList.remove('is-ok'); ico.innerHTML = copySvg; }, 1050));
      };
      btn.addEventListener('click', run);
      wrap.append(btn);
      triggerDemo = run;
      break;
    }

    case 'credit-card-flip': {
      const box = document.createElement('div');
      box.className = 'p2-cc';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Flip payment card to view CVV');
      box.innerHTML = '<div class="p2-cc-in"><div class="p2-cc-f"><small>UI PAY</small><span>•••• 4242</span></div><div class="p2-cc-b"><i class="p2-cc-mag"></i><span>CVV 814</span></div></div>';
      const flip = () => box.classList.toggle('is-back');
      box.addEventListener('click', flip);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      wrap.append(box);
      triggerDemo = () => { box.classList.add('is-back'); setTimeout(() => box.classList.remove('is-back'), 980); };
      break;
    }

    case 'char-limit-ring': {
      const box = document.createElement('div');
      box.className = 'p2-clr';
      const max = 20;
      const cid = uid('clr');
      box.innerHTML = `<label for="${cid}" class="sr-only">Short bio</label><input id="${cid}" class="p2-clr-inp" type="text" maxlength="${max}" value="Hello motion" autocomplete="off"><div class="p2-clr-meter"><svg viewBox="0 0 32 32"><circle class="cbg" cx="16" cy="16" r="12"/><circle class="cfg" pathLength="100" cx="16" cy="16" r="12"/></svg><span>8</span></div>`;
      const inp = box.querySelector('input');
      const fg = box.querySelector('.cfg');
      const num = box.querySelector('span');
      const sync = () => {
        const len = inp.value.length;
        const left = max - len;
        fg.style.strokeDashoffset = String(100 - (len / max) * 100);
        num.textContent = String(left);
        box.classList.toggle('is-warn', left <= 4 && left > 0);
        box.classList.toggle('is-max', left === 0);
      };
      inp.addEventListener('input', sync);
      sync();
      wrap.append(box);
      triggerDemo = () => {
        if (document.activeElement === inp) return;
        const orig = inp.value;
        inp.value = 'Smooth UI motions!!';
        sync();
        setTimeout(() => { inp.value = orig; sync(); }, 950);
      };
      break;
    }

    // ── 14 LYT: LAYOUT, LISTS & FEEDBACK (+3 → 9) ──────────────────────────
    case 'dynamic-island-pill': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p2-isl';
      btn.setAttribute('aria-label', 'Cycle dynamic island state');
      const states = [
        ['idle', '● Ready'],
        ['play', '♪ Track · 1:24'],
        ['done', '✓ Saved'],
      ];
      let ii = 0;
      const paint = () => {
        const [cls, txt] = states[ii];
        btn.dataset.state = cls;
        btn.innerHTML = `<span>${txt}</span>`;
      };
      paint();
      const next = () => { ii = (ii + 1) % states.length; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }

    case 'flowing-menu-marquee': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p2-flow';
      btn.innerHTML = '<span class="p2-flow-lbl">Explore →</span><span class="p2-flow-band" aria-hidden="true"><i>EXPLORE · EXPLORE · EXPLORE · EXPLORE · </i></span>';
      const fire = () => pulseClass(btn, 'is-on', 980);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }

    case 'bento-slot-swap': {
      const grid = document.createElement('div');
      grid.className = 'p2-bento';
      const labels = [
        ['A', '#141414', '#fff'],
        ['B', '#ef4423', '#fff'],
        ['C', '#2a67ee', '#fff'],
      ];
      let active = 0;
      const cells = labels.map(([lbl, bg, fg], i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'p2-bento-c';
        b.textContent = lbl;
        b.style.background = bg;
        b.style.color = fg;
        b.addEventListener('click', () => { active = i; paint(); });
        grid.append(b);
        return b;
      });
      const paint = () => {
        cells.forEach((c, i) => {
          const on = i === active;
          c.classList.toggle('is-main', on);
          c.setAttribute('aria-pressed', String(on));
        });
      };
      paint();
      wrap.append(grid);
      triggerDemo = () => { active = (active + 1) % 3; paint(); };
      break;
    }

    default: {
      triggerDemo =
        buildPack3ADemo(anim, wrap, helpers) ??
        buildPack3BDemo(anim, wrap, helpers) ??
        buildPack3CDemo(anim, wrap, helpers) ??
        buildPack3DDemo(anim, wrap, helpers) ??
        buildPack4Demo(anim, wrap, helpers) ??
        buildPack5ADemo(anim, wrap, helpers) ??
        buildPack5BDemo(anim, wrap, helpers) ??
        (() => {});
      break;
    }
  }

  return triggerDemo;
}
