// Pack 5B: 63 fresh, simple, unique interactive demos (LDR, SVG, 3D, FX, DATA, FRM, LYT).
export function buildPack5BDemo(anim, wrap, { uid, pulseClass }) {
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 08 LDR (+9 → 33) ───────────────────────────────────────────────────
    case 'pacman-chomp-dots': {
      wrap.innerHTML = '<div class="p5-pac"><div class="head"><i class="top"></i><i class="bot"></i></div><div class="dots"><b></b><b></b><b></b><b></b></div></div>';
      break;
    }
    case 'rotating-diamond-square': {
      wrap.innerHTML = '<div class="p5-rdia"><i></i></div>';
      break;
    }
    case 'equalizer-mirror-bars': {
      wrap.innerHTML = '<div class="p5-eqm">' + [0, 1, 2, 3, 4].map((i) => `<i style="animation-delay:${i * 120}ms"></i>`).join('') + '</div>';
      break;
    }
    case 'jumping-square-shadow': {
      wrap.innerHTML = '<div class="p5-hcr"><i class="bx"></i><b class="sh"></b></div>';
      break;
    }
    case 'comet-arc-tail': {
      wrap.innerHTML = '<div class="p5-cmt"><i></i></div>';
      break;
    }
    case 'zigzag-dots-hop': {
      wrap.innerHTML = '<div class="p5-tri"><i class="d1"></i><i class="d2"></i><i class="d3"></i></div>';
      break;
    }
    case 'typing-pencil-scribble': {
      wrap.innerHTML = '<div class="p5-pen"><i></i><b></b></div>';
      break;
    }
    case 'dashed-border-march-box': {
      wrap.innerHTML = '<div class="p5-dbox"><svg viewBox="0 0 112 44"><rect x="2" y="2" width="108" height="40" rx="12"/></svg><span>Syncing</span></div>';
      break;
    }
    case 'indeterminate-rail': {
      wrap.innerHTML = '<div class="p5-ipr"><i></i></div>';
      break;
    }

    // ── 09 SVG (+9 → 30) ───────────────────────────────────────────────────
    case 'plus-to-minus-morph': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-pm';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Toggle plus or minus');
      btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><line class="h" x1="5" y1="12" x2="19" y2="12"/><line class="v" x1="12" y1="5" x2="12" y2="19"/></svg>';
      const flip = () => {
        const on = btn.classList.toggle('is-minus');
        btn.setAttribute('aria-pressed', String(on));
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'cloud-rain-drop': {
      wrap.innerHTML = '<div class="p5-rain"><svg viewBox="0 0 64 56" aria-hidden="true"><path class="cl" d="M18 32h28a9 9 0 0 0 1-18 12 12 0 0 0-23-2 8 8 0 0 0-6 20z"/><line class="dr d1" x1="22" y1="36" x2="19" y2="46"/><line class="dr d2" x1="33" y1="36" x2="30" y2="46"/><line class="dr d3" x1="44" y1="36" x2="41" y2="46"/></svg></div>';
      break;
    }
    case 'shield-check-draw': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-shld';
      btn.setAttribute('aria-label', 'Replay shield check');
      btn.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><path class="out" pathLength="1" d="M24 5l15 6v12c0 10-6.5 16-15 20-8.5-4-15-10-15-20V11z"/><path class="ck" pathLength="1" d="M17 24l5 5 10-11"/></svg>';
      const fire = () => { btn.classList.add('is-re'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-re'), 60); };
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'anchor-chain-link': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-link';
      btn.setAttribute('aria-label', 'Link couple toggle');
      btn.innerHTML = '<svg viewBox="0 0 64 32" aria-hidden="true"><rect class="l1" x="6" y="10" width="24" height="12" rx="6"/><rect class="l2" x="34" y="10" width="24" height="12" rx="6"/></svg>';
      const flip = () => btn.classList.toggle('is-lock');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-lock', 950);
      break;
    }
    case 'lightning-bolt-zap': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-zap';
      btn.setAttribute('aria-label', 'Flash lightning bolt');
      btn.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><polygon pathLength="1" points="27,4 10,27 23,27 20,44 38,21 25,21"/></svg>';
      const fire = () => pulseClass(btn, 'is-zap', 560);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'flag-wave-breeze': {
      wrap.innerHTML = '<div class="p5-flag"><svg viewBox="0 0 56 52" aria-hidden="true"><line x1="14" y1="6" x2="14" y2="48"/><polygon class="pn" points="16,9 48,18 16,28"/></svg></div>';
      break;
    }
    case 'award-seal-spin': {
      wrap.innerHTML = '<div class="p5-seal"><svg class="ros" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2l4.8 4.4 6.5-.8 2 6.2 5.9 2.9-.8 6.5 4.4 4.8-4.4 4.8.8 6.5-5.9 2.9-2 6.2-6.5-.8L24 46l-4.8-4.4-6.5.8-2-6.2-5.9-2.9.8-6.5L1.2 24l4.4-4.8-.8-6.5 5.9-2.9 2-6.2 6.5.8z"/></svg><svg class="ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 12.5l3.5 3.5 7.5-8"/></svg></div>';
      break;
    }
    case 'leaf-sway-stem': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-leaf';
      btn.setAttribute('aria-label', 'Replay sprout');
      btn.innerHTML = '<svg viewBox="0 0 56 52" aria-hidden="true"><path class="stm" pathLength="1" d="M28 46 Q27 28 28 16"/><ellipse class="lf l1" cx="20" cy="22" rx="9" ry="5" transform="rotate(-28 20 22)"/><ellipse class="lf l2" cx="36" cy="18" rx="9" ry="5" transform="rotate(26 36 18)"/></svg>';
      const fire = () => { btn.classList.add('is-re'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-re'), 60); };
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'code-tag-expand': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-code';
      btn.setAttribute('aria-label', 'Expand code brackets');
      btn.innerHTML = '<svg viewBox="0 0 72 36" aria-hidden="true"><path class="lt" d="M28 9l-10 9 10 9"/><path class="sl" pathLength="1" d="M39 7l-6 22"/><path class="gt" d="M44 9l10 9-10 9"/></svg>';
      const flip = () => btn.classList.toggle('is-open');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 10 3D (+9 → 27) ────────────────────────────────────────────────────
    case 'book-page-turn': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-book';
      btn.innerHTML = '<span class="baseL">01</span><span class="baseR">03</span><div class="leaf"><b class="fa">02</b><b class="fb">02</b></div>';
      const flip = () => btn.classList.toggle('is-turn');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'playing-card-deal': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-deal';
      btn.innerHTML = '<i class="c1">A</i><i class="c2">K</i><i class="c3">Q</i>';
      const flip = () => btn.classList.toggle('is-fan');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'isometric-bar-pop': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-iso4';
      btn.innerHTML = '<i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i>';
      const flip = () => btn.classList.toggle('is-up');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-up', 950);
      break;
    }
    case 'prism-triangle-spin': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-prism';
      btn.innerHTML = '<div class="dr"><b class="f1">A</b><b class="f2">B</b><b class="f3">C</b></div>';
      const dr = btn.querySelector('.dr');
      let deg = 0;
      const turn = () => { deg -= 120; dr.style.transform = `rotateY(${deg}deg)`; };
      btn.addEventListener('click', turn);
      wrap.append(btn);
      triggerDemo = turn;
      break;
    }
    case 'pop-up-stage-card': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-popup';
      btn.innerHTML = '<span class="floor"><b class="arch">HI</b></span>';
      const flip = () => btn.classList.toggle('is-open');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'laptop-lid-open': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-lap';
      btn.innerHTML = '<div class="lid"><i></i></div><div class="base"></div>';
      const flip = () => btn.classList.toggle('is-open');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'revolving-door-blades': {
      wrap.innerHTML = '<div class="p5-rdoor"><div class="ax"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i></div></div>';
      break;
    }
    case 'spring-slat-ladder': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-louv';
      btn.innerHTML = [0, 1, 2, 3].map((i) => `<i style="--i:${i}"></i>`).join('');
      const flip = () => btn.classList.toggle('is-open');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'cabinet-tray-pull': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-cdraw';
      btn.innerHTML = '<span class="case"><i class="in"></i><b class="front"></b></span>';
      const flip = () => btn.classList.toggle('is-open');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 11 FX (+9 → 30) ────────────────────────────────────────────────────
    case 'polka-wave-shift': {
      wrap.innerHTML = '<div class="lp-frame p5-chk"><span>CHECK</span></div>';
      break;
    }
    case 'lava-lamp-merge': {
      wrap.innerHTML = '<div class="lp-frame p5-lava"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>';
      break;
    }
    case 'candle-flicker-glow': {
      wrap.innerHTML = '<div class="lp-frame p5-cndl"><i class="halo"></i><b class="flm"></b><u class="wick"></u></div>';
      break;
    }
    case 'sound-wave-horizon': {
      wrap.innerHTML = '<div class="lp-frame p5-swav"><svg class="w1" viewBox="0 0 320 44" preserveAspectRatio="none"><path d="M0 24 Q40 4 80 24 T160 24 T240 24 T320 24 V44 H0 Z"/></svg><svg class="w2" viewBox="0 0 320 44" preserveAspectRatio="none"><path d="M0 28 Q40 42 80 28 T160 28 T240 28 T320 28 V44 H0 Z"/></svg></div>';
      break;
    }
    case 'snow-flurry-drift': {
      wrap.innerHTML = '<div class="lp-frame p5-snow">' + [8, 22, 36, 50, 64, 78, 90].map((l, i) => `<i style="left:${l}%;animation-delay:${-i * 0.55}s;animation-duration:${3.1 + (i % 3) * 0.65}s"></i>`).join('') + '</div>';
      break;
    }
    case 'prism-ray-sweep': {
      wrap.innerHTML = '<div class="lp-frame p5-ray"><i class="bm"></i><span>MORNING</span></div>';
      break;
    }
    case 'kaleido-petal-turn': {
      wrap.innerHTML = '<div class="lp-frame p5-lotus"><div class="gp"><i></i><i></i><i></i><i></i></div><b></b></div>';
      break;
    }
    case 'pulse-horizon-grid': {
      wrap.innerHTML = '<div class="lp-frame p5-rgrid"><i class="sun"></i><div class="fl"></div></div>';
      break;
    }
    case 'smoke-ring-puff': {
      wrap.innerHTML = '<div class="lp-frame p5-steam"><svg viewBox="0 0 64 56" aria-hidden="true"><path class="s1" d="M22 30 Q18 22 23 14 Q27 8 22 3"/><path class="s2" d="M32 30 Q28 21 33 13 Q37 7 32 2"/><path class="s3" d="M42 30 Q38 22 43 14 Q47 8 42 3"/><rect x="16" y="32" width="32" height="14" rx="4"/><path class="hd" d="M48 35h4a3 3 0 0 1 0 6h-4"/></svg></div>';
      break;
    }

    // ── 12 DATA (+9 → 33) ──────────────────────────────────────────────────
    case 'diverging-bar-split': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-divb';
      btn.innerHTML = '<span class="r"><i class="l" style="--w:0.7"></i><i class="p" style="--w:0"></i></span><span class="r"><i class="l" style="--w:0"></i><i class="p" style="--w:0.88"></i></span><span class="r"><i class="l" style="--w:0.42"></i><i class="p" style="--w:0"></i></span><span class="r"><i class="l" style="--w:0"></i><i class="p" style="--w:0.6"></i></span>';
      const fire = () => { btn.classList.add('is-zero'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-zero'), 70); };
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'pictogram-person-fill': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-pic';
      btn.innerHTML = Array.from({ length: 6 }, () => '<i><u></u><b></b></i>').join('') + '<small>4/6</small>';
      const items = [...btn.querySelectorAll('i')];
      const lbl = btn.querySelector('small');
      const sets = [4, 6, 2];
      let idx = 0;
      const paint = () => {
        const n = sets[idx];
        items.forEach((el, k) => { el.style.transitionDelay = `${k * 35}ms`; el.classList.toggle('is-on', k < n); });
        lbl.textContent = `${n}/6`;
      };
      paint();
      const next = () => { idx = (idx + 1) % sets.length; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'waterfall-step-bars': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-wfall';
      const data = [[0, 42, '#141414'], [42, 24, '#1b7847'], [46, 20, '#ef4423'], [46, 18, '#1b7847'], [0, 64, '#2a67ee']];
      btn.innerHTML = data.map(([bot, h, c], i) => `<i style="bottom:${bot * 0.72}px;height:${h * 0.72}px;background:${c};transition-delay:${i * 55}ms"></i>`).join('');
      const fire = () => { btn.classList.add('is-zero'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-zero'), 70); };
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'radar-spider-polygon': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-radar';
      btn.setAttribute('aria-label', 'Toggle radar data');
      btn.innerHTML = '<svg viewBox="0 0 80 76"><polygon class="web" points="40,8 70,38 40,68 10,38"/><polygon class="web" points="40,22 56,38 40,54 24,38"/><line x1="40" y1="8" x2="40" y2="68"/><line x1="10" y1="38" x2="70" y2="38"/><polygon class="dat" points="40,12 64,38 40,60 20,38"/></svg>';
      const poly = btn.querySelector('.dat');
      let alt = false;
      const flip = () => {
        alt = !alt;
        poly.setAttribute('points', alt ? '40,20 58,38 40,66 13,38' : '40,12 64,38 40,60 20,38');
        pulseClass(btn, 'is-pop', 320);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'treemap-tile-pack': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-tree';
      btn.innerHTML = '<div class="col c1"><i class="a"></i><i class="b"></i></div><div class="col c2"><i class="c"></i><i class="d"></i></div>';
      const flip = () => btn.classList.toggle('is-q2');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'slope-line-compare': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-slope';
      btn.innerHTML = '<svg viewBox="0 0 120 62"><line class="s1" x1="20" y1="16" x2="100" y2="46"/><line class="s2" x1="20" y1="46" x2="100" y2="16"/><circle class="p1l" cx="20" cy="16" r="4.5"/><circle class="p1r" cx="100" cy="46" r="4.5"/><circle class="p2l" cx="20" cy="46" r="4.5"/><circle class="p2r" cx="100" cy="16" r="4.5"/></svg>';
      const flip = () => btn.classList.toggle('is-swp');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'semi-ring-gauge-fill': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-sarc';
      btn.innerHTML = '<svg viewBox="0 0 112 64"><path class="bg" pathLength="100" d="M12 54 A44 44 0 0 1 100 54"/><path class="fg" pathLength="100" d="M12 54 A44 44 0 0 1 100 54"/></svg><span>74%</span>';
      const fg = btn.querySelector('.fg');
      const lbl = btn.querySelector('span');
      const vals = [74, 42, 92];
      let idx = 0;
      const paint = () => {
        const v = vals[idx];
        fg.style.strokeDashoffset = String(100 - v);
        lbl.textContent = `${v}%`;
      };
      paint();
      const next = () => { idx = (idx + 1) % vals.length; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'histogram-bell-curve': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-hist';
      const hs = [0.22, 0.44, 0.72, 1, 0.72, 0.44, 0.22];
      btn.innerHTML = hs.map((h, i) => `<i style="--h:${h};transition-delay:${Math.abs(3 - i) * 55}ms"></i>`).join('');
      const fire = () => { btn.classList.add('is-zero'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-zero'), 70); };
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'segmented-status-uptime': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-upt';
      btn.innerHTML = '<span class="st">' + Array.from({ length: 12 }, (_, i) => `<i class="${i === 7 ? 'warn' : ''}" style="transition-delay:${i * 30}ms"></i>`).join('') + '</span><b>99.9%</b>';
      const fire = () => { btn.classList.add('is-zero'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-zero'), 70); };
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }

    // ── 13 FRM (+9 → 30) ───────────────────────────────────────────────────
    case 'input-prefix-slide': {
      const box = document.createElement('div');
      box.className = 'p5-curr';
      const id = uid('cur');
      box.innerHTML = `<span class="pre">$</span><label for="${id}" class="sr-only">Amount</label><input id="${id}" type="text" value="120.00" inputmode="decimal">`;
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-demo', 900);
      break;
    }
    case 'date-stepper-pill': {
      const box = document.createElement('div');
      box.className = 'p5-dstep';
      box.innerHTML = '<button type="button" class="pv" aria-label="Previous day">‹</button><span class="dt"><b>Dec 29</b></span><button type="button" class="nx" aria-label="Next day">›</button>';
      const dt = box.querySelector('.dt');
      const days = ['Dec 28', 'Dec 29', 'Dec 30', 'Dec 31'];
      let i = 1;
      const step = (dir) => {
        i = (i + dir + days.length) % days.length;
        const oldB = dt.querySelector('b');
        const nextB = document.createElement('b');
        nextB.textContent = days[i];
        nextB.className = dir > 0 ? 'in-r' : 'in-l';
        dt.append(nextB);
        if (oldB) oldB.className = dir > 0 ? 'out-l' : 'out-r';
        setTimeout(() => { oldB?.remove(); nextB.className = ''; }, 240);
      };
      box.querySelector('.pv').addEventListener('click', () => step(-1));
      box.querySelector('.nx').addEventListener('click', () => step(1));
      wrap.append(box);
      triggerDemo = () => step(1);
      break;
    }
    case 'color-hex-swatch-input': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-hex';
      const cols = ['#EF4423', '#2A67EE', '#1B7847', '#EAB01E'];
      let i = 0;
      btn.innerHTML = `<i style="background:${cols[0]}"></i><span>${cols[0]}</span>`;
      const sw = btn.querySelector('i');
      const tx = btn.querySelector('span');
      const next = () => {
        i = (i + 1) % cols.length;
        sw.style.background = cols[i];
        tx.textContent = cols[i];
        pulseClass(sw, 'is-pop', 260);
      };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'textarea-auto-grow': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-note';
      btn.innerHTML = '<span>Write a note…</span><em aria-hidden="true">Added a second line cleanly.</em>';
      const flip = () => btn.classList.toggle('is-open');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-open', 1050);
      break;
    }
    case 'phone-country-flag-swap': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-phn';
      const list = [['US +1', '555 0142'], ['UK +44', '7700 900'], ['IN +91', '98200 11']];
      let i = 0;
      btn.innerHTML = `<b class="cd">${list[0][0]}</b><span class="nm">${list[0][1]}</span>`;
      const cd = btn.querySelector('.cd');
      const nm = btn.querySelector('.nm');
      const next = () => {
        i = (i + 1) % list.length;
        cd.textContent = list[i][0];
        nm.textContent = list[i][1];
        pulseClass(cd, 'is-pop', 260);
      };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }
    case 'search-hotkey-hint': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'p5-kbdh';
      box.innerHTML = '<span>Search…</span><kbd>⌘K</kbd>';
      const flip = () => box.classList.toggle('is-foc');
      box.addEventListener('click', flip);
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-foc', 950);
      break;
    }
    case 'inline-onoff-switch': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p5-olsw';
      btn.setAttribute('aria-checked', 'false');
      btn.innerHTML = '<b class="on">ON</b><b class="off">OFF</b><i class="kn"></i>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'copy-secret-mask': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-sec';
      btn.innerHTML = '<span class="t">•••• ••••</span><b>Show</b>';
      const t = btn.querySelector('.t');
      const b = btn.querySelector('b');
      const flip = () => {
        const on = btn.classList.toggle('is-rev');
        t.textContent = on ? 'sk_live_42x' : '•••• ••••';
        b.textContent = on ? 'Hide' : 'Show';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-rev', 1100);
      break;
    }
    case 'rating-half-scale': {
      const box = document.createElement('div');
      box.className = 'p5-nps';
      let score = 3;
      const btns = [1, 2, 3, 4, 5].map((n) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = String(n);
        b.style.transitionDelay = `${n * 28}ms`;
        b.addEventListener('click', () => set(n));
        box.append(b);
        return b;
      });
      const set = (n) => {
        score = n;
        btns.forEach((b, k) => {
          b.classList.toggle('is-on', k < score);
          b.setAttribute('aria-pressed', String(k + 1 === score));
        });
      };
      set(3);
      wrap.append(box);
      triggerDemo = () => set(score >= 5 ? 2 : score + 1);
      break;
    }

    // ── 14 LYT (+9 → 30) ───────────────────────────────────────────────────
    case 'view-mode-grid-list': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'p5-vmode';
      box.setAttribute('aria-label', 'Toggle grid or list view');
      box.innerHTML = '<div class="cnt"><i></i><i></i><i></i></div><small>Grid</small>';
      const lbl = box.querySelector('small');
      const flip = () => {
        const list = box.classList.toggle('is-list');
        lbl.textContent = list ? 'List' : 'Grid';
      };
      box.addEventListener('click', flip);
      wrap.append(box);
      triggerDemo = flip;
      break;
    }
    case 'sidebar-rail-collapse': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'p5-rail';
      box.setAttribute('aria-label', 'Toggle sidebar rail');
      box.innerHTML = '<div class="sb"><span>Home</span><span>Docs</span></div><div class="mn">Main</div>';
      const flip = () => box.classList.toggle('is-min');
      box.addEventListener('click', flip);
      wrap.append(box);
      triggerDemo = flip;
      break;
    }
    case 'step-wizard-pane': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'p5-wiz';
      box.innerHTML = '<i class="pg"></i><div class="trk"><span>Step 1</span><span>Step 2 ✓</span></div>';
      const flip = () => box.classList.toggle('is-s2');
      box.addEventListener('click', flip);
      wrap.append(box);
      triggerDemo = flip;
      break;
    }
    case 'floating-dock-peek': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-dock';
      f.innerHTML = '<span class="lbl">Tap tray</span><div class="dk"><i></i><i></i><i></i><i></i></div>';
      const flip = () => f.classList.toggle('is-open');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 1000);
      break;
    }
    case 'inline-confirm-bar': {
      const box = document.createElement('div');
      box.className = 'p5-icf';
      box.innerHTML = '<button type="button" class="arm">Archive</button><div class="bar"><span>Sure?</span><button type="button" class="y">Yes</button><button type="button" class="n">No</button></div>';
      box.querySelector('.arm').addEventListener('click', () => box.classList.add('is-ask'));
      box.querySelector('.n').addEventListener('click', () => box.classList.remove('is-ask'));
      box.querySelector('.y').addEventListener('click', () => { box.classList.remove('is-ask'); pulseClass(box, 'is-done', 600); });
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-ask', 1050);
      break;
    }
    case 'announcement-bar-dismiss': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-tbar';
      f.innerHTML = '<div class="bar"><span>v2 Live</span><button type="button" aria-label="Dismiss banner">×</button></div><div class="pg">Content</div>';
      const flip = () => f.classList.toggle('is-gone');
      f.querySelector('button').addEventListener('click', (e) => { e.stopPropagation(); flip(); });
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-gone', 1050);
      break;
    }
    case 'tab-badge-dismiss-strip': {
      const box = document.createElement('div');
      box.className = 'p5-ctabs';
      box.innerHTML = '<span class="t t1">UI</span><span class="t t2">FX <button type="button" aria-label="Close FX tab">×</button></span><span class="t t3">3D</span>';
      const closeBtn = box.querySelector('button');
      const flip = () => box.classList.toggle('is-closed');
      closeBtn.addEventListener('click', (e) => { e.stopPropagation(); flip(); });
      box.addEventListener('click', flip);
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-closed', 1000);
      break;
    }
    case 'sticky-chat-bubble-pop': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-chat';
      f.innerHTML = '<span class="in">Ready?</span><span class="out">Sent!</span>';
      const flip = () => f.classList.toggle('is-sent');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-sent', 1050);
      break;
    }
    case 'corner-beta-sash': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-rib';
      f.innerHTML = '<span class="hd">Feature</span><b>BETA</b>';
      const flip = () => f.classList.toggle('is-on');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-on', 1050);
      break;
    }

    default:
      return null;
  }

  return triggerDemo;
}
