// Pack 3C (244–273): SVG (+9), 3D (+9), FX (+12) — 30 demos.
export function buildPack3CDemo(anim, wrap, { pulseClass }) {
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 09 SVG (+9 → 18) ───────────────────────────────────────────────────
    case 'sun-to-moon-morph': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'c3-sm';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Toggle sun to moon');
      btn.innerHTML = '<svg viewBox="0 0 48 48"><g class="rays"><line x1="24" y1="4" x2="24" y2="10"/><line x1="24" y1="38" x2="24" y2="44"/><line x1="4" y1="24" x2="10" y2="24"/><line x1="38" y1="24" x2="44" y2="24"/><line x1="10" y1="10" x2="14" y2="14"/><line x1="34" y1="34" x2="38" y2="38"/><line x1="38" y1="10" x2="34" y2="14"/><line x1="14" y1="34" x2="10" y2="38"/></g><circle class="disk" cx="24" cy="24" r="9"/><circle class="cut" cx="38" cy="14" r="8"/></svg>';
      const toggle = () => { const on = btn.classList.toggle('is-moon'); btn.setAttribute('aria-pressed', String(on)); };
      btn.addEventListener('click', toggle);
      wrap.append(btn);
      triggerDemo = toggle;
      break;
    }
    case 'lock-shackle-snap': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'c3-lock';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Toggle padlock');
      btn.innerHTML = '<svg viewBox="0 0 44 48"><path class="shk" d="M14 22 V14 A8 8 0 0 1 30 14 V22"/><rect class="bod" x="8" y="21" width="28" height="21" rx="5"/><circle cx="22" cy="31" r="3" fill="#fff"/></svg>';
      const toggle = () => { const on = btn.classList.toggle('is-open'); btn.setAttribute('aria-pressed', String(on)); };
      btn.addEventListener('click', toggle);
      wrap.append(btn);
      triggerDemo = toggle;
      break;
    }
    case 'battery-charge-fill': {
      wrap.innerHTML = '<div class="c3-bat" role="status" aria-label="Charging"><i></i><i></i><i></i><b class="nub"></b><span>⚡</span></div>';
      break;
    }
    case 'wifi-signal-ripple': {
      wrap.innerHTML = '<svg class="c3-wifi" viewBox="0 0 56 44" role="img" aria-label="Wi-Fi signal pulsing"><path class="a3" d="M6 16 Q28 -2 50 16"/><path class="a2" d="M13 23 Q28 11 43 23"/><path class="a1" d="M20 30 Q28 24 36 30"/><circle cx="28" cy="36" r="3.5"/></svg>';
      break;
    }
    case 'compass-needle-seek': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'c3-cmp';
      btn.setAttribute('aria-label', 'Seek north with compass');
      btn.innerHTML = '<svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="23" class="rim"/><g class="ndl"><polygon points="28,10 33,28 23,28" fill="#ef4423"/><polygon points="28,46 33,28 23,28" fill="#141414"/></g><circle cx="28" cy="28" r="3" fill="#fff"/></svg>';
      const ndl = btn.querySelector('.ndl');
      let deg = 0;
      const seek = () => { deg += 315; ndl.style.transform = `rotate(${deg}deg)`; };
      btn.addEventListener('click', seek);
      wrap.append(btn);
      triggerDemo = seek;
      break;
    }
    case 'heartbeat-ecg-trace': {
      wrap.innerHTML = '<svg class="c3-ecg" viewBox="0 0 150 48" role="img" aria-label="ECG pulse"><path class="bg" d="M4 26 H44 L54 12 L64 38 L76 6 L86 30 L94 26 H146"/><path class="fg" pathLength="100" d="M4 26 H44 L54 12 L64 38 L76 6 L86 30 L94 26 H146"/></svg>';
      break;
    }
    case 'pencil-check-sketch': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'c3-pcs';
      btn.setAttribute('aria-label', 'Replay sketch checkmark');
      btn.innerHTML = '<svg viewBox="0 0 56 56"><rect class="bx" pathLength="1" x="8" y="8" width="40" height="40" rx="10"/><path class="tk" pathLength="1" d="M18 29 L25 36 L39 20"/></svg>';
      const replay = () => { btn.classList.add('is-re'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-re'), 60); };
      btn.addEventListener('click', replay);
      wrap.append(btn);
      triggerDemo = replay;
      break;
    }
    case 'folder-tab-line-draw': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'c3-ftd';
      btn.setAttribute('aria-label', 'Replay document outline draw');
      btn.innerHTML = '<svg viewBox="0 0 64 56"><path class="ol" pathLength="1" d="M12 10 H36 L48 22 V46 H12 Z"/><path class="l1" pathLength="1" d="M20 26 H40"/><path class="l2" pathLength="1" d="M20 34 H36"/></svg>';
      const replay = () => { btn.classList.add('is-re'); void btn.offsetWidth; setTimeout(() => btn.classList.remove('is-re'), 60); };
      btn.addEventListener('click', replay);
      wrap.append(btn);
      triggerDemo = replay;
      break;
    }
    case 'gear-tooth-sync': {
      wrap.innerHTML = '<div class="c3-grs" role="img" aria-label="Interlocking spinning gears"><svg class="g1" viewBox="0 0 48 48"><circle cx="24" cy="24" r="12"/><path d="M24 4 V10 M24 38 V44 M4 24 H10 M38 24 H44 M10 10 L14 14 M34 34 L38 38 M38 10 L34 14 M14 34 L10 38"/></svg><svg class="g2" viewBox="0 0 48 48"><circle cx="24" cy="24" r="10"/><path d="M24 6 V12 M24 36 V42 M6 24 H12 M36 24 H42 M12 12 L16 16 M32 32 L36 36 M36 12 L32 16 M16 32 L12 36"/></svg></div>';
      break;
    }

    // ── 10 3D (+9 → 18) ────────────────────────────────────────────────────
    case 'vinyl-record-sleeve': {
      const f = document.createElement('div');
      f.className = 'c3-vin';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Slide vinyl record out');
      f.innerHTML = '<i class="disc"><b></b></i><div class="slv">LP</div>';
      f.addEventListener('click', () => f.classList.toggle('is-out'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-out', 1050);
      break;
    }
    case 'book-page-turn': {
      const f = document.createElement('div');
      f.className = 'c3-bk';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Open pocket notebook');
      f.innerHTML = '<div class="pg">Hi!</div><div class="cov">BOOK</div>';
      f.addEventListener('click', () => f.classList.toggle('is-open'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-open', 980);
      break;
    }
    case 'coin-spin-flip': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'c3-coin';
      btn.textContent = '★';
      btn.setAttribute('aria-label', 'Spin coin');
      const fire = () => pulseClass(btn, 'is-spin', 760);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'ferris-ring-carousel': {
      wrap.innerHTML = '<div class="c3-fer" role="img" aria-label="Orbiting 3D ring carousel"><i class="p1"></i><i class="p2"></i><i class="p3"></i><i class="p4"></i></div>';
      break;
    }
    case 'accordion-drawer-stack': {
      const box = document.createElement('div');
      box.className = 'c3-ads';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Tilt filing tabs upright');
      box.innerHTML = '<i>01</i><i>02</i><i>03</i>';
      box.addEventListener('click', () => box.classList.toggle('is-up'));
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-up', 960);
      break;
    }
    case 'pyramid-layer-pop': {
      const box = document.createElement('div');
      box.className = 'c3-pyr';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Lift pyramid layers');
      box.innerHTML = '<i class="l1"></i><i class="l2"></i><i class="l3"></i>';
      box.addEventListener('click', () => box.classList.toggle('is-up'));
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-up', 960);
      break;
    }
    case 'mailbox-flag-flip': {
      const f = document.createElement('div');
      f.className = 'c3-mbx';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Flip mailbox flag');
      f.innerHTML = '<div class="box">MAIL</div><i class="flg"></i>';
      f.addEventListener('click', () => f.classList.toggle('is-up'));
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-up', 940);
      break;
    }
    case 'slatted-flip-sign': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'c3-sfs';
      btn.setAttribute('aria-label', 'Flip slatted sign');
      const states = ['OPEN', 'BACK'];
      let i = 0;
      btn.innerHTML = [...'OPEN'].map((ch) => `<span>${ch}</span>`).join('');
      const letters = [...btn.querySelectorAll('span')];
      const flip = () => {
        i = 1 - i;
        letters.forEach((s, k) => setTimeout(() => { pulseClass(s, 'is-f', 360); setTimeout(() => { s.textContent = states[i][k]; }, 140); }, k * 65));
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'isometric-switch-tile': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'c3-iso';
      btn.textContent = 'ESC';
      const fire = () => pulseClass(btn, 'is-dn', 320);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }

    // ── 11 FX (+12 → 21) ───────────────────────────────────────────────────
    case 'dot-grid-breathe': {
      wrap.innerHTML = '<div class="lp-frame c3-dgb"><span>Grid</span></div>';
      break;
    }
    case 'diagonal-stripe-scroll': {
      wrap.innerHTML = '<div class="c3-dss"><span>BETA</span></div>';
      break;
    }
    case 'concentric-sonar-ripples': {
      wrap.innerHTML = '<div class="c3-snr"><i></i><i></i><i></i><b></b></div>';
      break;
    }
    case 'firefly-glow-drift': {
      wrap.innerHTML = '<div class="lp-frame c3-fly"><i class="f1"></i><i class="f2"></i><i class="f3"></i><i class="f4"></i><span>Dusk</span></div>';
      break;
    }
    case 'caustic-light-shimmer': {
      wrap.innerHTML = '<div class="lp-frame c3-cau"><i class="a"></i><i class="b"></i><span>Pool</span></div>';
      break;
    }
    case 'scanline-crt-beam': {
      wrap.innerHTML = '<div class="lp-frame c3-crt"><i class="bar"></i><span>READY_</span></div>';
      break;
    }
    case 'geometric-confetti-float': {
      wrap.innerHTML = '<div class="lp-frame c3-gcf"><i class="g1"></i><i class="g2"></i><i class="g3"></i><i class="g4"></i><span>Drift</span></div>';
      break;
    }
    case 'gradient-border-spin': {
      wrap.innerHTML = '<div class="c3-gbs"><span>Prism rim</span></div>';
      break;
    }
    case 'soft-breath-blob': {
      wrap.innerHTML = '<div class="c3-sbb"></div>';
      break;
    }
    case 'starfield-warp-lines': {
      wrap.innerHTML = '<div class="lp-frame c3-stf"><i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="s4"></i><span>Warp</span></div>';
      break;
    }
    case 'blueprint-grid-scroll': {
      wrap.innerHTML = '<div class="lp-frame c3-bpg"><span>SPEC</span></div>';
      break;
    }
    case 'rising-bubble-fizzy': {
      wrap.innerHTML = '<div class="lp-frame c3-bub"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i><span>Fizz</span></div>';
      break;
    }
  }

  return triggerDemo;
}
