// Pack 3B (205–243): TRN (+9), CUR (+9), IMG (+9), LDR (+12) — 39 demos.
export function buildPack3BDemo(anim, wrap, { uid, reduced, finePtr, pulseClass }) {
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 05 TRN (+9 → 18) ───────────────────────────────────────────────────
    case 'diagonal-slice-wipe':
    case 'diamond-clip-reveal':
    case 'horizontal-split-doors':
    case 'blurred-zoom-swap': {
      const cls = {
        'diagonal-slice-wipe': 'b3-diag',
        'diamond-clip-reveal': 'b3-diam',
        'horizontal-split-doors': 'b3-hdoor',
        'blurred-zoom-swap': 'b3-bzoom',
      }[anim.id];
      const f = document.createElement('div');
      f.className = `lp-frame ${cls}`;
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', `Toggle ${anim.name}`);
      f.innerHTML = '<div class="b3-sa">A</div><div class="b3-sb">B</div>';
      const toggle = () => f.classList.toggle('is-b');
      f.addEventListener('click', toggle);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-b', 980);
      break;
    }
    case 'checkerboard-dissolve': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-chk';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle checkerboard dissolve');
      f.innerHTML = `<span class="b3-chk-txt">NEXT</span><div class="b3-chk-grid">${Array.from({ length: 8 }, (_, i) => `<i style="transition-delay:${((i + Math.floor(i / 4)) % 2) * 140 + (i % 4) * 35}ms"></i>`).join('')}</div>`;
      const toggle = () => f.classList.toggle('is-open');
      f.addEventListener('click', toggle);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 1020);
      break;
    }
    case 'card-to-sheet-expand': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-cts';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Expand corner card to sheet');
      f.innerHTML = '<div class="b3-cts-tile"><span>Open</span></div>';
      const toggle = () => f.classList.toggle('is-open');
      f.addEventListener('click', toggle);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 980);
      break;
    }
    case 'ticket-stub-detach': {
      const f = document.createElement('div');
      f.className = 'b3-tsd';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Detach ticket stub');
      f.innerHTML = '<div class="b3-tsd-top">PASS</div><div class="b3-tsd-bot">STUB</div>';
      const toggle = () => f.classList.toggle('is-off');
      f.addEventListener('click', toggle);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-off', 960);
      break;
    }
    case 'rounded-corner-morph': {
      const f = document.createElement('button');
      f.type = 'button';
      f.className = 'b3-rcm';
      f.textContent = 'Save';
      const toggle = () => {
        const on = f.classList.toggle('is-open');
        f.textContent = on ? 'Saved ✓' : 'Save';
      };
      f.addEventListener('click', toggle);
      wrap.append(f);
      triggerDemo = toggle;
      break;
    }
    case 'crossfade-slide-deck': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-csd';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Swap slide deck');
      f.innerHTML = '<div class="b3-csd-c c1 is-on">01</div><div class="b3-csd-c c2">02</div>';
      const c1 = f.querySelector('.c1');
      const c2 = f.querySelector('.c2');
      const swap = () => { c1.classList.toggle('is-on'); c2.classList.toggle('is-on'); };
      f.addEventListener('click', swap);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); swap(); } });
      wrap.append(f);
      triggerDemo = swap;
      break;
    }

    // ── 06 CUR (+9 → 18) ───────────────────────────────────────────────────
    case 'crosshair-reticle': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-chr';
      f.innerHTML = '<i class="hx"></i><i class="hy"></i><b class="hd"></b>';
      const hx = f.querySelector('.hx');
      const hy = f.querySelector('.hy');
      const hd = f.querySelector('.hd');
      const move = (x, y) => {
        hx.style.transform = `translateY(${y}px)`;
        hy.style.transform = `translateX(${x}px)`;
        hd.style.transform = `translate(${x}px, ${y}px)`;
      };
      move(84, 46);
      f.addEventListener('pointermove', (e) => { if (!finePtr()) return; const r = f.getBoundingClientRect(); move(e.clientX - r.left, e.clientY - r.top); });
      wrap.append(f);
      triggerDemo = () => { move(132, 28); setTimeout(() => move(56, 62), 450); };
      break;
    }
    case 'text-invert-lens': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-til';
      f.innerHTML = '<span class="b3-til-base">ZOOM</span><span class="b3-til-inv">ZOOM</span>';
      const inv = f.querySelector('.b3-til-inv');
      const move = (x, y) => inv.style.setProperty('--lx', `${x}px`), moveY = (y) => inv.style.setProperty('--ly', `${y}px`);
      f.addEventListener('pointermove', (e) => { if (!finePtr()) return; const r = f.getBoundingClientRect(); inv.style.setProperty('--lx', `${e.clientX - r.left}px`); inv.style.setProperty('--ly', `${e.clientY - r.top}px`); });
      wrap.append(f);
      triggerDemo = () => { move(132); moveY(44); setTimeout(() => { move(58); moveY(44); }, 480); };
      break;
    }
    case 'ripple-wake-grid': {
      const g = document.createElement('div');
      g.className = 'b3-rwg';
      const dots = Array.from({ length: 15 }, () => { const i = document.createElement('i'); g.append(i); return i; });
      const pulse = (ci) => {
        const cx = ci % 5, cy = Math.floor(ci / 5);
        dots.forEach((d, k) => {
          const dist = Math.hypot((k % 5) - cx, Math.floor(k / 5) - cy);
          d.style.transform = `scale(${Math.max(0.7, 1.7 - dist * 0.42).toFixed(2)})`;
          d.classList.toggle('is-lit', dist < 1.5);
        });
      };
      dots.forEach((d, k) => d.addEventListener('pointerenter', () => { if (finePtr()) pulse(k); }));
      g.addEventListener('pointerleave', () => dots.forEach((d) => { d.style.transform = ''; d.classList.remove('is-lit'); }));
      wrap.append(g);
      let wi = 0;
      triggerDemo = () => { pulse(wi % 15); wi += 4; setTimeout(() => dots.forEach((d) => { d.style.transform = ''; d.classList.remove('is-lit'); }), 680); };
      break;
    }
    case 'directional-hover-card': {
      const f = document.createElement('div');
      f.className = 'b3-dhc';
      f.setAttribute('data-dir', 'left');
      f.innerHTML = '<span>Enter edge</span><i class="b3-dhc-ov">HELLO</i>';
      const pick = (e) => {
        const r = f.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        f.dataset.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'bottom' : 'top');
      };
      f.addEventListener('pointerenter', (e) => { if (finePtr()) { pick(e); f.classList.add('is-in'); } });
      f.addEventListener('pointerleave', () => f.classList.remove('is-in'));
      wrap.append(f);
      const dirs = ['left', 'top', 'right', 'bottom'];
      let di = 0;
      triggerDemo = () => { f.dataset.dir = dirs[di++ % 4]; pulseClass(f, 'is-in', 780); };
      break;
    }
    case 'elastic-line-tether': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-elt';
      f.innerHTML = '<svg viewBox="0 0 180 90"><line x1="90" y1="45" x2="128" y2="30"/></svg><i class="p-a"></i><i class="p-b"></i>';
      const line = f.querySelector('line');
      const pb = f.querySelector('.p-b');
      const set = (x, y) => {
        line.setAttribute('x2', String(x));
        line.setAttribute('y2', String(y));
        pb.style.transform = `translate(${x - 90}px, ${y - 45}px)`;
      };
      set(128, 30);
      f.addEventListener('pointermove', (e) => { if (!finePtr()) return; const r = f.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 180, ((e.clientY - r.top) / r.height) * 90); });
      f.addEventListener('pointerleave', () => set(128, 30));
      wrap.append(f);
      triggerDemo = () => { set(38, 66); setTimeout(() => set(142, 24), 480); };
      break;
    }
    case 'tilt-stack-shadows': {
      const box = document.createElement('div');
      box.className = 'b3-tss';
      box.innerHTML = '<i class="s1"></i><i class="s2"></i><span>LIFT</span>';
      box.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = box.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        box.style.setProperty('--tx', `${(-px * 14).toFixed(1)}px`);
        box.style.setProperty('--ty', `${(-py * 12).toFixed(1)}px`);
      });
      box.addEventListener('pointerleave', () => { box.style.setProperty('--tx', '6px'); box.style.setProperty('--ty', '6px'); });
      wrap.append(box);
      triggerDemo = () => { box.style.setProperty('--tx', '11px'); box.style.setProperty('--ty', '10px'); setTimeout(() => { box.style.setProperty('--tx', '6px'); box.style.setProperty('--ty', '6px'); }, 700); };
      break;
    }
    case 'pointer-velocity-pill': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-pvp';
      f.innerHTML = '<i class="b3-pvp-dot"></i>';
      const dot = f.querySelector('i');
      let lx = 90;
      const move = (x, stretch) => {
        dot.style.transform = `translateX(${(x - 90).toFixed(0)}px) scaleX(${stretch.toFixed(2)})`;
        clearTimeout(Number(dot.dataset.rt || 0));
        dot.dataset.rt = String(setTimeout(() => { dot.style.transform = `translateX(${(x - 90).toFixed(0)}px) scaleX(1)`; }, 120));
      };
      f.addEventListener('pointermove', (e) => {
        if (!finePtr()) return;
        const r = f.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 180;
        const s = Math.min(2.3, 1 + Math.abs(x - lx) * 0.08);
        lx = x;
        move(x, s);
      });
      wrap.append(f);
      triggerDemo = () => { move(138, 2.1); setTimeout(() => move(46, 2.1), 420); setTimeout(() => move(90, 1), 860); };
      break;
    }
    case 'magnifier-zoom-loupe': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-mzl';
      f.innerHTML = '<div class="b3-mzl-art">UI</div><div class="b3-mzl-lens">UI</div>';
      const lens = f.querySelector('.b3-mzl-lens');
      const set = (x, y) => { lens.style.left = `${x}px`; lens.style.top = `${y}px`; };
      f.addEventListener('pointermove', (e) => { if (!finePtr()) return; const r = f.getBoundingClientRect(); set(e.clientX - r.left, e.clientY - r.top); });
      wrap.append(f);
      triggerDemo = () => { set(118, 42); setTimeout(() => set(66, 42), 500); };
      break;
    }
    case 'hover-corner-glow': {
      const card = document.createElement('div');
      card.className = 'b3-hcg';
      card.textContent = 'Edge light';
      card.addEventListener('pointermove', (e) => {
        if (!finePtr()) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--gx', `${e.clientX - r.left}px`);
        card.style.setProperty('--gy', `${e.clientY - r.top}px`);
      });
      wrap.append(card);
      triggerDemo = () => pulseClass(card, 'is-on', 820);
      break;
    }

    // ── 07 IMG (+9 → 18) ───────────────────────────────────────────────────
    case 'louver-vertical-blinds': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-lvb';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Open vertical louver blinds');
      f.innerHTML = `<span class="b3-lvb-art">VIEW</span><div class="b3-lvb-row">${Array.from({ length: 5 }, (_, i) => `<i style="transition-delay:${i * 55}ms"></i>`).join('')}</div>`;
      f.addEventListener('click', () => f.classList.toggle('is-open'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 980);
      break;
    }
    case 'pixelated-unblur': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-pxu';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Sharpen pixelated image');
      f.innerHTML = '<div class="b3-pxu-art"></div><div class="b3-pxu-mos"></div>';
      f.addEventListener('click', () => f.classList.toggle('is-sharp'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-sharp', 980);
      break;
    }
    case 'paper-corner-fold': {
      const f = document.createElement('div');
      f.className = 'b3-pcf';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Fold paper corner');
      f.innerHTML = '<span>Page</span><i class="b3-pcf-flap"></i>';
      f.addEventListener('click', () => f.classList.toggle('is-fold'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-fold', 940);
      break;
    }
    case 'duotone-color-shift': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-duo';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle duotone tint');
      f.innerHTML = '<i class="sun"></i><i class="hill"></i><span class="tint"></span>';
      f.addEventListener('click', () => f.classList.toggle('is-color'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-color', 960);
      break;
    }
    case 'split-frame-compare': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-sfc';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle diagonal compare wipe');
      f.innerHTML = '<div class="w">WIRE</div><div class="c">COLOR</div>';
      f.addEventListener('click', () => f.classList.toggle('is-full'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-full', 980);
      break;
    }
    case 'gallery-filmstrip-hover': {
      const box = document.createElement('div');
      box.className = 'b3-gfh';
      const cols = ['#141414', '#ef4423', '#2a67ee'];
      let idx = 0;
      const bars = cols.map((c, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.style.background = c;
        b.textContent = `0${k + 1}`;
        b.addEventListener('click', () => set(k));
        b.addEventListener('pointerenter', () => { if (finePtr()) set(k); });
        box.append(b);
        return b;
      });
      const set = (k) => { idx = k % 3; bars.forEach((b, j) => b.classList.toggle('is-wide', j === idx)); };
      set(0);
      wrap.append(box);
      triggerDemo = () => set(idx + 1);
      break;
    }
    case 'vignette-focus-ring': {
      const f = document.createElement('div');
      f.className = 'lp-frame b3-vfr';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle focus ring');
      f.innerHTML = '<span class="b3-vfr-dot">●</span><i class="b3-vfr-mask"></i>';
      f.addEventListener('click', () => f.classList.toggle('is-zoom'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-zoom', 920);
      break;
    }
    case 'stamp-photo-frame': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'b3-spf';
      btn.innerHTML = '<i class="art"></i><span>NEW</span>';
      const fire = () => pulseClass(btn, 'is-on', 820);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'polaroid-print-out': {
      const f = document.createElement('div');
      f.className = 'b3-ppo';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Print polaroid card');
      f.innerHTML = '<i class="slot"></i><div class="card"><b></b></div>';
      const fire = () => pulseClass(f, 'is-print', 1200);
      f.addEventListener('click', fire);
      wrap.append(f);
      triggerDemo = fire;
      break;
    }

    // ── 08 LDR (+12 → 21) ──────────────────────────────────────────────────
    case 'wandering-cubes': {
      wrap.innerHTML = '<div class="b3-wc" role="status" aria-label="Loading"><i></i><b></b></div>';
      break;
    }
    case 'folding-cube-grid': {
      wrap.innerHTML = '<div class="b3-fcg" role="status" aria-label="Loading"><i class="c1"></i><i class="c2"></i><i class="c4"></i><i class="c3"></i></div>';
      break;
    }
    case 'double-bounce-pulse': {
      wrap.innerHTML = '<div class="b3-dbp" role="status" aria-label="Loading"><i></i><b></b></div>';
      break;
    }
    case 'newton-cradle-dots': {
      wrap.innerHTML = '<div class="b3-ncd" role="status" aria-label="Loading"><i class="l"></i><i></i><i></i><i class="r"></i></div>';
      break;
    }
    case 'helix-twist-dots': {
      wrap.innerHTML = `<div class="b3-htd" role="status" aria-label="Loading">${Array.from({ length: 5 }, (_, k) => `<span style="--d:${k * -140}ms"><i></i><b></b></span>`).join('')}</div>`;
      break;
    }
    case 'hourglass-flip': {
      wrap.innerHTML = '<div class="b3-hg" role="status" aria-label="Loading"><i></i></div>';
      break;
    }
    case 'radar-sweep-scanner': {
      wrap.innerHTML = '<div class="b3-rad" role="status" aria-label="Scanning"><i class="beam"></i><b class="pip"></b></div>';
      break;
    }
    case 'cube-grid-wave': {
      wrap.innerHTML = `<div class="b3-cgw" role="status" aria-label="Loading">${Array.from({ length: 9 }, (_, k) => `<i style="animation-delay:${((k % 3) + Math.floor(k / 3)) * 110}ms"></i>`).join('')}</div>`;
      break;
    }
    case 'bouncing-loader-dot': {
      wrap.innerHTML = '<div class="b3-bld" role="status" aria-label="Loading"><b></b><span><i></i><i></i><i></i></span></div>';
      break;
    }
    case 'infinity-path-trace': {
      wrap.innerHTML = '<svg class="b3-inf" viewBox="0 0 110 48" role="status" aria-label="Loading"><path class="bg" d="M30 24 C30 8, 55 8, 55 24 C55 40, 80 40, 80 24 C80 8, 55 8, 55 24 C55 40, 30 40, 30 24"/><path class="fg" pathLength="100" d="M30 24 C30 8, 55 8, 55 24 C55 40, 80 40, 80 24 C80 8, 55 8, 55 24 C55 40, 30 40, 30 24"/></svg>';
      break;
    }
    case 'clock-hand-tick': {
      wrap.innerHTML = '<div class="b3-clk" role="status" aria-label="Loading"><i class="h"></i><i class="m"></i><b></b></div>';
      break;
    }
    case 'flipping-tile-pair': {
      wrap.innerHTML = '<div class="b3-ftp" role="status" aria-label="Loading"><i class="a"></i><i class="b"></i></div>';
      break;
    }
  }

  return triggerDemo;
}
