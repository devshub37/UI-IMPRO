// Pack 7: 33 fresh, unique interactive demos across 11 categories (438 -> 471 total).
export function buildPack7Demo(anim, wrap, { uid, reduced, finePtr, pulseClass }) {
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 01 BTN ─────────────────────────────────────────────────────────────
    case 'shredder-action-btn': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-shred';
      btn.setAttribute('aria-label', 'Shred ticket');
      btn.innerHTML = '<span class="tkt">DRAFT</span><span class="slit">Discard</span><span class="strips"><i></i><i></i><i></i><i></i><i></i></span>';
      const fire = () => pulseClass(btn, 'is-shred', 960);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'biometric-scan-btn': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-bio';
      btn.setAttribute('aria-label', 'Verify biometric print');
      btn.innerHTML = '<span class="fp"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M6 15a8 8 0 0 1 16 0"/><path d="M9 17a5 5 0 0 1 10 0"/><path d="M12 19a2 2 0 0 1 4 0"/><path d="M14 14v8"/></svg><i class="beam"></i></span><b>Verify</b>';
      const lbl = btn.querySelector('b');
      let busy = false;
      const run = () => {
        if (busy) return;
        busy = true;
        btn.classList.remove('is-ok');
        btn.classList.add('is-scan');
        lbl.textContent = 'Scanning…';
        setTimeout(() => {
          btn.classList.remove('is-scan');
          btn.classList.add('is-ok');
          lbl.textContent = 'Verified';
          setTimeout(() => {
            btn.classList.remove('is-ok');
            lbl.textContent = 'Verify';
            busy = false;
          }, 820);
        }, reduced() ? 40 : 540);
      };
      btn.addEventListener('click', run);
      wrap.append(btn);
      triggerDemo = run;
      break;
    }
    case 'pin-tack-btn': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-tack';
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = '<span class="pin"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10l-1.5 5 2.5 3H6l2.5-3z"/><line x1="12" y1="12" x2="12" y2="21"/></svg><i></i></span><b>Pin</b>';
      const lbl = btn.querySelector('b');
      const flip = () => {
        const on = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(on));
        lbl.textContent = on ? 'Pinned' : 'Pin';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 03 TXT ─────────────────────────────────────────────────────────────
    case 'spoiler-dust-text': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-splr';
      btn.setAttribute('aria-label', 'Reveal hidden spoiler text');
      const pts = [
        [10, 22, -24, -14], [24, 14, -12, -22], [38, 28, -4, 18], [52, 16, 6, -24],
        [66, 26, 10, 20], [80, 14, 18, -18], [94, 24, 26, 16], [112, 18, 28, -12],
        [18, 30, -20, 16], [46, 20, -6, -18], [72, 20, 8, -20], [102, 28, 22, 18],
        [30, 22, -16, 10], [60, 28, 4, 22], [88, 20, 16, -16], [118, 24, 28, 12],
      ];
      btn.innerHTML = '<span class="word">SECRET</span><span class="dust" aria-hidden="true">' +
        pts.map(([x, y, dx, dy], i) => `<i style="left:${x}px;top:${y}px;--dx:${dx}px;--dy:${dy}px;animation-delay:${i * 70}ms"></i>`).join('') +
        '</span>';
      const flip = () => btn.classList.toggle('is-open');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-open', 1050);
      break;
    }
    case 'rubber-letter-stretch': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-rub';
      btn.setAttribute('aria-label', 'Bounce letters');
      btn.innerHTML = [...'BOING'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
      const fire = () => pulseClass(btn, 'is-go', 660);
      btn.addEventListener('click', fire);
      btn.addEventListener('pointerenter', () => { if (finePtr() && !reduced()) fire(); });
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'gooey-text-morph': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-goo';
      btn.setAttribute('aria-label', 'Morph word between Wait and Live');
      btn.innerHTML = '<span class="stage"><b class="w1">WAIT</b><b class="w2">LIVE</b></span>';
      const flip = () => btn.classList.toggle('is-alt');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 04 SCR ─────────────────────────────────────────────────────────────
    case 'scroll-shape-morph': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-shm';
      const sid = uid('shm');
      f.innerHTML = `<i class="poly"></i><span class="lbl">Square</span><label for="${sid}" class="sr-only">Morph shape on scroll</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="0">`;
      const poly = f.querySelector('.poly');
      const lbl = f.querySelector('.lbl');
      const inp = f.querySelector('input');
      // 16 vertices around center (50%, 50%): square -> 8-point starburst
      const sq = [
        [50, 14], [68, 14], [86, 14], [86, 32],
        [86, 50], [86, 68], [86, 86], [68, 86],
        [50, 86], [32, 86], [14, 86], [14, 68],
        [14, 50], [14, 32], [14, 14], [32, 14],
      ];
      const st = Array.from({ length: 16 }, (_, k) => {
        const ang = (k * Math.PI) / 8 - Math.PI / 2;
        const rad = k % 2 === 0 ? 44 : 21;
        return [50 + Math.cos(ang) * rad, 50 + Math.sin(ang) * rad];
      });
      const setP = (v) => {
        const t = Math.max(0, Math.min(1, v / 100));
        const pts = sq.map(([x0, y0], k) => {
          const x = x0 + (st[k][0] - x0) * t;
          const y = y0 + (st[k][1] - y0) * t;
          return `${x.toFixed(1)}% ${y.toFixed(1)}%`;
        }).join(', ');
        poly.style.clipPath = `polygon(${pts})`;
        poly.style.transform = `rotate(${(t * 22.5).toFixed(1)}deg)`;
        lbl.textContent = t < 0.35 ? 'Square' : t < 0.72 ? 'Octagon' : 'Starburst';
      };
      setP(0);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '0'; setP(0); }, 950); };
      break;
    }
    case 'scroll-exploded-layers': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-exp';
      const sid = uid('exp');
      f.innerHTML = `<div class="stk"><i class="l3"><b>3D</b></i><i class="l2"><b>FX</b></i><i class="l1"><b>UI</b></i></div><label for="${sid}" class="sr-only">Separate stacked layers</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="15">`;
      const l1 = f.querySelector('.l1');
      const l2 = f.querySelector('.l2');
      const l3 = f.querySelector('.l3');
      const inp = f.querySelector('input');
      const setP = (v) => {
        const t = v / 100;
        const d = Math.round(t * 22);
        l1.style.transform = `translateY(${-d}px) rotateX(48deg) rotateZ(-28deg)`;
        l2.style.transform = `translateY(0px) rotateX(48deg) rotateZ(-28deg)`;
        l3.style.transform = `translateY(${d}px) rotateX(48deg) rotateZ(-28deg)`;
        f.classList.toggle('is-open', t > 0.35);
      };
      setP(15);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '95'; setP(95); setTimeout(() => { inp.value = '15'; setP(15); }, 960); };
      break;
    }
    case 'scroll-video-scrub': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-frms';
      const sid = uid('frms');
      f.innerHTML = `<div class="track">${[0, 1, 2, 3, 4, 5].map(() => '<i></i>').join('')}<b class="orb"></b></div><span class="fc">F01</span><label for="${sid}" class="sr-only">Scrub sequence frames</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="0">`;
      const orb = f.querySelector('.orb');
      const dots = [...f.querySelectorAll('.track i')];
      const fc = f.querySelector('.fc');
      const inp = f.querySelector('input');
      const pts = [[12, 30], [42, 16], [72, 8], [102, 8], [132, 16], [160, 30]];
      const setP = (v) => {
        const idx = Math.min(5, Math.floor((v / 100) * 5.99));
        const [x, y] = pts[idx];
        orb.style.transform = `translate(${x}px, ${y}px)`;
        dots.forEach((d, k) => d.classList.toggle('is-on', k <= idx));
        fc.textContent = `F0${idx + 1}`;
      };
      setP(0);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '90'; setP(90); setTimeout(() => { inp.value = '0'; setP(0); }, 920); };
      break;
    }

    // ── 05 TRN ─────────────────────────────────────────────────────────────
    case 'skew-slash-wipe': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-skw';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Trigger skewed wipe transition');
      f.innerHTML = '<div class="sa">A</div><div class="sb">B</div><i class="band"></i>';
      const fire = () => f.classList.toggle('is-b');
      f.addEventListener('click', fire);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fire(); } });
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-b', 950);
      break;
    }
    case 'card-swap-orbit': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-orb';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Swap cards along orbit');
      f.innerHTML = '<div class="c ca">01</div><div class="c cb">02</div>';
      const swap = () => f.classList.toggle('is-swp');
      f.addEventListener('click', swap);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); swap(); } });
      wrap.append(f);
      triggerDemo = swap;
      break;
    }
    case 'radial-starburst-reveal': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-stb';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle starburst iris reveal');
      f.innerHTML = '<div class="sa">OLD</div><div class="sb">NEW</div>';
      const flip = () => f.classList.toggle('is-open');
      f.addEventListener('click', flip);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 980);
      break;
    }

    // ── 06 CUR ─────────────────────────────────────────────────────────────
    case 'cursor-spark-burst': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-spk';
      f.innerHTML = '<span>Tap anywhere</span>';
      const burst = (x, y) => {
        if (reduced()) return;
        const cols = ['#ef4423', '#2a67ee', '#141414', '#eab01e', '#ef4423', '#2a67ee'];
        const ring = document.createElement('span');
        ring.className = 'ring';
        ring.style.left = `${x}px`;
        ring.style.top = `${y}px`;
        ring.innerHTML = cols.map((c, k) => `<i style="--a:${k * 60}deg;background:${c}"></i>`).join('');
        f.append(ring);
        setTimeout(() => ring.remove(), 480);
      };
      f.addEventListener('pointerdown', (e) => {
        const r = f.getBoundingClientRect();
        burst(((e.clientX - r.left) / r.width) * f.offsetWidth, ((e.clientY - r.top) / r.height) * f.offsetHeight);
      });
      wrap.append(f);
      let si = 0;
      const pts = [[54, 40], [142, 42], [98, 74]];
      triggerDemo = () => { const [x, y] = pts[si++ % pts.length]; burst(x, y); };
      break;
    }
    case 'cursor-flashlight-xray': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-xray';
      f.innerHTML = '<div class="top"><span>UI CARD</span></div><div class="bp"><i></i><b>196 × 112</b></div>';
      const bp = f.querySelector('.bp');
      const setXY = (x, y) => {
        bp.style.setProperty('--xx', `${x}px`);
        bp.style.setProperty('--xy', `${y}px`);
      };
      setXY(98, 56);
      f.addEventListener('pointermove', (e) => {
        if (!finePtr()) return;
        const r = f.getBoundingClientRect();
        setXY(((e.clientX - r.left) / r.width) * f.offsetWidth, ((e.clientY - r.top) / r.height) * f.offsetHeight);
      });
      wrap.append(f);
      triggerDemo = () => { setXY(146, 56); setTimeout(() => setXY(52, 56), 440); };
      break;
    }
    case 'cursor-marquee-select': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-mrq';
      const pts = [[56, 36], [136, 36], [56, 76], [136, 76]];
      f.innerHTML = pts.map(([x, y]) => `<i class="dot" style="left:${x - 8}px;top:${y - 8}px"></i>`).join('') + '<span class="sel"></span>';
      const dots = [...f.querySelectorAll('.dot')];
      const sel = f.querySelector('.sel');
      const drawBox = (x1, y1, x2, y2) => {
        const l = Math.min(x1, x2), t = Math.min(y1, y2), w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
        sel.style.opacity = w > 4 && h > 4 ? '1' : '0';
        sel.style.left = `${l}px`;
        sel.style.top = `${t}px`;
        sel.style.width = `${w}px`;
        sel.style.height = `${h}px`;
        dots.forEach((d, k) => {
          const [px, py] = pts[k];
          d.classList.toggle('is-hit', px >= l && px <= l + w && py >= t && py <= t + h);
        });
      };
      let drag = null;
      f.addEventListener('pointerdown', (e) => {
        const r = f.getBoundingClientRect();
        drag = [((e.clientX - r.left) / r.width) * f.offsetWidth, ((e.clientY - r.top) / r.height) * f.offsetHeight];
        drawBox(drag[0], drag[1], drag[0], drag[1]);
      });
      f.addEventListener('pointermove', (e) => {
        if (!drag || !finePtr()) return;
        const r = f.getBoundingClientRect();
        drawBox(drag[0], drag[1], ((e.clientX - r.left) / r.width) * f.offsetWidth, ((e.clientY - r.top) / r.height) * f.offsetHeight);
      });
      const endDrag = () => { drag = null; };
      f.addEventListener('pointerup', endDrag);
      f.addEventListener('pointerleave', endDrag);
      wrap.append(f);
      triggerDemo = () => {
        drawBox(38, 22, 152, 86);
        setTimeout(() => drawBox(0, 0, 0, 0), 920);
      };
      break;
    }

    // ── 07 IMG ─────────────────────────────────────────────────────────────
    case 'scratch-foil-reveal': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-scrf';
      const mid = uid('scrf');
      f.innerHTML = `<div class="prize"><b>★ WON</b></div><svg class="foil" viewBox="0 0 196 112" aria-hidden="true"><defs><pattern id="${mid}-p" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="#c7c3ba"/><rect width="4" height="8" fill="#dad6ce"/></pattern><mask id="${mid}-m"><rect width="196" height="112" fill="white"/><g class="cuts"></g></mask></defs><rect width="196" height="112" fill="url(#${mid}-p)" mask="url(#${mid}-m)"/><text x="98" y="61" text-anchor="middle" fill="#5c5850" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" mask="url(#${mid}-m)">SCRATCH</text></svg>`;
      const cuts = f.querySelector('.cuts');
      const stamp = (x, y) => {
        if (cuts.children.length > 26) cuts.innerHTML = '';
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', String(x));
        c.setAttribute('cy', String(y));
        c.setAttribute('r', '18');
        c.setAttribute('fill', 'black');
        cuts.append(c);
      };
      let down = false;
      f.addEventListener('pointerdown', (e) => {
        down = true;
        const r = f.getBoundingClientRect();
        stamp(((e.clientX - r.left) / r.width) * 196, ((e.clientY - r.top) / r.height) * 112);
      });
      f.addEventListener('pointermove', (e) => {
        if (!down && !finePtr()) return;
        if (!down) return;
        const r = f.getBoundingClientRect();
        stamp(((e.clientX - r.left) / r.width) * 196, ((e.clientY - r.top) / r.height) * 112);
      });
      window.addEventListener('pointerup', () => { down = false; });
      f.addEventListener('dblclick', () => { cuts.innerHTML = ''; });
      wrap.append(f);
      triggerDemo = () => {
        cuts.innerHTML = '';
        [[64, 56], [96, 54], [128, 56]].forEach(([x, y], k) => setTimeout(() => stamp(x, y), k * 140));
        setTimeout(() => { cuts.innerHTML = ''; }, 1020);
      };
      break;
    }
    case 'negative-film-invert': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-neg';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Develop negative film frame');
      f.innerHTML = '<div class="pic"><svg viewBox="0 0 120 68" aria-hidden="true"><rect width="120" height="68" fill="#dbeafe"/><circle cx="88" cy="22" r="11" fill="#ef4423"/><polygon points="10,68 48,26 84,68" fill="#1b7847"/><polygon points="52,68 82,34 114,68" fill="#2a67ee"/></svg></div>';
      const flip = () => f.classList.toggle('is-pos');
      f.addEventListener('click', flip);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'aperture-blades-open': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-apt';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Open camera aperture blades');
      f.innerHTML = '<div class="shot"><b>SHOT</b></div><div class="iris">' +
        Array.from({ length: 6 }, (_, i) => `<i style="--i:${i}"></i>`).join('') +
        '</div>';
      const flip = () => f.classList.toggle('is-open');
      f.addEventListener('click', flip);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 980);
      break;
    }

    // ── 09 SVG ─────────────────────────────────────────────────────────────
    case 'rocket-exhaust-draw': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-rkt';
      btn.setAttribute('aria-label', 'Ignite rocket thruster');
      btn.innerHTML = '<svg viewBox="0 0 64 56" aria-hidden="true"><g class="ship"><path class="bd" d="M36 10c8 2 12 8 10 16l-10 10-12-12z"/><circle cx="38" cy="20" r="3" class="win"/><path class="fin" d="M26 22l-7 3 4 4zM34 30l-3 7-4-4z"/></g><path class="ex e1" d="M22 34c-5 5-8 8-12 12"/><path class="ex e2" d="M25 38c-4 5-6 8-9 11"/><path class="ex e3" d="M18 31c-4 4-7 6-10 8"/></svg>';
      const fire = () => pulseClass(btn, 'is-go', 820);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'umbrella-pop-open': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-umb';
      btn.setAttribute('aria-label', 'Open umbrella canopy');
      btn.innerHTML = '<svg viewBox="0 0 64 58" aria-hidden="true"><path class="shaft" d="M32 10v34a5 5 0 0 1-10 0"/><g class="can"><path class="top" d="M8 28a24 20 0 0 1 48 0z"/><path class="rib" d="M32 8v20M20 12l4 16M44 12l-4 16"/></g><circle class="run" cx="32" cy="34" r="3"/></svg>';
      const flip = () => btn.classList.toggle('is-open');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'key-turn-unlock': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-key';
      btn.setAttribute('aria-label', 'Insert and turn key');
      btn.innerHTML = '<svg viewBox="0 0 88 46" aria-hidden="true"><g class="ky"><circle cx="16" cy="23" r="7"/><path d="M23 23h20v5h-4v-3h-4v3"/></g><g class="cyl"><circle cx="62" cy="23" r="14"/><rect x="60" y="16" width="4" height="14" rx="2"/></g><circle class="led" cx="80" cy="11" r="3.5"/></svg>';
      const flip = () => btn.classList.toggle('is-open');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 10 3D ──────────────────────────────────────────────────────────────
    case 'gyroscope-rings-spin': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-gyro';
      btn.setAttribute('aria-label', 'Pause or resume 3D gimbal');
      btn.innerHTML = '<span class="ax"><i class="r1"></i><i class="r2"></i><i class="r3"></i><b class="core"></b></span>';
      btn.addEventListener('click', () => btn.classList.toggle('is-paused'));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-boost', 850);
      break;
    }
    case 'boarding-fold-crease': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-bpass';
      btn.setAttribute('aria-label', 'Fold boarding pass stub');
      btn.innerHTML = '<span class="bot"><b>GATE A4</b></span><span class="top"><span>SFO → NYC</span></span>';
      const flip = () => btn.classList.toggle('is-fold');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'pocket-map-unfold': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-pmap';
      btn.setAttribute('aria-label', 'Unfold 4-panel pocket map');
      btn.innerHTML = '<span class="q q1">N</span><span class="q q2">E</span><span class="q q3">W</span><span class="q q4">★</span>';
      const flip = () => btn.classList.toggle('is-open');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 11 FX ──────────────────────────────────────────────────────────────
    case 'topo-contour-pulse': {
      wrap.innerHTML = '<div class="lp-frame p7-topo"><svg viewBox="0 0 196 112" aria-hidden="true"><path class="c1" d="M36 56c0-26 28-40 62-40s62 14 62 40-28 40-62 40-62-14-62-40z"/><path class="c2" d="M52 56c0-18 20-28 46-28s46 10 46 28-20 28-46 28-46-10-46-28z"/><path class="c3" d="M68 56c0-11 13-17 30-17s30 6 30 17-13 17-30 17-30-6-30-17z"/><path class="c4" d="M84 56c0-5 6-8 14-8s14 3 14 8-6 8-14 8-14-3-14-8z"/></svg></div>';
      break;
    }
    case 'rain-glass-streaks': {
      wrap.innerHTML = '<div class="lp-frame p7-rgl">' +
        [14, 34, 58, 86, 114, 144, 172].map((x, i) => `<i style="left:${x}px;animation-delay:${-i * 0.35}s;animation-duration:${1.3 + (i % 3) * 0.4}s"></i>`).join('') +
        '<span>RAIN</span></div>';
      break;
    }
    case 'plasma-orb-rings': {
      wrap.innerHTML = '<div class="lp-frame p7-plsm"><i class="h1"></i><i class="h2"></i><span>GLOW</span></div>';
      break;
    }

    // ── 13 FRM ─────────────────────────────────────────────────────────────
    case 'pin-dot-lock-entry': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-pinpad';
      btn.setAttribute('aria-label', 'Enter PIN dot');
      btn.innerHTML = '<span class="pips"><i></i><i></i><i></i><i></i></span><small>Tap PIN</small>';
      const pips = [...btn.querySelectorAll('i')];
      const lbl = btn.querySelector('small');
      let count = 2;
      const paint = () => {
        pips.forEach((p, k) => p.classList.toggle('is-on', k < count));
        const ok = count === 4;
        btn.classList.toggle('is-ok', ok);
        lbl.textContent = ok ? 'Unlocked ✓' : 'Tap PIN';
      };
      paint();
      const step = () => {
        count = count >= 4 ? 1 : count + 1;
        paint();
      };
      btn.addEventListener('click', step);
      wrap.append(btn);
      triggerDemo = step;
      break;
    }
    case 'ai-prompt-chip-insert': {
      const box = document.createElement('div');
      box.className = 'p7-aichip';
      box.innerHTML = '<div class="bar"><span class="val">Ask AI…</span><button type="button" class="go" aria-label="Send prompt">↑</button></div><div class="chips"><button type="button">Summarize</button><button type="button">Polish</button></div>';
      const val = box.querySelector('.val');
      const chips = [...box.querySelectorAll('.chips button')];
      let ci = 0;
      const pick = (text) => {
        val.textContent = text;
        box.classList.add('is-set');
        pulseClass(val, 'is-pop', 260);
      };
      chips.forEach((c) => c.addEventListener('click', () => pick(c.textContent)));
      box.querySelector('.go').addEventListener('click', () => {
        box.classList.remove('is-set');
        val.textContent = 'Ask AI…';
      });
      wrap.append(box);
      triggerDemo = () => {
        pick(chips[ci++ % chips.length].textContent);
        setTimeout(() => { box.classList.remove('is-set'); val.textContent = 'Ask AI…'; }, 980);
      };
      break;
    }
    case 'email-domain-complete': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-edom';
      btn.setAttribute('aria-label', 'Complete email domain');
      btn.innerHTML = '<span class="u">alex</span><span class="dom">@ui.dev</span><kbd>Tab</kbd>';
      const flip = () => btn.classList.toggle('is-ok');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-ok', 980);
      break;
    }

    // ── 14 LYT ─────────────────────────────────────────────────────────────
    case 'reasoning-stream-collapse': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-think';
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<span class="hd"><i></i><b>Thought 1.2s</b><em>▾</em></span><span class="bd"><span class="in"><small class="l1">• Reading spec</small><small class="l2">• Checking grid</small></span></span>';
      const hdLbl = btn.querySelector('b');
      const flip = () => {
        const open = btn.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
        hdLbl.textContent = open ? 'Thinking…' : 'Thought 1.2s';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => {
        if (!btn.classList.contains('is-open')) flip();
        setTimeout(() => { if (btn.classList.contains('is-open')) flip(); }, 1050);
      };
      break;
    }
    case 'stack-drilldown-panel': {
      const f = document.createElement('div');
      f.className = 'lp-frame p7-drill';
      f.innerHTML = '<div class="trk"><div class="p p1"><button type="button" class="row"><span>Theme</span><i>›</i></button><span class="row muted">Sound</span></div><div class="p p2"><button type="button" class="row"><i>‹</i><span>Night Mode</span></button><span class="row muted">Obsidian</span></div></div>';
      const flip = () => f.classList.toggle('is-sub');
      f.querySelectorAll('button').forEach((b) => b.addEventListener('click', flip));
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'citation-source-pop': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p7-cite';
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<span class="txt">Sources</span><span class="stk"><i data-n="1"><b>MDN</b></i><i data-n="2"><b>CSS</b></i><i data-n="3"><b>W3C</b></i></span>';
      const flip = () => {
        const open = btn.classList.toggle('is-fan');
        btn.setAttribute('aria-expanded', String(open));
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-fan', 1000);
      break;
    }

    default:
      return null;
  }

  return triggerDemo;
}
