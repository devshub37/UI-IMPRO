// Pack 4: 45 fresh, unique interactive demos replacing removed duplicates/similar items.
export function buildPack4Demo(anim, wrap, { uid, reduced, finePtr, pulseClass }) {
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 02 UI ──────────────────────────────────────────────────────────────
    case 'radial-pie-menu': {
      const box = document.createElement('div');
      box.className = 'p4-pie';
      box.innerHTML = '<button type="button" class="hub" aria-expanded="false" aria-label="Toggle radial menu">+</button><i class="a1">A</i><i class="a2">B</i><i class="a3">C</i><i class="a4">D</i>';
      const hub = box.querySelector('.hub');
      const flip = () => { const on = box.classList.toggle('is-open'); hub.setAttribute('aria-expanded', String(on)); };
      hub.addEventListener('click', flip);
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-open', 980);
      break;
    }
    case 'pagination-pill-jump': {
      const box = document.createElement('div');
      box.className = 'p4-pag';
      const thumb = document.createElement('i');
      thumb.className = 'th';
      box.append(thumb);
      let idx = 0;
      const btns = [1, 2, 3, 4].map((n, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = String(n);
        b.addEventListener('click', () => set(k));
        box.append(b);
        return b;
      });
      const set = (k) => {
        idx = k % 4;
        thumb.style.transform = `translateX(${idx * 34}px)`;
        btns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === idx)));
      };
      set(0);
      wrap.append(box);
      triggerDemo = () => set(idx + 1);
      break;
    }
    case 'speed-dial-stack': {
      const box = document.createElement('div');
      box.className = 'p4-sds';
      box.innerHTML = '<span class="it i1">Note</span><span class="it i2">Link</span><span class="it i3">File</span><button type="button" class="fab" aria-label="Toggle speed dial">+</button>';
      box.querySelector('.fab').addEventListener('click', () => box.classList.toggle('is-open'));
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-open', 980);
      break;
    }

    // ── 03 TXT ─────────────────────────────────────────────────────────────
    case 'typewriter-backspace-loop': {
      const el = document.createElement('div');
      el.className = 'p4-tw';
      el.innerHTML = '<span>Design</span><i></i>';
      const txt = el.querySelector('span');
      const words = ['Design', 'Build', 'Ship'];
      let wi = 0, ci = 6, del = false, hold = 7;
      if (!reduced()) {
        setInterval(() => {
          if (hold > 0) { hold--; return; }
          const w = words[wi];
          if (del) {
            ci--;
            if (ci <= 1) { del = false; wi = (wi + 1) % words.length; ci = 1; }
          } else {
            ci++;
            if (ci >= w.length) { del = true; hold = 8; }
          }
          txt.textContent = words[wi].slice(0, Math.max(1, ci));
        }, 160);
      }
      wrap.append(el);
      break;
    }
    case 'mirror-reflection-text': {
      wrap.innerHTML = '<div class="p4-mir"><strong>ECHO</strong><span aria-hidden="true">ECHO</span></div>';
      break;
    }
    case 'slot-word-shuffle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p4-slot';
      const words = ['BOLD', 'CALM', 'FAST', 'NEAT'];
      let i = 0;
      btn.innerHTML = `<span>${words[0]}</span>`;
      const s = btn.querySelector('span');
      const spin = () => {
        pulseClass(s, 'is-spin', 360);
        setTimeout(() => { i = (i + 1) % words.length; s.textContent = words[i]; }, 150);
      };
      btn.addEventListener('click', spin);
      wrap.append(btn);
      triggerDemo = spin;
      break;
    }
    case 'kinetic-quote-pull': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'p4-qp';
      box.innerHTML = '<b>“</b><span>Move with intent</span>';
      const fire = () => { box.classList.add('is-off'); void box.offsetWidth; setTimeout(() => box.classList.remove('is-off'), 70); };
      box.addEventListener('click', fire);
      wrap.append(box);
      triggerDemo = fire;
      break;
    }

    // ── 04 SCR ─────────────────────────────────────────────────────────────
    case 'scroll-timeline-dots': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-std';
      const sid = uid('std');
      f.innerHTML = `<div class="dots"><i></i><i></i><i></i><i></i></div><span class="lbl">Sec 02</span><label for="${sid}" class="sr-only">Scroll section</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="35">`;
      const dots = [...f.querySelectorAll('i')];
      const lbl = f.querySelector('.lbl');
      const inp = f.querySelector('input');
      const setP = (v) => {
        const idx = Math.min(3, Math.floor((v / 100) * 4));
        dots.forEach((d, k) => d.classList.toggle('is-on', k === idx));
        lbl.textContent = `Sec 0${idx + 1}`;
      };
      setP(35);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '88'; setP(88); setTimeout(() => { inp.value = '35'; setP(35); }, 900); };
      break;
    }
    case 'sticky-table-header': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-sth';
      const sid = uid('sth');
      f.innerHTML = `<div class="vp"><div class="hd">ITEM</div><div class="rows"><i>Alpha</i><i>Beta</i><i>Gamma</i><i>Delta</i></div></div><label for="${sid}" class="sr-only">Scroll table</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="0">`;
      const rows = f.querySelector('.rows');
      const hd = f.querySelector('.hd');
      const inp = f.querySelector('input');
      const setP = (v) => { rows.style.transform = `translateY(${-Math.round(v * 0.36)}px)`; hd.classList.toggle('is-sh', v > 15); };
      setP(0);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '90'; setP(90); setTimeout(() => { inp.value = '0'; setP(0); }, 900); };
      break;
    }
    case 'scroll-linked-rotation': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-slr';
      const sid = uid('slr');
      f.innerHTML = `<svg class="st" viewBox="0 0 48 48"><path d="M24 2 L28 18 L46 24 L28 30 L24 46 L20 30 L2 24 L20 18 Z"/></svg><label for="${sid}" class="sr-only">Rotate star</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="12">`;
      const st = f.querySelector('.st');
      const inp = f.querySelector('input');
      const setP = (v) => { st.style.transform = `rotate(${Math.round(v * 3.6)}deg)`; };
      setP(12);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '12'; setP(12); }, 900); };
      break;
    }
    case 'rubber-band-overscroll': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-rbo';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Pull rubber-band overscroll');
      f.innerHTML = '<div class="cards"><i>01</i><i>02</i></div>';
      const fire = () => pulseClass(f, 'is-pull', 720);
      f.addEventListener('click', fire);
      wrap.append(f);
      triggerDemo = fire;
      break;
    }
    case 'scroll-blur-backstack': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-sbb';
      const sid = uid('sbb');
      f.innerHTML = `<div class="vp"><div class="bg">BACK</div><div class="fg">FRONT</div></div><label for="${sid}" class="sr-only">Scrub backstack blur</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="35">`;
      const bg = f.querySelector('.bg');
      const fg = f.querySelector('.fg');
      const inp = f.querySelector('input');
      const setP = (v) => {
        const t = v / 100;
        fg.style.transform = `translateY(${Math.round((1 - t) * 28)}px)`;
        bg.style.transform = `scale(${(1 - t * 0.1).toFixed(2)})`;
        bg.style.filter = `blur(${(t * 2.5).toFixed(1)}px)`;
      };
      setP(35);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '20'; setP(20); }, 920); };
      break;
    }

    // ── 05 TRN ─────────────────────────────────────────────────────────────
    case 'circular-fan-sweep': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-cfs';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Sweep circular fan wipe');
      f.innerHTML = '<div class="a">A</div><div class="b">B</div>';
      f.addEventListener('click', () => f.classList.toggle('is-b'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-b', 1000);
      break;
    }
    case 'origami-corner-unfold': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-ocu';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Unfold origami note');
      f.innerHTML = '<div class="ghost"><span>Unfold</span></div><div class="sh">UNFOLDED</div>';
      f.addEventListener('click', () => f.classList.toggle('is-open'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 1000);
      break;
    }
    case 'push-slide-carousel': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-psc';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Push slide carousel');
      f.innerHTML = '<div class="trk"><span class="s1">A</span><span class="s2">B</span></div>';
      f.addEventListener('click', () => f.classList.toggle('is-b'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-b', 960);
      break;
    }

    // ── 06 CUR ─────────────────────────────────────────────────────────────
    case 'color-picker-pipette': {
      const f = document.createElement('div');
      f.className = 'p4-pip';
      f.innerHTML = '<div class="bar"></div><i class="dot"></i>';
      const dot = f.querySelector('.dot');
      const set = (t) => {
        const clamped = Math.max(0, Math.min(1, t));
        dot.style.left = `${(clamped * 100).toFixed(1)}%`;
        dot.style.background = `hsl(${Math.round(clamped * 320)}, 82%, 52%)`;
      };
      set(0.08);
      f.addEventListener('pointermove', (e) => { if (!finePtr()) return; const r = f.getBoundingClientRect(); set((e.clientX - r.left) / r.width); });
      wrap.append(f);
      triggerDemo = () => { set(0.68); setTimeout(() => set(0.14), 520); };
      break;
    }
    case 'cursor-gravity-well': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-cgw';
      f.innerHTML = '<i class="d1"></i><i class="d2"></i><i class="d3"></i>';
      const dots = [...f.querySelectorAll('i')];
      const pull = (px, py) => dots.forEach((d, k) => {
        const m = 0.18 + k * 0.1;
        d.style.transform = `translate(${((px - 0.5) * 60 * m).toFixed(1)}px, ${((py - 0.5) * 40 * m).toFixed(1)}px)`;
      });
      f.addEventListener('pointermove', (e) => { if (!finePtr()) return; const r = f.getBoundingClientRect(); pull((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
      f.addEventListener('pointerleave', () => pull(0.5, 0.5));
      wrap.append(f);
      triggerDemo = () => { pull(0.88, 0.25); setTimeout(() => pull(0.5, 0.5), 680); };
      break;
    }
    case 'card-depth-parallax': {
      const card = document.createElement('div');
      card.className = 'p4-cdp';
      card.innerHTML = '<i class="ring"></i><strong>DEPTH</strong><b class="dot"></b>';
      const set = (px, py) => {
        card.style.setProperty('--cx', (px - 0.5).toFixed(2));
        card.style.setProperty('--cy', (py - 0.5).toFixed(2));
      };
      card.addEventListener('pointermove', (e) => { if (!finePtr()) return; const r = card.getBoundingClientRect(); set((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
      card.addEventListener('pointerleave', () => set(0.5, 0.5));
      wrap.append(card);
      triggerDemo = () => { set(0.92, 0.2); setTimeout(() => set(0.5, 0.5), 760); };
      break;
    }
    case 'hover-underline-track': {
      const nav = document.createElement('div');
      nav.className = 'p4-hut';
      const ln = document.createElement('i');
      nav.append(ln);
      let idx = 0;
      const items = ['Work', 'Lab', 'Bio'].map((t, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = t;
        b.addEventListener('pointerenter', () => { if (finePtr()) move(k); });
        b.addEventListener('click', () => move(k));
        nav.append(b);
        return b;
      });
      const move = (k) => {
        idx = k % 3;
        const b = items[idx];
        ln.style.left = `${b.offsetLeft}px`;
        ln.style.width = `${b.offsetWidth}px`;
      };
      requestAnimationFrame(() => move(0));
      wrap.append(nav);
      triggerDemo = () => move(idx + 1);
      break;
    }

    // ── 07 IMG ─────────────────────────────────────────────────────────────
    case 'color-channel-split': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'p4-ccs';
      box.innerHTML = '<i class="r"></i><i class="c"></i><b>RISO</b>';
      const fire = () => pulseClass(box, 'is-on', 760);
      box.addEventListener('click', fire);
      wrap.append(box);
      triggerDemo = fire;
      break;
    }
    case 'split-ribbon-unroll': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-sru';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Unroll ribbon poster');
      f.innerHTML = '<i class="p1"></i><i class="p2"></i><i class="p3"></i>';
      f.addEventListener('click', () => f.classList.toggle('is-roll'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-roll', 960);
      break;
    }
    case 'crop-handle-frame': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-chf';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle crop frame');
      f.innerHTML = '<div class="box"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i></div>';
      f.addEventListener('click', () => f.classList.toggle('is-crop'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-crop', 960);
      break;
    }
    case 'halftone-dot-fade': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-hdf';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Fade halftone dots');
      f.innerHTML = '<span class="art">CLEAR</span><i class="scr"></i>';
      f.addEventListener('click', () => f.classList.toggle('is-clear'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-clear', 960);
      break;
    }

    // ── 08 LDR ─────────────────────────────────────────────────────────────
    case 'liquid-bottle-fill': {
      wrap.innerHTML = '<div class="p4-lbf" role="status" aria-label="Filling"><i></i><span>64%</span></div>';
      break;
    }
    case 'pendulum-swing-dot': {
      wrap.innerHTML = '<div class="p4-pen" role="status" aria-label="Swinging"><i class="arm"><b></b></i></div>';
      break;
    }
    case 'tri-ring-chase': {
      wrap.innerHTML = '<div class="p4-trc" role="status" aria-label="Loading"><i class="r1"></i><i class="r2"></i><i class="r3"></i></div>';
      break;
    }

    // ── 09 SVG ─────────────────────────────────────────────────────────────
    case 'paper-plane-loop': {
      wrap.innerHTML = '<div class="p4-ppl"><svg viewBox="0 0 120 58"><path d="M26 29 C26 8, 56 8, 60 29 C64 50, 94 50, 94 29 C94 8, 64 8, 60 29 C56 50, 26 50, 26 29"/></svg><i>➤</i></div>';
      break;
    }
    case 'envelope-seal-open': {
      const f = document.createElement('div');
      f.className = 'p4-env';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Open envelope');
      f.innerHTML = '<i class="card">Hi!</i><i class="bod"></i><i class="flap"></i>';
      f.addEventListener('click', () => f.classList.toggle('is-open'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 980);
      break;
    }
    case 'thermometer-rise': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p4-thm';
      btn.setAttribute('aria-label', 'Toggle temperature');
      btn.innerHTML = '<div class="tube"><i class="col"></i></div><b class="bulb"></b>';
      btn.addEventListener('click', () => btn.classList.toggle('is-hot'));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-hot', 960);
      break;
    }
    case 'scissor-cut-line': {
      const f = document.createElement('div');
      f.className = 'p4-cut';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Cut dashed line');
      f.innerHTML = '<i class="ln"></i><i class="cv"></i><b>✂</b>';
      const fire = () => pulseClass(f, 'is-cut', 900);
      f.addEventListener('click', fire);
      wrap.append(f);
      triggerDemo = fire;
      break;
    }

    // ── 10 3D ──────────────────────────────────────────────────────────────
    case 'domino-chain-fall': {
      const box = document.createElement('div');
      box.className = 'p4-dom';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Tip domino chain');
      box.innerHTML = Array.from({ length: 5 }, (_, k) => `<i style="transition-delay:${k * 70}ms"></i>`).join('');
      box.addEventListener('click', () => box.classList.toggle('is-fall'));
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-fall', 1050);
      break;
    }
    case 'cylinder-drum-rotate': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p4-cyl';
      btn.setAttribute('aria-label', 'Spin 3D drum');
      btn.innerHTML = '<div class="dr"><span class="f1">UI</span><span class="f2">FX</span><span class="f3">3D</span></div>';
      const dr = btn.querySelector('.dr');
      let deg = 0;
      const spin = () => { deg -= 120; dr.style.transform = `rotateX(${deg}deg)`; };
      btn.addEventListener('click', spin);
      wrap.append(btn);
      triggerDemo = spin;
      break;
    }
    case 'shadow-sun-dial': {
      wrap.innerHTML = '<div class="lp-frame p4-sun"><i class="orb"></i><i class="shd"></i><b class="blk"></b></div>';
      break;
    }

    // ── 11 FX ──────────────────────────────────────────────────────────────
    case 'vhs-tracking-noise': {
      wrap.innerHTML = '<div class="lp-frame p4-vhs"><i class="band"></i><span>REC ●</span></div>';
      break;
    }
    case 'matrix-rain-dots': {
      wrap.innerHTML = '<div class="lp-frame p4-mtx"><i style="left:16%"></i><i style="left:33%;animation-delay:-0.9s"></i><i style="left:50%;animation-delay:-1.7s"></i><i style="left:67%;animation-delay:-0.4s"></i><i style="left:84%;animation-delay:-1.2s"></i><span>01</span></div>';
      break;
    }

    // ── 12 DATA ────────────────────────────────────────────────────────────
    case 'lollipop-stem-chart': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p4-lol';
      const hs = [0.45, 0.85, 0.62, 0.96, 0.54];
      btn.innerHTML = hs.map((h, k) => `<span style="--h:${h};transition-delay:${k * 55}ms"><i></i><b></b></span>`).join('');
      const replay = () => { btn.classList.add('is-zero'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-zero'), 80); };
      btn.addEventListener('click', replay);
      wrap.append(btn);
      triggerDemo = replay;
      break;
    }
    case 'scatter-bubble-pop': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p4-sbp';
      const pts = [[18, 62, 14, '#ef4423'], [38, 34, 20, '#2a67ee'], [58, 56, 16, '#1b7847'], [76, 26, 22, '#c2316b'], [88, 68, 12, '#141414']];
      btn.innerHTML = pts.map(([x, y, s, c], k) => `<i style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;background:${c};transition-delay:${k * 65}ms"></i>`).join('');
      const replay = () => { btn.classList.add('is-zero'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-zero'), 80); };
      btn.addEventListener('click', replay);
      wrap.append(btn);
      triggerDemo = replay;
      break;
    }
    case 'stacked-area-trend': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p4-sat';
      btn.innerHTML = '<svg viewBox="0 0 160 66"><polygon class="a1" points="0,66 0,48 40,36 80,42 120,24 160,18 160,66"/><polygon class="a2" points="0,66 0,58 40,50 80,52 120,40 160,36 160,66"/></svg>';
      const replay = () => { btn.classList.add('is-zero'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-zero'), 80); };
      btn.addEventListener('click', replay);
      wrap.append(btn);
      triggerDemo = replay;
      break;
    }
    case 'speedometer-arc-tick': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p4-spd';
      btn.innerHTML = '<svg viewBox="0 0 110 66"><path class="g" d="M12 56 A43 43 0 0 1 38 16"/><path class="y" d="M40 15 A43 43 0 0 1 70 15"/><path class="r" d="M72 16 A43 43 0 0 1 98 56"/></svg><i class="ndl"></i><small>Mid</small>';
      const ndl = btn.querySelector('.ndl');
      const lbl = btn.querySelector('small');
      const vals = [[-58, 'Eco'], [0, 'Mid'], [58, 'Peak']];
      let i = 1;
      const set = () => { ndl.style.transform = `translateX(-50%) rotate(${vals[i][0]}deg)`; lbl.textContent = vals[i][1]; };
      set();
      const next = () => { i = (i + 1) % 3; set(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }

    // ── 13 FRM ─────────────────────────────────────────────────────────────
    case 'emoji-mood-slider': {
      const row = document.createElement('div');
      row.className = 'p4-emo';
      let i = 1;
      const btns = ['😐', '🙂', '😄'].map((e, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = e;
        b.addEventListener('click', () => set(k));
        row.append(b);
        return b;
      });
      const set = (k) => { i = k % 3; btns.forEach((b, j) => b.classList.toggle('is-on', j === i)); };
      set(1);
      wrap.append(row);
      triggerDemo = () => set(i + 1);
      break;
    }
    case 'mention-autocomplete': {
      const box = document.createElement('div');
      box.className = 'p4-mnt';
      box.innerHTML = '<div class="pop"><b>@maya</b><small>@alex</small></div><button type="button" class="inp">Say hi to <span>@</span></button>';
      box.querySelector('.inp').addEventListener('click', () => box.classList.toggle('is-open'));
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-open', 980);
      break;
    }
    case 'star-pill-feedback': {
      const row = document.createElement('div');
      row.className = 'p4-spf';
      let up = 4;
      row.innerHTML = '<button type="button" class="y"><i>👍</i><span>4</span></button><button type="button" class="n"><i>👎</i></button>';
      const yb = row.querySelector('.y');
      const cnt = yb.querySelector('span');
      const nb = row.querySelector('.n');
      const tapY = () => { yb.classList.add('is-on'); nb.classList.remove('is-on'); up++; cnt.textContent = String(up); };
      yb.addEventListener('click', tapY);
      nb.addEventListener('click', () => { nb.classList.add('is-on'); yb.classList.remove('is-on'); });
      wrap.append(row);
      triggerDemo = tapY;
      break;
    }
    case 'toggle-switch-lock': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p4-lsw';
      btn.setAttribute('role', 'switch');
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Toggle lock switch');
      btn.innerHTML = '<i class="kn">🔒</i>';
      const kn = btn.querySelector('.kn');
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
        kn.textContent = on ? '🔓' : '🔒';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 14 LYT ─────────────────────────────────────────────────────────────
    case 'focus-trap-spotlight': {
      const row = document.createElement('div');
      row.className = 'p4-fts';
      let i = 0;
      const cs = ['01', '02', '03'].map((t, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = t;
        b.addEventListener('click', () => set(k));
        row.append(b);
        return b;
      });
      const set = (k) => { i = k % 3; cs.forEach((c, j) => c.classList.toggle('is-on', j === i)); };
      set(0);
      wrap.append(row);
      triggerDemo = () => set(i + 1);
      break;
    }
    case 'pull-to-refresh-band': {
      const f = document.createElement('div');
      f.className = 'lp-frame p4-ptr';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Pull to refresh');
      f.innerHTML = '<div class="arc">Synced ✓</div><span class="lbl">Tap to pull ↓</span>';
      const fire = () => pulseClass(f, 'is-pull', 1050);
      f.addEventListener('click', fire);
      wrap.append(f);
      triggerDemo = fire;
      break;
    }
    default:
      return null;
  }

  return triggerDemo;
}
