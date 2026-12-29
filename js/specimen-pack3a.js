// Pack 3A (169–204): BTN (+6), UI (+9), TXT (+12), SCR (+9) — 36 demos.
export function buildPack3ADemo(anim, wrap, { uid, finePtr, pulseClass }) {
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 01 BTN (+6 → 42) ───────────────────────────────────────────────────
    case 'tear-ticket-button': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-tear';
      btn.innerHTML = '<span class="a3-tear-l">ADMIT</span><span class="a3-tear-r">01</span>';
      const fire = () => pulseClass(btn, 'is-torn', 920);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'undo-countdown-button': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-undo';
      btn.innerHTML = '<span>Delete</span><i class="a3-undo-bar"></i>';
      const lbl = btn.querySelector('span');
      let t = null;
      const run = () => {
        clearTimeout(t);
        const on = !btn.classList.contains('is-run');
        btn.classList.toggle('is-run', on);
        lbl.textContent = on ? 'Undo' : 'Delete';
        if (on) t = setTimeout(() => { btn.classList.remove('is-run'); lbl.textContent = 'Delete'; }, 1500);
      };
      btn.addEventListener('click', run);
      wrap.append(btn);
      triggerDemo = run;
      break;
    }
    case 'm3-shape-morph-press': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-m3';
      btn.textContent = 'Morph';
      const toggle = () => btn.classList.toggle('is-on');
      btn.addEventListener('click', toggle);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-on', 760);
      break;
    }
    case 'wet-paint-drip': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-drip';
      btn.innerHTML = '<span>Paint</span><i class="d1"></i><i class="d2"></i><i class="d3"></i>';
      const fire = () => pulseClass(btn, 'is-on', 980);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'split-corner-bracket': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-brk';
      btn.innerHTML = '<i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><span>Focus</span>';
      const fire = () => pulseClass(btn, 'is-on', 820);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'double-layer-offset': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-dbl';
      btn.innerHTML = '<i class="a3-dbl-bg" aria-hidden="true"></i><span>Stack</span>';
      const fire = () => pulseClass(btn, 'is-on', 820);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }

    // ── 02 UI (+9 → 27) ────────────────────────────────────────────────────
    case 'swipe-tabs-track': {
      const box = document.createElement('div');
      box.className = 'a3-swt';
      box.innerHTML = '<div class="a3-swt-nav"><i class="a3-swt-bar"></i><button type="button">A</button><button type="button">B</button><button type="button">C</button></div><div class="a3-swt-vp"><div class="a3-swt-track"><span>Alpha</span><span>Beta</span><span>Gamma</span></div></div>';
      const bar = box.querySelector('.a3-swt-bar');
      const track = box.querySelector('.a3-swt-track');
      const btns = [...box.querySelectorAll('button')];
      let idx = 0;
      const setI = (i) => {
        idx = i % 3;
        bar.style.transform = `translateX(${idx * 100}%)`;
        track.style.transform = `translateX(${-idx * 100}%)`;
        btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === idx)));
      };
      btns.forEach((b, i) => b.addEventListener('click', () => setI(i)));
      setI(0);
      wrap.append(box);
      triggerDemo = () => setI(idx + 1);
      break;
    }
    case 'wheel-drum-picker': {
      const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
      let i = 1;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-whl';
      btn.setAttribute('aria-label', 'Cycle day wheel');
      const paint = () => {
        const p = days[(i - 1 + days.length) % days.length];
        const c = days[i % days.length];
        const n = days[(i + 1) % days.length];
        btn.innerHTML = `<small>${p}</small><strong>${c}</strong><small>${n}</small>`;
      };
      paint();
      const next = () => { i = (i + 1) % days.length; paint(); pulseClass(btn, 'is-tick', 260); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'color-swatch-ring': {
      const row = document.createElement('div');
      row.className = 'a3-swr';
      const cols = ['#141414', '#ef4423', '#2a67ee', '#1b7847'];
      const ring = document.createElement('i');
      ring.className = 'a3-swr-ring';
      row.append(ring);
      let idx = 1;
      const dots = cols.map((c, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'a3-swr-dot';
        b.style.background = c;
        b.setAttribute('aria-label', `Color ${k + 1}`);
        b.addEventListener('click', () => set(k));
        row.append(b);
        return b;
      });
      const set = (k) => {
        idx = k % cols.length;
        ring.style.transform = `translateX(${idx * 34}px)`;
        dots.forEach((d, j) => d.setAttribute('aria-pressed', String(j === idx)));
      };
      set(1);
      wrap.append(row);
      triggerDemo = () => set(idx + 1);
      break;
    }
    case 'breadcrumb-expand': {
      const box = document.createElement('div');
      box.className = 'a3-bc';
      box.innerHTML = '<span>Home</span><i>/</i><button type="button" class="a3-bc-dot">…</button><span class="a3-bc-mid">UI / Specs</span><i>/</i><strong>Docs</strong>';
      const toggle = () => box.classList.toggle('is-open');
      box.querySelector('button').addEventListener('click', toggle);
      wrap.append(box);
      triggerDemo = () => { box.classList.add('is-open'); setTimeout(() => box.classList.remove('is-open'), 1000); };
      break;
    }
    case 'bookmark-ribbon-drop': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-bmk';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Toggle bookmark');
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21V3z"/></svg><span>Save</span>';
      const lbl = btn.querySelector('span');
      const flip = () => {
        const on = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(on));
        btn.classList.toggle('is-on', on);
        lbl.textContent = on ? 'Saved' : 'Save';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'volume-bar-steps': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-vol';
      btn.setAttribute('aria-label', 'Cycle volume level');
      btn.innerHTML = Array.from({ length: 5 }, (_, k) => `<i style="--h:${0.34 + k * 0.165}"></i>`).join('');
      const bars = [...btn.querySelectorAll('i')];
      let lv = 3;
      const paint = () => bars.forEach((b, k) => b.classList.toggle('is-on', k < lv));
      const next = () => { lv = (lv + 1) % 6; paint(); };
      paint();
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'calendar-day-flip': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-cal';
      btn.setAttribute('aria-label', 'Flip calendar day');
      const days = ['14', '15', '16', '17'];
      let idx = 0;
      btn.innerHTML = '<span class="a3-cal-top">DEC</span><strong class="a3-cal-num">14</strong>';
      const num = btn.querySelector('strong');
      const flip = () => {
        pulseClass(btn, 'is-flip', 460);
        setTimeout(() => { idx = (idx + 1) % days.length; num.textContent = days[idx]; }, 190);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'pill-radio-bounce': {
      const box = document.createElement('div');
      box.className = 'a3-rad';
      const opts = ['Email', 'SMS'].map((t, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'a3-rad-b';
        b.innerHTML = `<i class="a3-rad-d"></i><span>${t}</span>`;
        b.addEventListener('click', () => set(k));
        box.append(b);
        return b;
      });
      let idx = 0;
      const set = (k) => {
        idx = k % 2;
        opts.forEach((b, j) => b.setAttribute('aria-pressed', String(j === idx)));
      };
      set(0);
      wrap.append(box);
      triggerDemo = () => set(idx + 1);
      break;
    }
    case 'status-availability-dot': {
      const states = [['Online', '#1b7847'], ['Away', '#eab01e'], ['Focus', '#ef4423']];
      let i = 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-stat';
      btn.innerHTML = '<i></i><span></span>';
      const dot = btn.querySelector('i');
      const txt = btn.querySelector('span');
      const paint = () => { dot.style.background = states[i][1]; txt.textContent = states[i][0]; };
      paint();
      const next = () => { i = (i + 1) % states.length; paint(); pulseClass(btn, 'is-pop', 280); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }

    // ── 03 TXT (+12 → 24) ──────────────────────────────────────────────────
    case 'gradual-spacing-expand': {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'a3-gsp';
      el.textContent = 'BREATHE';
      el.addEventListener('click', () => el.classList.toggle('is-wide'));
      wrap.append(el);
      triggerDemo = () => pulseClass(el, 'is-wide', 920);
      break;
    }
    case 'wavy-baseline-text': {
      const el = document.createElement('div');
      el.className = 'a3-wavy';
      el.innerHTML = [...'RIPPLE'].map((c, i) => `<span style="animation-delay:${i * 90}ms">${c}</span>`).join('');
      wrap.append(el);
      break;
    }
    case 'split-line-curtains': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'a3-slc';
      box.innerHTML = '<span class="l1">CRAFTED</span><span class="l2">MOTION</span>';
      const replay = () => {
        box.classList.add('is-out');
        void box.offsetWidth;
        setTimeout(() => box.classList.remove('is-out'), 80);
      };
      box.addEventListener('click', replay);
      wrap.append(box);
      triggerDemo = replay;
      break;
    }
    case 'variable-weight-breathe': {
      const el = document.createElement('div');
      el.className = 'a3-vwb';
      el.innerHTML = [...'PULSE'].map((c, i) => `<span style="animation-delay:${i * 130}ms">${c}</span>`).join('');
      wrap.append(el);
      break;
    }
    case 'separate-away-split': {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'a3-sep';
      el.innerHTML = '<span class="t">OPEN</span><i class="r"></i><span class="b">WIDE</span>';
      el.addEventListener('click', () => el.classList.toggle('is-open'));
      wrap.append(el);
      triggerDemo = () => pulseClass(el, 'is-open', 920);
      break;
    }
    case 'highlight-marker-wipe': {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'a3-hmw';
      el.innerHTML = '<span>Stay <mark>sharp</mark></span>';
      const fire = () => pulseClass(el, 'is-on', 1050);
      el.addEventListener('click', fire);
      el.classList.add('is-on');
      wrap.append(el);
      triggerDemo = () => { el.classList.remove('is-on'); void el.offsetWidth; el.classList.add('is-on'); };
      break;
    }
    case 'flip-flap-board': {
      const words = ['HEY', 'NOW', 'RUN'];
      let wi = 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-flap';
      btn.setAttribute('aria-label', 'Flip airport board text');
      const tiles = [0, 1, 2].map(() => {
        const s = document.createElement('span');
        btn.append(s);
        return s;
      });
      const setW = (w) => tiles.forEach((t, k) => { t.textContent = w[k]; });
      setW(words[0]);
      const next = () => {
        wi = (wi + 1) % words.length;
        tiles.forEach((t, k) => {
          setTimeout(() => { pulseClass(t, 'is-flip', 380); setTimeout(() => { t.textContent = words[wi][k]; }, 150); }, k * 75);
        });
      };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'strike-through-cancel': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-str';
      btn.innerHTML = '<span>Ship draft</span><i></i>';
      const toggle = () => btn.classList.toggle('is-done');
      btn.addEventListener('click', toggle);
      wrap.append(btn);
      triggerDemo = toggle;
      break;
    }
    case 'rainbow-gradient-shift': {
      wrap.innerHTML = '<div class="a3-rgd">COLORFLOW</div>';
      break;
    }
    case 'hollow-outline-fill': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-hol';
      btn.dataset.t = 'SOLID';
      btn.textContent = 'SOLID';
      btn.addEventListener('click', () => btn.classList.toggle('is-fill'));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-fill', 940);
      break;
    }
    case 'perspective-lean-text': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'a3-lean';
      btn.textContent = 'SPEED';
      btn.addEventListener('click', () => pulseClass(btn, 'is-on', 800));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-on', 800);
      break;
    }
    case 'word-pull-up-stack': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'a3-wpu';
      box.innerHTML = ['<span><i>Plan</i></span>', '<span><i>Build</i></span>', '<span><i>Ship</i></span>'].join('');
      const replay = () => {
        box.classList.add('is-off');
        void box.offsetWidth;
        setTimeout(() => box.classList.remove('is-off'), 70);
      };
      box.addEventListener('click', replay);
      wrap.append(box);
      triggerDemo = replay;
      break;
    }

    // ── 04 SCR (+9 → 21) ───────────────────────────────────────────────────
    case 'reading-progress-ring': {
      const f = document.createElement('div');
      f.className = 'lp-frame a3-rpr-f';
      const sid = uid('rpr');
      f.innerHTML = `<div class="a3-rpr-doc"><i></i><i style="width:72%"></i><i style="width:88%"></i></div><svg class="a3-rpr-svg" viewBox="0 0 36 36"><circle class="bg" cx="18" cy="18" r="13"/><circle class="fg" pathLength="100" cx="18" cy="18" r="13"/></svg><label for="${sid}" class="sr-only">Scroll progress</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="40">`;
      const fg = f.querySelector('.fg');
      const inp = f.querySelector('input');
      const setP = (v) => { fg.style.strokeDashoffset = String(100 - v); };
      setP(40);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '40'; setP(40); }, 950); };
      break;
    }
    case 'split-curtain-scroll': {
      const f = document.createElement('div');
      f.className = 'lp-frame a3-scs-f';
      const sid = uid('scs');
      f.innerHTML = `<span class="a3-scs-txt">HELLO</span><i class="a3-scs-l"></i><i class="a3-scs-r"></i><label for="${sid}" class="sr-only">Open split curtains</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="68">`;
      const l = f.querySelector('.a3-scs-l');
      const r = f.querySelector('.a3-scs-r');
      const inp = f.querySelector('input');
      const setP = (v) => { l.style.transform = `translateX(${-v}%)`; r.style.transform = `translateX(${v}%)`; };
      setP(68);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '68'; setP(68); }, 950); };
      break;
    }
    case 'opposing-marquee-rows': {
      wrap.innerHTML = '<div class="lp-frame a3-omr"><div class="a3-omr-r r1"><i>FAST · CRISP · PURE · FAST · CRISP · PURE · </i></div><div class="a3-omr-r r2"><i>SCROLL · MOTION · WEB · SCROLL · MOTION · WEB · </i></div></div>';
      break;
    }
    case 'depth-layer-cards': {
      const f = document.createElement('div');
      f.className = 'lp-frame a3-dlc-f';
      const sid = uid('dlc');
      f.innerHTML = `<i class="l l1"></i><i class="l l2"></i><i class="l l3"></i><label for="${sid}" class="sr-only">Scrub depth layers</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="35">`;
      const [l1, l2, l3] = f.querySelectorAll('.l');
      const inp = f.querySelector('input');
      const setP = (v) => {
        const d = (v - 50) * 0.45;
        l1.style.transform = `translateY(${d * 0.35}px)`;
        l2.style.transform = `translateY(${d * 0.75}px)`;
        l3.style.transform = `translateY(${d * 1.2}px)`;
      };
      setP(35);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '90'; setP(90); setTimeout(() => { inp.value = '15'; setP(15); }, 820); };
      break;
    }
    case 'scroll-skew-ribbon': {
      const f = document.createElement('div');
      f.className = 'lp-frame a3-ssr-f';
      const sid = uid('ssr');
      f.innerHTML = `<div class="a3-ssr-row"><i></i><i></i><i></i></div><label for="${sid}" class="sr-only">Scroll skew velocity</label><input id="${sid}" class="p2-range" type="range" min="-100" max="100" value="0">`;
      const row = f.querySelector('.a3-ssr-row');
      const inp = f.querySelector('input');
      const setP = (v) => { row.style.transform = `skewX(${(v * 0.18).toFixed(1)}deg)`; };
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '72'; setP(72); setTimeout(() => { inp.value = '0'; setP(0); }, 700); };
      break;
    }
    case 'chapter-bar-fill': {
      const f = document.createElement('div');
      f.className = 'lp-frame a3-cbf-f';
      const sid = uid('cbf');
      f.innerHTML = `<div class="a3-cbf-bars"><i><b></b></i><i><b></b></i><i><b></b></i></div><span class="a3-cbf-lbl">Step 01</span><label for="${sid}" class="sr-only">Story progress</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="44">`;
      const fills = [...f.querySelectorAll('b')];
      const lbl = f.querySelector('.a3-cbf-lbl');
      const inp = f.querySelector('input');
      const setP = (v) => {
        fills.forEach((b, i) => {
          const seg = Math.max(0, Math.min(1, (v - i * 33.3) / 33.3));
          b.style.transform = `scaleX(${seg.toFixed(2)})`;
        });
        lbl.textContent = v < 34 ? 'Step 01' : v < 67 ? 'Step 02' : 'Step 03';
      };
      setP(44);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '44'; setP(44); }, 950); };
      break;
    }
    case 'text-color-scrub': {
      const f = document.createElement('div');
      f.className = 'lp-frame a3-tcs-f';
      const sid = uid('tcs');
      const words = ['Built', 'for', 'smooth', 'motion'];
      f.innerHTML = `<div class="a3-tcs-txt">${words.map((w) => `<span>${w}</span>`).join(' ')}</div><label for="${sid}" class="sr-only">Highlight quote progress</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="50">`;
      const spans = [...f.querySelectorAll('span')];
      const inp = f.querySelector('input');
      const setP = (v) => {
        const k = Math.round((v / 100) * spans.length);
        spans.forEach((s, i) => s.classList.toggle('is-lit', i < k));
      };
      setP(50);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '25'; setP(25); }, 920); };
      break;
    }
    case 'floating-footer-reveal': {
      const f = document.createElement('div');
      f.className = 'lp-frame a3-ffr-f';
      const sid = uid('ffr');
      f.innerHTML = `<div class="a3-ffr-back">FOOTER</div><div class="a3-ffr-front">PAGE</div><label for="${sid}" class="sr-only">Reveal footer sheet</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="20">`;
      const front = f.querySelector('.a3-ffr-front');
      const inp = f.querySelector('input');
      const setP = (v) => { front.style.transform = `translateY(${-Math.round(v * 0.44)}px)`; };
      setP(20);
      inp.addEventListener('input', () => setP(Number(inp.value)));
      wrap.append(f);
      triggerDemo = () => { inp.value = '100'; setP(100); setTimeout(() => { inp.value = '20'; setP(20); }, 920); };
      break;
    }
    case 'vertical-ticker-rail': {
      wrap.innerHTML = '<div class="a3-vtr"><div><span>New release</span><span>Live demos</span><span>Copy ready</span><span>New release</span></div></div>';
      break;
    }
  }

  return triggerDemo;
}
