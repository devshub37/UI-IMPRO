// Pack 3D (274–306): DATA (+12), FRM (+9), LYT (+12) — 33 demos.
export function buildPack3DDemo(anim, wrap, { uid, pulseClass }) {
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 12 DATA (+12 → 21) ─────────────────────────────────────────────────
    case 'bullet-target-meter': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-bul';
      btn.innerHTML = '<div class="trk"><i class="fill"></i><b class="pin"></b></div><small>78 / 85</small>';
      const fill = btn.querySelector('.fill');
      const txt = btn.querySelector('small');
      const vals = [78, 92, 54];
      let i = 0;
      const next = () => { i = (i + 1) % vals.length; fill.style.width = `${vals[i]}%`; txt.textContent = `${vals[i]} / 85`; };
      fill.style.width = '78%';
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'waffle-grid-fill': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-waf';
      btn.setAttribute('aria-label', 'Cycle waffle grid fill');
      btn.innerHTML = Array.from({ length: 20 }, () => '<i></i>').join('');
      const cells = [...btn.querySelectorAll('i')];
      const sets = [13, 17, 9];
      let i = 0;
      const paint = () => cells.forEach((c, k) => { c.style.transitionDelay = `${k * 18}ms`; c.classList.toggle('is-on', k < sets[i]); });
      paint();
      const next = () => { i = (i + 1) % sets.length; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'range-band-whisker': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-rbw';
      btn.innerHTML = '<div class="rail"><i class="span"></i><b class="med"></b></div><small>Range</small>';
      const sp = btn.querySelector('.span');
      const med = btn.querySelector('.med');
      const sets = [[20, 62, 48], [34, 82, 68], [10, 48, 26]];
      let i = 0;
      const paint = () => { const [l, r, m] = sets[i]; sp.style.left = `${l}%`; sp.style.width = `${r - l}%`; med.style.left = `${m}%`; };
      paint();
      const next = () => { i = (i + 1) % sets.length; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'battery-health-bars': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-bhb';
      btn.innerHTML = Array.from({ length: 6 }, (_, k) => `<i style="animation-delay:${k * 160}ms"></i>`).join('');
      btn.addEventListener('click', () => btn.classList.toggle('is-warn'));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-warn', 880);
      break;
    }
    case 'radial-bar-clock': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-rbc';
      btn.innerHTML = Array.from({ length: 12 }, (_, k) => `<i style="transform:rotate(${k * 30}deg) translateY(-24px)"></i>`).join('') + '<span>9</span>';
      const ticks = [...btn.querySelectorAll('i')];
      const lbl = btn.querySelector('span');
      const vals = [9, 12, 6];
      let i = 0;
      const paint = () => { ticks.forEach((t, k) => t.classList.toggle('is-on', k < vals[i])); lbl.textContent = String(vals[i]); };
      paint();
      const next = () => { i = (i + 1) % vals.length; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'step-area-chart': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-sac';
      btn.innerHTML = '<svg viewBox="0 0 160 66"><path class="ar" d="M8 56 H38 V40 H72 V48 H108 V24 H152 V56 Z"/><path class="ln" pathLength="1" d="M8 56 H38 V40 H72 V48 H108 V24 H152"/></svg>';
      const replay = () => { btn.classList.add('is-re'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-re'), 60); };
      btn.addEventListener('click', replay);
      wrap.append(btn);
      triggerDemo = replay;
      break;
    }
    case 'comparing-bar-pair': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-cbp';
      btn.innerHTML = '<div><small>Now</small><i class="a"></i></div><div><small>Last</small><i class="b"></i></div>';
      const a = btn.querySelector('.a');
      const b = btn.querySelector('.b');
      let on = true;
      const paint = () => { a.style.width = on ? '88%' : '54%'; b.style.width = on ? '52%' : '84%'; };
      paint();
      const flip = () => { on = !on; paint(); };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'equalizer-live-meter': {
      wrap.innerHTML = '<div class="d3-eq" role="img" aria-label="Equalizer live bars"><i style="--d:0s"></i><i style="--d:-0.3s"></i><i style="--d:-0.6s"></i><i style="--d:-0.2s"></i></div>';
      break;
    }
    case 'split-donut-switch': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-sds';
      btn.innerHTML = '<svg viewBox="0 0 64 64"><circle class="s1" pathLength="100" cx="32" cy="32" r="22"/><circle class="s2" pathLength="100" cx="32" cy="32" r="22"/><circle class="s3" pathLength="100" cx="32" cy="32" r="22"/></svg><span>46%</span>';
      const lbl = btn.querySelector('span');
      const vals = ['46%', '32%', '22%'];
      let i = 0;
      const next = () => { i = (i + 1) % 3; btn.dataset.a = String(i); lbl.textContent = vals[i]; };
      btn.dataset.a = '0';
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'countdown-arc-ring': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-car';
      btn.innerHTML = '<svg viewBox="0 0 56 56"><circle class="bg" cx="28" cy="28" r="22"/><circle class="fg" pathLength="100" cx="28" cy="28" r="22"/></svg><span>5s</span>';
      const replay = () => { btn.classList.add('is-re'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-re'), 60); };
      btn.addEventListener('click', replay);
      wrap.append(btn);
      triggerDemo = replay;
      break;
    }
    case 'mini-candle-pulse': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-mcp';
      btn.innerHTML = [0, 1, 2, 3, 4].map((k) => `<span class="${k % 2 ? 'dn' : 'up'}"><i></i></span>`).join('');
      const flip = () => btn.classList.toggle('is-alt');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'dot-plot-shift': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-dps';
      btn.innerHTML = ['A', 'B', 'C'].map((l) => `<div><small>${l}</small><p><i></i></p></div>`).join('');
      const dots = [...btn.querySelectorAll('i')];
      const sets = [[28, 72, 54], [84, 38, 66], [42, 60, 22]];
      let i = 0;
      const paint = () => dots.forEach((d, k) => { d.style.left = `${sets[i][k]}%`; });
      paint();
      const next = () => { i = (i + 1) % sets.length; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }

    // ── 13 FRM (+9 → 18) ───────────────────────────────────────────────────
    case 'segmented-pill-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-spt';
      btn.innerHTML = '<i class="th"></i><span>Mo</span><span>Yr</span><b class="tag">-20%</b>';
      const toggle = () => btn.classList.toggle('is-yr');
      btn.addEventListener('click', toggle);
      wrap.append(btn);
      triggerDemo = toggle;
      break;
    }
    case 'strength-meter-bars': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-smb';
      btn.innerHTML = '<code>••••••</code><div class="b"><i></i><i></i><i></i><i></i></div><small>Medium</small>';
      const txt = btn.querySelector('small');
      const lvls = [[1, 'Weak'], [2, 'Medium'], [4, 'Strong']];
      let i = 1;
      const paint = () => { btn.dataset.lv = String(lvls[i][0]); txt.textContent = lvls[i][1]; };
      paint();
      const next = () => { i = (i + 1) % lvls.length; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'inline-edit-morph': {
      const box = document.createElement('div');
      box.className = 'd3-iem';
      const id = uid('iem');
      box.innerHTML = `<button type="button" class="lbl">Trip notes</button><div class="ed"><label for="${id}" class="sr-only">Title</label><input id="${id}" type="text" value="Trip notes"><button type="button" class="sv">✓</button></div>`;
      const toggle = (on) => box.classList.toggle('is-ed', on);
      box.querySelector('.lbl').addEventListener('click', () => toggle(true));
      box.querySelector('.sv').addEventListener('click', () => toggle(false));
      wrap.append(box);
      triggerDemo = () => { toggle(true); setTimeout(() => toggle(false), 960); };
      break;
    }
    case 'clear-input-sweep': {
      const box = document.createElement('div');
      box.className = 'd3-cis';
      box.innerHTML = '<span>Design tokens</span><button type="button" aria-label="Clear">×</button>';
      const clr = () => { pulseClass(box, 'is-clr', 720); };
      box.querySelector('button').addEventListener('click', clr);
      wrap.append(box);
      triggerDemo = clr;
      break;
    }
    case 'checkbox-draw-fill': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-chk';
      btn.setAttribute('aria-pressed', 'true');
      btn.innerHTML = '<svg viewBox="0 0 24 24"><path pathLength="1" d="M5 13l4 4L19 7"/></svg><span>Ready</span>';
      const toggle = () => { const on = btn.classList.toggle('is-off'); btn.setAttribute('aria-pressed', String(!on)); };
      btn.addEventListener('click', toggle);
      wrap.append(btn);
      triggerDemo = toggle;
      break;
    }
    case 'slider-dual-handle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-sdh';
      btn.innerHTML = '<div class="rail"><i class="seg"></i><b class="h1"></b><b class="h2"></b></div><small>$20 — $80</small>';
      const seg = btn.querySelector('.seg');
      const h1 = btn.querySelector('.h1');
      const h2 = btn.querySelector('.h2');
      const txt = btn.querySelector('small');
      const sets = [[20, 80], [40, 92], [8, 56]];
      let i = 0;
      const paint = () => {
        const [a, b] = sets[i];
        seg.style.left = `${a}%`; seg.style.width = `${b - a}%`;
        h1.style.left = `${a}%`; h2.style.left = `${b}%`;
        txt.textContent = `$${a} — $${b}`;
      };
      paint();
      const next = () => { i = (i + 1) % sets.length; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'radio-card-tilt': {
      const row = document.createElement('div');
      row.className = 'd3-rct';
      const cards = ['Free', 'Pro'].map((n, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.innerHTML = `<strong>${n}</strong><i></i>`;
        b.addEventListener('click', () => set(k));
        row.append(b);
        return b;
      });
      let i = 1;
      const set = (k) => { i = k % 2; cards.forEach((c, j) => c.classList.toggle('is-on', j === i)); };
      set(1);
      wrap.append(row);
      triggerDemo = () => set(i + 1);
      break;
    }
    case 'file-drop-bounce': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'd3-fdb';
      box.innerHTML = '<i>↑</i><span>Drop file</span>';
      const fire = () => pulseClass(box, 'is-hot', 860);
      box.addEventListener('click', fire);
      wrap.append(box);
      triggerDemo = fire;
      break;
    }
    case 'quantity-pill-flip': {
      const box = document.createElement('div');
      box.className = 'd3-qty';
      box.innerHTML = '<button type="button" class="m">−</button><span>1</span><button type="button" class="p">+</button>';
      const num = box.querySelector('span');
      let q = 1;
      const sync = () => { num.textContent = String(q); box.classList.toggle('is-zero', q === 0); };
      box.querySelector('.m').addEventListener('click', () => { q = Math.max(0, q - 1); sync(); });
      box.querySelector('.p').addEventListener('click', () => { q = Math.min(9, q + 1); sync(); });
      sync();
      wrap.append(box);
      triggerDemo = () => { q = q >= 3 ? 0 : q + 1; sync(); };
      break;
    }

    // ── 14 LYT (+12 → 21) ──────────────────────────────────────────────────
    case 'command-palette-pop': {
      const f = document.createElement('div');
      f.className = 'lp-frame d3-cmd';
      f.innerHTML = '<button type="button" class="trig">⌘K</button><div class="pal"><b>Search…</b><small>Open docs</small><small>Copy link</small></div>';
      const toggle = () => f.classList.toggle('is-open');
      f.querySelector('.trig').addEventListener('click', toggle);
      f.querySelector('.pal').addEventListener('click', toggle);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 1020);
      break;
    }
    case 'skeleton-line-reveal': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'd3-slr';
      box.innerHTML = '<div class="sk"><i></i><i style="width:70%"></i></div><div class="rl"><strong>Ready</strong><small>Content loaded</small></div>';
      const toggle = () => box.classList.toggle('is-sk');
      box.addEventListener('click', toggle);
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-sk', 960);
      break;
    }
    case 'kanban-card-hop': {
      const f = document.createElement('div');
      f.className = 'lp-frame d3-kan';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Move kanban task');
      f.innerHTML = '<div class="col"><small>Todo</small></div><div class="col"><small>Done</small></div><div class="tk"><i></i>Ship</div>';
      f.addEventListener('click', () => f.classList.toggle('is-done'));
      wrap.append(f);
      triggerDemo = () => f.classList.toggle('is-done');
      break;
    }
    case 'pinned-note-lift': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd3-pin';
      btn.innerHTML = '<i></i><span>Note</span>';
      btn.addEventListener('click', () => btn.classList.toggle('is-up'));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-up', 880);
      break;
    }
    case 'chip-scroll-snap': {
      const box = document.createElement('div');
      box.className = 'd3-css';
      const track = document.createElement('div');
      track.className = 'trk';
      const names = ['UI', 'FX', '3D'];
      let i = 1;
      const pills = names.map((n, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = n;
        b.addEventListener('click', () => set(k));
        track.append(b);
        return b;
      });
      box.append(track);
      const set = (k) => {
        i = k % 3;
        track.style.transform = `translateX(${(1 - i) * 44}px)`;
        pills.forEach((p, j) => p.classList.toggle('is-on', j === i));
      };
      set(1);
      wrap.append(box);
      triggerDemo = () => set(i + 1);
      break;
    }
    case 'empty-state-float': {
      wrap.innerHTML = '<div class="d3-esf"><i class="sh"></i><b>Inbox</b></div>';
      break;
    }
    case 'undo-snackbar-pop': {
      const f = document.createElement('div');
      f.className = 'lp-frame d3-usb';
      f.innerHTML = '<button type="button" class="del">Remove</button><div class="bar"><span>Removed</span><b>Undo</b></div>';
      const fire = () => pulseClass(f, 'is-on', 1050);
      f.querySelector('.del').addEventListener('click', fire);
      wrap.append(f);
      triggerDemo = fire;
      break;
    }
    case 'stacked-alert-fan': {
      const box = document.createElement('div');
      box.className = 'd3-saf';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Fan alert stack');
      box.innerHTML = '<i class="a1">Saved</i><i class="a2">Copied</i><i class="a3">3 notes</i>';
      box.addEventListener('click', () => box.classList.toggle('is-fan'));
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-fan', 960);
      break;
    }
    case 'split-pane-resize': {
      const f = document.createElement('div');
      f.className = 'lp-frame d3-spr';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle split pane width');
      f.innerHTML = '<div class="l">Nav</div><i class="dv"></i><div class="r">Doc</div>';
      f.addEventListener('click', () => f.classList.toggle('is-wide'));
      wrap.append(f);
      triggerDemo = () => f.classList.toggle('is-wide');
      break;
    }
    case 'presence-avatar-pop': {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'd3-pap';
      row.innerHTML = '<i>A</i><i>B</i><i class="nw">C</i>';
      const toggle = () => row.classList.toggle('is-on');
      row.addEventListener('click', toggle);
      wrap.append(row);
      triggerDemo = toggle;
      break;
    }
    case 'timeline-node-expand': {
      const box = document.createElement('div');
      box.className = 'd3-tne';
      const items = [['Draft', 'Idea logged'], ['Review', 'Copy checked'], ['Live', 'Shipped']].map(([t, d], k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.innerHTML = `<i></i><strong>${t}</strong><small>${d}</small>`;
        b.addEventListener('click', () => set(k));
        box.append(b);
        return b;
      });
      let i = 0;
      const set = (k) => { i = k % 3; items.forEach((b, j) => b.classList.toggle('is-on', j === i)); };
      set(0);
      wrap.append(box);
      triggerDemo = () => set(i + 1);
      break;
    }
    case 'masonry-height-shuffle': {
      const g = document.createElement('div');
      g.className = 'd3-mhs';
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', 'Shuffle masonry heights');
      g.innerHTML = '<i class="t1"></i><i class="t2"></i>';
      g.addEventListener('click', () => g.classList.toggle('is-alt'));
      wrap.append(g);
      triggerDemo = () => g.classList.toggle('is-alt');
      break;
    }
  }

  return triggerDemo;
}
