// Pack 8: 57 fresh, unique interactive demos across all 14 categories (465 -> 522 total).
// Dispatched by anim.id from specimen-pack2.js.

function bindKey(el, fn) {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  });
}

export function buildPack8Demo(anim, wrap, { uid, reduced, finePtr, pulseClass }) {
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 01 BTN (+3 → 54) ───────────────────────────────────────────────────
    case 'wax-seal-press': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-wax';
      btn.setAttribute('aria-label', 'Press wax seal');
      btn.innerHTML = '<span class="env">Seal letter</span><span class="seal" aria-hidden="true"><svg viewBox="0 0 36 36"><path d="M18 2l3 3.2 4.3-1 1.4 4.1 4.3 1-0.6 4.3 3.1 3.1-2.5 3.6 1.2 4.2-3.8 2.1-0.7 4.3-4.3 0.2-2.6 3.5-4-1.6-4 1.6-2.6-3.5-4.3-0.2-0.7-4.3-3.8-2.1 1.2-4.2-2.5-3.6 3.1-3.1-0.6-4.3 4.3-1 1.4-4.1 4.3 1z"/><circle cx="18" cy="18" r="9.5"/></svg><b>UI</b></span>';
      const fire = () => pulseClass(btn, 'is-sealed', 1050);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'zipper-pull-btn': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-zip';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Toggle zipper pull');
      btn.innerHTML = '<span class="seam" aria-hidden="true"></span><span class="teeth" aria-hidden="true"></span><i class="tab" aria-hidden="true"></i><b>OPEN</b>';
      const lbl = btn.querySelector('b');
      const flip = () => {
        const on = btn.classList.toggle('is-open');
        btn.setAttribute('aria-pressed', String(on));
        lbl.textContent = on ? 'ZIP' : 'OPEN';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'plug-socket-btn': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-plug';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Toggle plug connection');
      btn.innerHTML = '<span class="cord" aria-hidden="true"><i></i><i></i></span><span class="spk" aria-hidden="true">✦</span><span class="sock"><em></em><b>OFF</b></span>';
      const lbl = btn.querySelector('b');
      const flip = () => {
        const on = btn.classList.toggle('is-in');
        btn.setAttribute('aria-pressed', String(on));
        lbl.textContent = on ? 'ON' : 'OFF';
        if (on) pulseClass(btn, 'is-spark', 420);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 02 UI (+3 → 51) ────────────────────────────────────────────────────
    case 'metronome-tick-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p8-metro';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Tick metronome switch');
      btn.innerHTML = '<i class="pip" aria-hidden="true"></i><i class="arm" aria-hidden="true"></i>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
        pulseClass(btn, 'is-beat', 320);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'ruler-slide-picker': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-ruler';
      btn.setAttribute('aria-label', 'Step tape measure value');
      const vals = [10, 20, 30, 40];
      let idx = 1;
      btn.innerHTML = `<span class="win"><span class="trk">${vals.map((v) => `<span><b>${v}</b><i></i></span>`).join('')}</span><em class="pin" aria-hidden="true"></em></span><small>20 px</small>`;
      const trk = btn.querySelector('.trk');
      const sm = btn.querySelector('small');
      const paint = () => {
        trk.style.transform = `translateX(${-idx * 36}px)`;
        sm.textContent = `${vals[idx]} px`;
      };
      paint();
      const next = () => { idx = (idx + 1) % vals.length; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'abacus-bead-counter': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-abacus';
      btn.setAttribute('aria-label', 'Slide abacus beads');
      btn.innerHTML = '<span class="rod"><i class="b1"></i><i class="b2"></i><i class="b3"></i></span><b>0/3</b>';
      const beads = [...btn.querySelectorAll('i')];
      const lbl = btn.querySelector('b');
      let count = 1;
      const paint = () => {
        beads.forEach((b, k) => b.classList.toggle('is-r', k >= 3 - count));
        lbl.textContent = `${count}/3`;
      };
      paint();
      const next = () => { count = (count + 1) % 4; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }

    // ── 03 TXT (+3 → 42) ───────────────────────────────────────────────────
    case 'accordion-word-compress': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-sqw';
      btn.setAttribute('aria-label', 'Fold accordion word');
      btn.innerHTML = [...'PLEAT'].map((ch, i) => `<span style="--s:${i % 2 === 0 ? 1 : -1}">${ch}</span>`).join('');
      const fire = () => pulseClass(btn, 'is-fold', 860);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'braille-dot-decode': {
      const glyphs = {
        H: [1,0,1, 1,0,1, 1,1,1, 1,0,1, 1,0,1],
        I: [1,1,1, 0,1,0, 0,1,0, 0,1,0, 1,1,1],
        G: [1,1,1, 1,0,0, 1,0,1, 1,0,1, 1,1,1],
        O: [1,1,1, 1,0,1, 1,0,1, 1,0,1, 1,1,1],
      };
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-matx';
      btn.setAttribute('aria-label', 'Flip dot matrix letters');
      const mkGrid = () => {
        const g = document.createElement('span');
        g.className = 'g';
        const dots = Array.from({ length: 15 }, (_, i) => {
          const d = document.createElement('i');
          d.style.transitionDelay = `${(i % 3) * 35 + Math.floor(i / 3) * 18}ms`;
          g.append(d);
          return d;
        });
        return { g, dots };
      };
      const g1 = mkGrid();
      const g2 = mkGrid();
      btn.append(g1.g, g2.g);
      let alt = false;
      const paint = () => {
        const [a, b] = alt ? ['G', 'O'] : ['H', 'I'];
        g1.dots.forEach((d, k) => d.classList.toggle('is-on', !!glyphs[a][k]));
        g2.dots.forEach((d, k) => d.classList.toggle('is-on', !!glyphs[b][k]));
      };
      paint();
      const flip = () => { alt = !alt; paint(); };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'magnifying-glass-word': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-fish';
      btn.setAttribute('aria-label', 'Sweep fisheye word focus');
      const spans = [...'FOCUS'].map((ch) => {
        const s = document.createElement('span');
        s.textContent = ch;
        btn.append(s);
        return s;
      });
      let peak = 2;
      const paint = (p) => {
        spans.forEach((s, i) => {
          const dist = Math.abs(i - p);
          const sc = p < 0 ? 1 : dist === 0 ? 1.46 : dist === 1 ? 1.18 : 1;
          s.style.transform = `scale(${sc})`;
          s.classList.toggle('is-pk', dist === 0 && p >= 0);
        });
      };
      paint(peak);
      let tm = null;
      const sweep = () => {
        clearInterval(tm);
        if (reduced()) { peak = (peak + 1) % spans.length; paint(peak); return; }
        let step = 0;
        paint(step);
        tm = setInterval(() => {
          step += 1;
          if (step >= spans.length) { clearInterval(tm); paint(2); return; }
          paint(step);
        }, 120);
      };
      btn.addEventListener('click', sweep);
      wrap.append(btn);
      triggerDemo = sweep;
      break;
    }

    // ── 04 SCR (+5 → 33) ───────────────────────────────────────────────────
    case 'scroll-aperture-text': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-apt';
      const sid = uid('apt');
      f.innerHTML = `<div class="bg"><span>OPEN</span></div><div class="fg"><b>ZO</b></div><label for="${sid}" class="sr-only">Zoom aperture word</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="0">`;
      const fg = f.querySelector('.fg');
      const b = f.querySelector('b');
      const inp = f.querySelector('input');
      const setP = (v) => {
        const t = v / 100;
        b.style.transform = `scale(${(1 + t * 4.4).toFixed(2)})`;
        fg.style.opacity = String(Math.max(0, 1 - t * 1.15).toFixed(2));
      };
      setP(0);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '0'; setP(0); }, 950); };
      break;
    }
    case 'scroll-letter-arch': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-arch';
      const sid = uid('arch');
      f.innerHTML = `<div class="row">${[...'CURVE'].map((c) => `<i>${c}</i>`).join('')}</div><label for="${sid}" class="sr-only">Bend letters into arch</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="55">`;
      const tiles = [...f.querySelectorAll('i')];
      const inp = f.querySelector('input');
      const setP = (v) => {
        const t = v / 100;
        tiles.forEach((el, k) => {
          const n = (k - 2) / 2;
          const y = -(1 - n * n) * 20 * t;
          const r = n * 24 * t;
          el.style.transform = `translateY(${y.toFixed(1)}px) rotate(${r.toFixed(1)}deg)`;
        });
      };
      setP(55);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '0'; setP(0); }, 900); };
      break;
    }
    case 'scroll-shutter-grid': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-sgr';
      const sid = uid('sgr');
      f.innerHTML = `<div class="slats">${[0, 1, 2, 3, 4].map(() => '<i><b class="fr"></b><b class="bk"></b></i>').join('')}</div><label for="${sid}" class="sr-only">Flip diagonal blinds</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="20">`;
      const slats = [...f.querySelectorAll('.slats i')];
      const inp = f.querySelector('input');
      const setP = (v) => {
        slats.forEach((s, k) => {
          const local = Math.max(0, Math.min(1, (v - k * 14) / 40));
          s.style.transform = `rotateY(${Math.round(local * 180)}deg)`;
        });
      };
      setP(20);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '0'; setP(0); }, 950); };
      break;
    }
    case 'scroll-focal-pan': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-mpan';
      const sid = uid('mpan');
      f.innerHTML = `<div class="vp"><div class="map"><svg viewBox="0 0 240 54"><path d="M12 40 Q60 6 120 28 T226 16"/></svg><b class="pin"></b></div></div><label for="${sid}" class="sr-only">Pan map route</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="15">`;
      const map = f.querySelector('.map');
      const pin = f.querySelector('.pin');
      const inp = f.querySelector('input');
      const setP = (v) => {
        const t = v / 100;
        const x = 12 + t * 212;
        const y = 26 - Math.sin(t * Math.PI * 1.6) * 14;
        map.style.transform = `translateX(${(-t * 68).toFixed(1)}px)`;
        pin.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      };
      setP(15);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '95'; setP(95); setTimeout(() => { inp.value = '15'; setP(15); }, 950); };
      break;
    }
    case 'scroll-split-columns': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-opcol';
      const sid = uid('opc');
      f.innerHTML = `<div class="cols"><div class="c1"><i></i><i></i><i></i></div><div class="c2"><i></i><i></i><i></i></div></div><label for="${sid}" class="sr-only">Scroll opposing columns</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="50">`;
      const c1 = f.querySelector('.c1');
      const c2 = f.querySelector('.c2');
      const inp = f.querySelector('input');
      const setP = (v) => {
        const d = (v / 100 - 0.5) * 44;
        c1.style.transform = `translateY(${(-d).toFixed(1)}px)`;
        c2.style.transform = `translateY(${d.toFixed(1)}px)`;
      };
      setP(50);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '0'; setP(0); }, 900); };
      break;
    }

    // ── 05 TRN (+4 → 30) ───────────────────────────────────────────────────
    case 'film-burn-crossfade': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-burn';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Trigger light leak flash');
      f.innerHTML = '<div class="sa">A</div><div class="sb">B</div><i class="flash" aria-hidden="true"></i>';
      const flip = () => {
        pulseClass(f, 'is-flash', 520);
        setTimeout(() => f.classList.toggle('is-b'), reduced() ? 0 : 180);
      };
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'ribbon-weave-wipe': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-weav';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Trigger interlacing ribbon wipe');
      f.innerHTML = '<span class="sa">A</span>' + [0, 1, 2, 3].map((i) => `<i class="${i % 2 ? 'r' : 'l'}" style="top:${i * 25}%;transition-delay:${i * 35}ms"></i>`).join('') + '<span class="sb">B</span>';
      const flip = () => f.classList.toggle('is-b');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'triangle-shatter-swap': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-tris';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Trigger twin triangle split');
      f.innerHTML = '<div class="sb">B</div><i class="t1">A</i><i class="t2">A</i>';
      const flip = () => f.classList.toggle('is-open');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 960);
      break;
    }
    case 'cube-rotate-transition': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-crtr';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Flip 3D face swap');
      f.innerHTML = '<div class="box"><span class="fa">A</span><span class="fb">B</span></div>';
      const flip = () => f.classList.toggle('is-b');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }

    // ── 06 CUR (+6 → 33) ───────────────────────────────────────────────────
    case 'cursor-domino-tilt': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-cmps';
      const needles = Array.from({ length: 15 }, () => {
        const i = document.createElement('i');
        f.append(i);
        return i;
      });
      const aim = (px, py) => {
        needles.forEach((n) => {
          const r = n.getBoundingClientRect();
          const ang = Math.atan2(py - (r.top + r.height / 2), px - (r.left + r.width / 2));
          n.style.transform = `rotate(${(ang * 180 / Math.PI).toFixed(0)}deg)`;
        });
      };
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        aim(e.clientX, e.clientY);
      });
      f.addEventListener('pointerleave', () => needles.forEach((n) => { n.style.transform = ''; }));
      wrap.append(f);
      triggerDemo = () => {
        const r = f.getBoundingClientRect();
        aim(r.left + r.width * 0.85, r.top + r.height * 0.25);
        setTimeout(() => needles.forEach((n) => { n.style.transform = ''; }), 820);
      };
      break;
    }
    case 'cursor-pixel-trail': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-heat';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Warm thermal heat trail tiles');
      const tiles = Array.from({ length: 18 }, () => {
        const i = document.createElement('i');
        const warm = () => pulseClass(i, 'is-hot', 780);
        i.addEventListener('pointerenter', () => { if (finePtr() && !reduced()) warm(); });
        i.addEventListener('click', warm);
        f.append(i);
        return i;
      });
      const wave = () => tiles.forEach((t, k) => setTimeout(() => pulseClass(t, 'is-hot', 640), ((k % 6) + Math.floor(k / 6)) * 60));
      bindKey(f, wave);
      wrap.append(f);
      triggerDemo = wave;
      break;
    }
    case 'cursor-ribbon-wave': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-strw';
      const beads = Array.from({ length: 7 }, () => {
        const i = document.createElement('i');
        f.append(i);
        return i;
      });
      const bow = (frac) => {
        beads.forEach((b, k) => {
          const bf = k / (beads.length - 1);
          const dist = Math.abs(bf - frac);
          const dy = Math.exp(-dist * dist * 16) * 20;
          b.style.transform = `translateY(${dy.toFixed(1)}px)`;
        });
      };
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = f.getBoundingClientRect();
        bow((e.clientX - r.left) / Math.max(1, r.width));
      });
      f.addEventListener('pointerleave', () => beads.forEach((b) => { b.style.transform = ''; }));
      wrap.append(f);
      triggerDemo = () => { bow(0.75); setTimeout(() => bow(0.25), 340); setTimeout(() => beads.forEach((b) => { b.style.transform = ''; }), 760); };
      break;
    }
    case 'cursor-depth-stack': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-mplane';
      f.innerHTML = '<i class="r1"></i><i class="r2"></i><i class="r3"></i>';
      const layers = [...f.querySelectorAll('i')];
      const weights = [4, 10, 18];
      const shift = (px, py) => layers.forEach((el, k) => {
        el.style.transform = `translate(${(px * weights[k]).toFixed(1)}px, ${(py * weights[k]).toFixed(1)}px)`;
      });
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = f.getBoundingClientRect();
        shift((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
      });
      f.addEventListener('pointerleave', () => shift(0, 0));
      wrap.append(f);
      triggerDemo = () => { shift(0.45, -0.35); setTimeout(() => shift(0, 0), 760); };
      break;
    }
    case 'cursor-angle-meter': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-angm';
      f.innerHTML = '<i class="arm"></i><b class="piv"></b><span class="val">32°</span>';
      const arm = f.querySelector('.arm');
      const val = f.querySelector('.val');
      const setDeg = (deg) => {
        const clamped = Math.max(4, Math.min(86, Math.round(deg)));
        arm.style.transform = `rotate(${-clamped}deg)`;
        val.textContent = `${clamped}°`;
      };
      setDeg(32);
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = f.getBoundingClientRect();
        const dx = Math.max(1, e.clientX - (r.left + 16));
        const dy = Math.max(1, r.bottom - 14 - e.clientY);
        setDeg((Math.atan2(dy, dx) * 180) / Math.PI);
      });
      wrap.append(f);
      triggerDemo = () => { setDeg(72); setTimeout(() => setDeg(32), 720); };
      break;
    }
    case 'cursor-split-curtain-peek': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-pwp';
      f.innerHTML = '<span class="lt">DAY</span><span class="dk">NIGHT</span><i class="bar"></i>';
      const setX = (pct) => f.style.setProperty('--wx', `${Math.max(8, Math.min(92, pct)).toFixed(1)}%`);
      setX(50);
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = f.getBoundingClientRect();
        setX(((e.clientX - r.left) / r.width) * 100);
      });
      f.addEventListener('pointerleave', () => setX(50));
      wrap.append(f);
      triggerDemo = () => { setX(84); setTimeout(() => setX(18), 380); setTimeout(() => setX(50), 780); };
      break;
    }

    // ── 07 IMG (+3 → 33) ───────────────────────────────────────────────────
    case 'comic-panel-zoom': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-cine';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle widescreen cinema bars');
      f.innerHTML = '<div class="art"><i></i></div><b class="top"></b><b class="bot"></b>';
      const flip = () => f.classList.toggle('is-cine');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-cine', 980);
      break;
    }
    case 'blueprint-trace-photo': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-wfill';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Trace wireframe artwork fill');
      f.innerHTML = '<svg viewBox="0 0 140 72"><circle class="s" pathLength="1" cx="106" cy="22" r="10"/><path class="m1" pathLength="1" d="M8 66 L48 22 L84 66 Z"/><path class="m2" pathLength="1" d="M58 66 L94 34 L132 66 Z"/></svg>';
      const flip = () => f.classList.toggle('is-on');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-on', 1050);
      break;
    }
    case 'contact-sheet-select': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-csht';
      let active = 0;
      const shots = ['01', '02', '03', '04'].map((n, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = n;
        b.addEventListener('click', () => { active = k; paint(); });
        f.append(b);
        return b;
      });
      const paint = () => shots.forEach((s, k) => {
        const on = k === active;
        s.classList.toggle('is-on', on);
        s.setAttribute('aria-pressed', String(on));
      });
      paint();
      wrap.append(f);
      triggerDemo = () => { active = (active + 1) % 4; paint(); };
      break;
    }

    // ── 08 LDR (+4 → 36) ───────────────────────────────────────────────────
    case 'conveyor-box-loader': {
      wrap.innerHTML = '<div class="p8-conv" role="status" aria-label="Loading"><span class="belt"></span><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>';
      break;
    }
    case 'hexagon-pulse-spinner': {
      wrap.innerHTML = '<svg class="p8-hex" viewBox="0 0 60 60" role="status" aria-label="Loading"><polygon class="bg" points="30,6 51,18 51,42 30,54 9,42 9,18"/><polygon class="fg" pathLength="100" points="30,6 51,18 51,42 30,54 9,42 9,18"/></svg>';
      break;
    }
    case 'water-droplet-fall': {
      wrap.innerHTML = '<div class="p8-drop" role="status" aria-label="Loading"><i class="d"></i><b class="sl"></b><b class="sr"></b><span class="pool"></span></div>';
      break;
    }
    case 'domino-wave-loader': {
      wrap.innerHTML = `<div class="p8-dwave" role="status" aria-label="Loading">${Array.from({ length: 5 }, (_, i) => `<i style="animation-delay:${i * 95}ms"></i>`).join('')}</div>`;
      break;
    }

    // ── 09 SVG (+3 → 36) ───────────────────────────────────────────────────
    case 'hourglass-sand-flow': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-sand';
      btn.setAttribute('aria-label', 'Drain SVG hourglass sand');
      btn.innerHTML = '<svg viewBox="0 0 44 56"><path class="fr" d="M8 6 H36 L22 28 L36 50 H8 L22 28 Z"/><polygon class="top" points="12,10 32,10 22,26"/><line class="str" x1="22" y1="26" x2="22" y2="48"/><polygon class="bot" points="12,48 32,48 22,34"/></svg>';
      const flip = () => btn.classList.toggle('is-drain');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-drain', 1100);
      break;
    }
    case 'branching-tree-draw': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-tree';
      btn.setAttribute('aria-label', 'Grow branching SVG tree');
      btn.innerHTML = '<svg viewBox="0 0 64 56"><path class="tk" pathLength="1" d="M32 50 V16"/><path class="b1" pathLength="1" d="M32 34 Q20 30 16 20"/><path class="b2" pathLength="1" d="M32 28 Q44 24 48 16"/><circle class="l1" cx="16" cy="18" r="4"/><circle class="l2" cx="32" cy="12" r="4.5"/><circle class="l3" cx="48" cy="14" r="4"/></svg>';
      const fire = () => pulseClass(btn, 'is-grow', 1100);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'bezier-handle-flex': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-bez';
      btn.setAttribute('aria-label', 'Flex Bezier curve handles');
      btn.innerHTML = '<svg viewBox="0 0 116 56"><line class="hl" x1="14" y1="42" x2="34" y2="12"/><line class="hr" x1="102" y1="42" x2="82" y2="12"/><path class="cv" d="M14 42 C34 12, 82 12, 102 42"/><circle class="h1" cx="34" cy="12" r="3.5"/><circle class="h2" cx="82" cy="12" r="3.5"/><circle class="pt" cx="14" cy="42" r="3"/><circle class="pt" cx="102" cy="42" r="3"/></svg>';
      const hl = btn.querySelector('.hl');
      const hr = btn.querySelector('.hr');
      const cv = btn.querySelector('.cv');
      const h1 = btn.querySelector('.h1');
      const h2 = btn.querySelector('.h2');
      let high = false;
      const paint = () => {
        const y = high ? 10 : 38;
        hl.setAttribute('y2', String(y));
        hr.setAttribute('y2', String(y));
        h1.setAttribute('cy', String(y));
        h2.setAttribute('cy', String(y));
        cv.setAttribute('d', `M14 42 C34 ${y}, 82 ${y}, 102 42`);
      };
      high = true;
      paint();
      const flip = () => { high = !high; paint(); };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 10 3D (+6 → 33) ────────────────────────────────────────────────────
    case 'matchbox-slide-open': {
      const f = document.createElement('div');
      f.className = 'p8-mbox';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Slide matchbox open');
      f.innerHTML = '<div class="tray"><i></i><i></i><i></i></div><div class="slv">STRIKE</div>';
      const flip = () => f.classList.toggle('is-open');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 1000);
      break;
    }
    case 'seesaw-balance-beam': {
      const f = document.createElement('div');
      f.className = 'p8-seesaw';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Tilt seesaw balance beam');
      f.innerHTML = '<div class="plank"><i class="cube"></i></div><b class="ful"></b>';
      const flip = () => f.classList.toggle('is-r');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'wind-turbine-3d': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-turb';
      btn.setAttribute('aria-label', 'Pause or spin perspective fan blades');
      btn.innerHTML = '<div class="hub"><i></i><i></i><i></i><b></b></div>';
      const flip = () => btn.classList.toggle('is-paused');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-fast', 900);
      break;
    }
    case 'easel-stand-lean': {
      const f = document.createElement('div');
      f.className = 'p8-easel';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle frame kickstand');
      f.innerHTML = '<i class="leg"></i><div class="frm"><span>POSTER</span></div>';
      const flip = () => f.classList.toggle('is-lean');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-lean', 980);
      break;
    }
    case 'slot-lever-pull': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-levr';
      btn.setAttribute('aria-label', 'Pull arcade lever');
      btn.innerHTML = '<span class="base"></span><span class="arm"><i></i></span>';
      const fire = () => pulseClass(btn, 'is-pull', 620);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'record-turntable-arm': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-deck';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle turntable tonearm');
      f.innerHTML = '<div class="platter"><b></b></div><i class="arm"><em></em></i>';
      const flip = () => f.classList.toggle('is-play');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }

    // ── 11 FX (+3 → 33) ────────────────────────────────────────────────────
    case 'moire-ring-interference': {
      wrap.innerHTML = '<div class="lp-frame p8-moire" aria-hidden="true"><i class="a"></i><i class="b"></i></div>';
      break;
    }
    case 'diamond-lattice-twist': {
      wrap.innerHTML = `<div class="lp-frame p8-lat" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i class="${Math.floor(i / 6) % 2 ? 'alt' : ''}" style="animation-delay:${(i % 6) * 140}ms"></i>`).join('')}</div>`;
      break;
    }
    case 'bokeh-lens-discs': {
      wrap.innerHTML = '<div class="lp-frame p8-bokeh" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i><i class="b5"></i></div>';
      break;
    }

    // ── 12 DATA (+3 → 36) ──────────────────────────────────────────────────
    case 'bump-rank-chart': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-bump';
      btn.setAttribute('aria-label', 'Swap bump rank chart standings');
      btn.innerHTML = '<svg viewBox="0 0 132 58"><path class="l1" d="M12 14 C44 14, 48 44, 80 44 S108 14, 120 14"/><path class="l2" d="M12 29 C44 29, 48 14, 80 14 S108 44, 120 44"/><path class="l3" d="M12 44 C44 44, 48 29, 80 29 S108 29, 120 29"/></svg>';
      const flip = () => btn.classList.toggle('is-alt');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'dumbbell-gap-chart': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-dumb';
      btn.setAttribute('aria-label', 'Toggle dumbbell gap comparison');
      btn.innerHTML = '<span><i></i><b></b></span><span><i></i><b></b></span><span><i></i><b></b></span>';
      const rows = [...btn.querySelectorAll('span')];
      const sets = [
        [[18, 62], [32, 84], [14, 48]],
        [[40, 88], [16, 54], [28, 78]],
      ];
      let si = 0;
      const paint = () => rows.forEach((r, k) => {
        const [a, b] = sets[si][k];
        r.style.setProperty('--a', `${a}%`);
        r.style.setProperty('--b', `${b}%`);
      });
      paint();
      const flip = () => { si = 1 - si; paint(); };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'sunburst-sector-ring': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-sbrst';
      btn.setAttribute('aria-label', 'Rotate sunburst sector highlight');
      btn.innerHTML = '<i class="out"></i><i class="in"></i><b>42%</b>';
      const lbl = btn.querySelector('b');
      const pcts = ['42%', '28%', '30%'];
      let idx = 0;
      const next = () => {
        idx = (idx + 1) % 3;
        btn.style.setProperty('--ang', `${idx * 120}deg`);
        lbl.textContent = pcts[idx];
      };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }

    // ── 13 FRM (+5 → 33) ───────────────────────────────────────────────────
    case 'credit-expiry-format': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-expf';
      btn.setAttribute('aria-label', 'Simulate auto-format card expiry');
      btn.innerHTML = '<small>EXP</small><span class="v">08 <i>/</i> 29</span>';
      const val = btn.querySelector('.v');
      const seq = ['0_', '08', '08 <i>/</i> 2_', '08 <i>/</i> 29'];
      let running = false;
      const run = () => {
        if (running) return;
        if (reduced()) { val.innerHTML = seq[3]; return; }
        running = true;
        seq.forEach((txt, i) => setTimeout(() => {
          val.innerHTML = txt;
          pulseClass(btn, 'is-tick', 140);
          if (i === seq.length - 1) running = false;
        }, i * 210));
      };
      btn.addEventListener('click', run);
      wrap.append(btn);
      triggerDemo = run;
      break;
    }
    case 'quantity-drag-scrub': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-scrub';
      btn.setAttribute('aria-label', 'Scrub quantity count');
      let qty = 12;
      btn.innerHTML = '<em>‹</em><b>Qty 12</b><em>›</em>';
      const b = btn.querySelector('b');
      const bump = (d) => {
        qty = Math.max(1, Math.min(99, qty + d));
        b.textContent = `Qty ${qty}`;
        pulseClass(btn, 'is-pop', 180);
      };
      let sx = null;
      btn.addEventListener('pointerdown', (e) => { sx = e.clientX; });
      btn.addEventListener('pointermove', (e) => {
        if (sx === null || !finePtr()) return;
        const delta = Math.round((e.clientX - sx) / 14);
        if (delta !== 0) { bump(delta); sx = e.clientX; }
      });
      btn.addEventListener('pointerup', () => { sx = null; });
      btn.addEventListener('click', () => bump(1));
      wrap.append(btn);
      triggerDemo = () => { bump(3); setTimeout(() => bump(-3), 650); };
      break;
    }
    case 'unit-toggle-input': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-unit';
      btn.setAttribute('aria-label', 'Convert pixel and rem units');
      btn.innerHTML = '<span class="n">16</span><b class="u">px</b>';
      const n = btn.querySelector('.n');
      const u = btn.querySelector('.u');
      let rem = false;
      const flip = () => {
        rem = !rem;
        pulseClass(n, 'is-swp', 220);
        setTimeout(() => {
          n.textContent = rem ? '1.0' : '16';
          u.textContent = rem ? 'rem' : 'px';
        }, 90);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'puzzle-piece-slider': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-puz';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Slide puzzle piece to verify');
      f.innerHTML = '<i class="slot" aria-hidden="true"></i><i class="pc" aria-hidden="true"></i><span class="lbl">Verify</span>';
      const lbl = f.querySelector('.lbl');
      const flip = () => {
        const ok = f.classList.toggle('is-fit');
        lbl.textContent = ok ? 'Verified ✓' : 'Verify';
      };
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-fit', 1050);
      break;
    }
    case 'voice-dictate-bar': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-dict';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Toggle voice dictation bar');
      btn.innerHTML = '<span class="tx">Search…</span><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
      const tx = btn.querySelector('.tx');
      const flip = () => {
        const on = btn.classList.toggle('is-rec');
        btn.setAttribute('aria-pressed', String(on));
        tx.textContent = on ? 'Listening…' : 'Search…';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 14 LYT (+6 → 39) ───────────────────────────────────────────────────
    case 'diff-line-reveal': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-diff';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Toggle code diff lines');
      btn.innerHTML = '<span class="hd">button.css <em>▾</em></span><span class="bd"><span class="in"><code class="rm">− gap: 8px;</code><code class="ad">+ gap: 12px;</code></span></span>';
      const flip = () => {
        const on = btn.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(on));
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'pip-corner-dock': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-pip';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Snap mini player to next corner');
      f.innerHTML = '<span class="pl">▶</span>';
      let corner = 0;
      const step = () => {
        corner = (corner + 1) % 4;
        f.dataset.c = String(corner);
      };
      f.dataset.c = '0';
      f.addEventListener('click', step);
      bindKey(f, step);
      wrap.append(f);
      triggerDemo = step;
      break;
    }
    case 'batch-action-bar': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-batch';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Select row to reveal batch action bar');
      f.innerHTML = '<div class="row"><i>✓</i><span>Draft v2</span></div><div class="bar"><span>1 selected</span><b>Move</b></div>';
      const flip = () => f.classList.toggle('is-sel');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-sel', 1050);
      break;
    }
    case 'comment-pin-drop': {
      const f = document.createElement('div');
      f.className = 'lp-frame p8-cpin';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Drop comment pin');
      f.innerHTML = '<div class="wire"></div><b class="pin"><em>1</em></b><span class="note">Looks sharp!</span>';
      const flip = () => f.classList.toggle('is-open');
      f.addEventListener('click', flip);
      bindKey(f, flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 1050);
      break;
    }
    case 'file-tree-collapse': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p8-ftree';
      btn.setAttribute('aria-expanded', 'true');
      btn.setAttribute('aria-label', 'Collapse file tree folder');
      btn.innerHTML = '<span class="dir"><em>▾</em><b>src/</b></span><span class="sub"><span class="in"><i>app.js</i><i>style.css</i></span></span>';
      const flip = () => {
        const closed = btn.classList.toggle('is-closed');
        btn.setAttribute('aria-expanded', String(!closed));
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'multiplayer-cursors': {
      wrap.innerHTML = '<div class="lp-frame p8-mp" aria-hidden="true"><i class="hl"></i><span class="c1"><svg viewBox="0 0 12 14"><path d="M1 1 L11 6 L6 7.5 L4.5 13 Z"/></svg><b>Maya</b></span><span class="c2"><svg viewBox="0 0 12 14"><path d="M1 1 L11 6 L6 7.5 L4.5 13 Z"/></svg><b>Kai</b></span></div>';
      break;
    }
    default:
      return null;
  }

  return triggerDemo;
}
