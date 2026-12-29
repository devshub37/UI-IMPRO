// Pack 5A: 57 fresh, simple, unique interactive demos (BTN, UI, TXT, SCR, TRN, CUR, IMG).
export function buildPack5ADemo(anim, wrap, { uid, reduced, finePtr, pulseClass }) {
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 01 BTN (+9 → 51) ───────────────────────────────────────────────────
    case 'ink-rubber-stamp': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-stamp';
      btn.innerHTML = '<span class="doc">INVOICE #42</span><b class="mark">DONE</b>';
      const toggle = () => btn.classList.toggle('is-stamped');
      btn.addEventListener('click', toggle);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-stamped', 1050);
      break;
    }
    case 'keycap-recess-press': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-keycap';
      btn.textContent = 'ENTER ↵';
      btn.addEventListener('click', () => pulseClass(btn, 'is-down', 200));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-down', 240);
      break;
    }
    case 'expand-label-btn': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-elbl';
      btn.setAttribute('aria-label', 'Create new item');
      btn.innerHTML = '<i aria-hidden="true">+</i><span><b>Create</b></span>';
      btn.addEventListener('click', () => btn.classList.toggle('is-open'));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-open', 1050);
      break;
    }
    case 'snooze-moon-pill': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-snz';
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = '<span class="lbl">Alerts On</span><i aria-hidden="true">☽</i>';
      const lbl = btn.querySelector('.lbl');
      const flip = () => {
        const on = btn.classList.toggle('is-snz');
        btn.setAttribute('aria-pressed', String(on));
        lbl.textContent = on ? 'Snoozed' : 'Alerts On';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'split-pill-dropdown': {
      const box = document.createElement('div');
      box.className = 'p5-spdd';
      box.innerHTML = '<button type="button" class="main">Save</button><button type="button" class="wing" aria-expanded="false" aria-label="More save options">▾</button><div class="pop">Save as PDF</div>';
      const wing = box.querySelector('.wing');
      const main = box.querySelector('.main');
      const flip = () => {
        const on = box.classList.toggle('is-open');
        wing.setAttribute('aria-expanded', String(on));
      };
      wing.addEventListener('click', flip);
      main.addEventListener('click', () => pulseClass(main, 'is-hit', 240));
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-open', 950);
      break;
    }
    case 'mute-slash-strike': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-mute';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Toggle mute');
      btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="sp" d="M4 9h4l5-4v14l-5-4H4z"/><path class="wv" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="sl" pathLength="1" d="M4 4l16 16"/></svg><span>Sound</span>';
      const lbl = btn.querySelector('span');
      const flip = () => {
        const on = btn.classList.toggle('is-muted');
        btn.setAttribute('aria-pressed', String(on));
        lbl.textContent = on ? 'Muted' : 'Sound';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'copy-stack-peel': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-cpy';
      btn.innerHTML = '<span class="ico" aria-hidden="true"><i class="bk"></i><i class="fr"></i></span><span>Duplicate</span>';
      const fire = () => pulseClass(btn, 'is-peel', 650);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'chevron-double-nudge': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-dchv';
      btn.innerHTML = '<span>Next</span><i class="a1" aria-hidden="true">›</i><i class="a2" aria-hidden="true">›</i>';
      const fire = () => pulseClass(btn, 'is-go', 520);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'mic-record-morph': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-rec';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Toggle recording');
      btn.innerHTML = '<span class="ring"><i></i></span><b>REC</b>';
      const txt = btn.querySelector('b');
      const flip = () => {
        const on = btn.classList.toggle('is-rec');
        btn.setAttribute('aria-pressed', String(on));
        txt.textContent = on ? 'STOP' : 'REC';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 02 UI (+9 → 39) ────────────────────────────────────────────────────
    case 'avatar-presence-ring': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-avring';
      btn.setAttribute('aria-label', 'Play story ring');
      btn.innerHTML = '<i class="r"></i><span>SK</span>';
      const fire = () => {
        btn.classList.remove('is-seen');
        pulseClass(btn, 'is-spin', 780);
        setTimeout(() => btn.classList.add('is-seen'), 760);
      };
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'badge-count-flip': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-bflip';
      btn.innerHTML = '<span class="lbl">Inbox</span><span class="num"><b>3</b></span>';
      const num = btn.querySelector('.num');
      let count = 3;
      const bump = () => {
        count = count >= 9 ? 1 : count + 1;
        const oldB = num.querySelector('b');
        const nextB = document.createElement('b');
        nextB.textContent = String(count);
        nextB.className = 'is-in';
        num.append(nextB);
        if (oldB) oldB.classList.add('is-out');
        pulseClass(btn, 'is-beat', 320);
        setTimeout(() => {
          oldB?.remove();
          nextB.classList.remove('is-in');
        }, 280);
      };
      btn.addEventListener('click', bump);
      wrap.append(btn);
      triggerDemo = bump;
      break;
    }
    case 'sort-arrow-swap': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-sort';
      btn.innerHTML = '<span class="bars"><i></i><i></i><i></i></span><b>A→Z</b>';
      const lbl = btn.querySelector('b');
      const flip = () => {
        const desc = btn.classList.toggle('is-desc');
        lbl.textContent = desc ? 'Z→A' : 'A→Z';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'filter-chip-dismiss': {
      const box = document.createElement('div');
      box.className = 'p5-fchip';
      box.innerHTML = '<span class="pill">Motion <button type="button" class="x" aria-label="Remove Motion filter">×</button></span><button type="button" class="undo">Restore +</button>';
      const x = box.querySelector('.x');
      const undo = box.querySelector('.undo');
      x.addEventListener('click', () => box.classList.add('is-gone'));
      undo.addEventListener('click', () => box.classList.remove('is-gone'));
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-gone', 950);
      break;
    }
    case 'tooltip-caret-hop': {
      const box = document.createElement('div');
      box.className = 'p5-thop';
      const tip = document.createElement('div');
      tip.className = 'tip';
      tip.textContent = 'Step 1';
      const labels = ['Step 1', 'Step 2', 'Step 3'];
      const row = document.createElement('div');
      row.className = 'dots';
      let idx = 0;
      const btns = [0, 1, 2].map((k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', labels[k]);
        b.addEventListener('click', () => set(k));
        row.append(b);
        return b;
      });
      const set = (k) => {
        idx = k % 3;
        tip.style.transform = `translateX(${(idx - 1) * 42}px)`;
        tip.textContent = labels[idx];
        btns.forEach((b, j) => b.classList.toggle('is-on', j === idx));
      };
      set(0);
      box.append(tip, row);
      wrap.append(box);
      triggerDemo = () => set(idx + 1);
      break;
    }
    case 'segmented-size-zoom': {
      const box = document.createElement('div');
      box.className = 'p5-fsz';
      box.innerHTML = '<button type="button" class="dn" aria-label="Decrease font size">A−</button><span class="g">Aa</span><button type="button" class="up" aria-label="Increase font size">A+</button><div class="tk"><i></i><i></i><i></i></div>';
      const g = box.querySelector('.g');
      const dots = [...box.querySelectorAll('.tk i')];
      let lv = 1;
      const paint = () => {
        const s = [0.78, 1, 1.24][lv];
        g.style.transform = `scale(${s})`;
        dots.forEach((d, k) => d.classList.toggle('is-on', k === lv));
      };
      paint();
      box.querySelector('.dn').addEventListener('click', () => { lv = Math.max(0, lv - 1); paint(); });
      box.querySelector('.up').addEventListener('click', () => { lv = Math.min(2, lv + 1); paint(); });
      wrap.append(box);
      triggerDemo = () => { lv = (lv + 1) % 3; paint(); };
      break;
    }
    case 'eye-blink-privacy': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-blink';
      btn.setAttribute('aria-label', 'Blink eye');
      btn.innerHTML = '<span class="scl"><i class="pup"></i><b class="lid"></b></span>';
      const fire = () => pulseClass(btn, 'is-blink', 420);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'drawer-grab-pill': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-grab';
      btn.setAttribute('aria-label', 'Nudge drawer handle');
      btn.innerHTML = '<i class="bar"></i><span>Drag up</span>';
      const fire = () => pulseClass(btn, 'is-nudge', 520);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'kbd-shortcut-chord': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-chord';
      btn.innerHTML = '<kbd class="k1">⌘</kbd><kbd class="k2">S</kbd><i class="led" aria-hidden="true"></i>';
      const fire = () => pulseClass(btn, 'is-hit', 720);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }

    // ── 03 TXT (+9 → 36) ───────────────────────────────────────────────────
    case 'vertical-drop-cap': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-dcap';
      btn.innerHTML = '<b>A</b><span><em>clean start</em><br><em>reads fast.</em></span>';
      const fire = () => {
        btn.classList.add('is-re');
        void btn.offsetWidth;
        setTimeout(() => btn.classList.remove('is-re'), 60);
      };
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'subscript-footnote-pop': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-fnote';
      btn.innerHTML = '<span class="ln">Built cleanly<sup>[1]</sup></span><small class="nt">[1] Pure CSS transform &amp; opacity</small>';
      btn.addEventListener('click', () => btn.classList.toggle('is-open'));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-open', 1100);
      break;
    }
    case 'redacted-bar-reveal': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-red';
      btn.innerHTML = '<span class="w w1"><b>Top secret</b><i></i></span><span class="w w2"><b>launch date</b><i></i></span>';
      btn.addEventListener('click', () => btn.classList.toggle('is-open'));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-open', 1100);
      break;
    }
    case 'letter-tilt-domino': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-ltip';
      btn.innerHTML = [...'MOTION'].map((c, i) => `<i style="--i:${i}">${c}</i>`).join('');
      const fire = () => pulseClass(btn, 'is-wave', 680);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'reading-time-sweep': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-kar';
      btn.innerHTML = '<span class="base">Read smooth</span><span class="top" aria-hidden="true">Read smooth</span>';
      const fire = () => btn.classList.toggle('is-on');
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-on', 1050);
      break;
    }
    case 'superscript-tag-float': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-btag';
      btn.innerHTML = '<strong>Studio</strong><b>NEW</b>';
      const fire = () => {
        btn.classList.add('is-off');
        void btn.offsetWidth;
        setTimeout(() => btn.classList.remove('is-off'), 60);
      };
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }
    case 'small-caps-pop': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-cmorph';
      btn.innerHTML = '<span class="a">EDITORIAL</span><span class="b">Editorial</span>';
      const flip = () => btn.classList.toggle('is-alt');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'split-half-headline': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-slice';
      btn.innerHTML = '<span class="t">SLICE</span><span class="b" aria-hidden="true">SLICE</span>';
      const flip = () => btn.classList.toggle('is-cut');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-cut', 900);
      break;
    }
    case 'caret-selection-sweep': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p5-tsel';
      btn.innerHTML = '<i class="hl"></i><i class="h1"></i><i class="h2"></i><span>Copy me</span>';
      const flip = () => btn.classList.toggle('is-on');
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-on', 1000);
      break;
    }

    // ── 04 SCR (+6 → 30) ───────────────────────────────────────────────────
    case 'scroll-perspective-floor': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-sfloor';
      const sid = uid('spf');
      f.innerHTML = `<div class="stage"><div class="card">ANGLE</div></div><label for="${sid}" class="sr-only">Scroll tilt</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="40">`;
      const card = f.querySelector('.card');
      const inp = f.querySelector('input');
      const setP = (v) => {
        inp.value = String(v);
        const deg = 56 - (v / 100) * 56;
        card.style.transform = `rotateX(${deg.toFixed(1)}deg)`;
      };
      inp.addEventListener('input', () => setP(Number(inp.value)));
      setP(40);
      wrap.append(f);
      triggerDemo = () => setP(Number(inp.value) > 50 ? 8 : 96);
      break;
    }
    case 'scroll-color-band-shift': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-scband';
      const sid = uid('scb');
      f.innerHTML = `<strong class="lbl">Cream</strong><label for="${sid}" class="sr-only">Scroll theme band</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="0">`;
      const lbl = f.querySelector('.lbl');
      const inp = f.querySelector('input');
      const stops = [
        ['#f5f1ea', '#141414', 'Cream'],
        ['#edde91', '#141414', 'Butter'],
        ['#ef4423', '#fffdf6', 'Coral'],
        ['#141414', '#f4efe6', 'Ink'],
      ];
      const setP = (v) => {
        inp.value = String(v);
        const i = Math.min(3, Math.floor((v / 100) * 4));
        const [bg, fg, name] = stops[i];
        f.style.background = bg;
        lbl.style.color = fg;
        lbl.textContent = name;
      };
      inp.addEventListener('input', () => setP(Number(inp.value)));
      setP(0);
      wrap.append(f);
      triggerDemo = () => setP(((Math.floor((Number(inp.value) / 100) * 4) + 1) % 4) * 30 + 5);
      break;
    }
    case 'scroll-margin-rail-notes': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-smnote';
      const sid = uid('smn');
      f.innerHTML = `<div class="row"><div class="lines"><i></i><i class="hi"></i><i></i></div><span class="note">Note!</span></div><label for="${sid}" class="sr-only">Scroll margin note</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="25">`;
      const inp = f.querySelector('input');
      const setP = (v) => {
        inp.value = String(v);
        f.classList.toggle('is-in', v >= 45);
      };
      inp.addEventListener('input', () => setP(Number(inp.value)));
      setP(25);
      wrap.append(f);
      triggerDemo = () => setP(Number(inp.value) >= 45 ? 15 : 78);
      break;
    }
    case 'scroll-step-breadcrumb': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-scrumb';
      const sid = uid('scr');
      f.innerHTML = `<div class="tr"><b>Intro</b><i><u></u></i><b>Spec</b><i><u></u></i><b>End</b></div><label for="${sid}" class="sr-only">Scroll breadcrumb progress</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="50">`;
      const bars = [...f.querySelectorAll('u')];
      const lbls = [...f.querySelectorAll('b')];
      const inp = f.querySelector('input');
      const setP = (v) => {
        inp.value = String(v);
        bars[0].style.transform = `scaleX(${Math.max(0, Math.min(1, v / 50))})`;
        bars[1].style.transform = `scaleX(${Math.max(0, Math.min(1, (v - 50) / 50))})`;
        lbls[0].classList.toggle('is-on', v >= 0);
        lbls[1].classList.toggle('is-on', v >= 48);
        lbls[2].classList.toggle('is-on', v >= 94);
      };
      inp.addEventListener('input', () => setP(Number(inp.value)));
      setP(50);
      wrap.append(f);
      triggerDemo = () => setP(Number(inp.value) >= 80 ? 10 : Number(inp.value) >= 40 ? 96 : 52);
      break;
    }
    case 'scroll-split-counter': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-sdepth';
      const sid = uid('sdp');
      f.innerHTML = `<div class="view"><div class="ticks">${'<i></i>'.repeat(9)}</div><b class="ptr">▸</b><span class="val">32m</span></div><label for="${sid}" class="sr-only">Scroll depth gauge</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="40">`;
      const ticks = f.querySelector('.ticks');
      const val = f.querySelector('.val');
      const inp = f.querySelector('input');
      const setP = (v) => {
        inp.value = String(v);
        ticks.style.transform = `translateY(${-(v / 100) * 52}px)`;
        val.textContent = `${Math.round((v / 100) * 80)}m`;
      };
      inp.addEventListener('input', () => setP(Number(inp.value)));
      setP(40);
      wrap.append(f);
      triggerDemo = () => setP(Number(inp.value) > 55 ? 12 : 88);
      break;
    }
    case 'scroll-corner-fold-peek': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-speel';
      const sid = uid('spl');
      f.innerHTML = `<span class="txt">Keep reading…</span><i class="tab"></i><label for="${sid}" class="sr-only">Scroll corner peel</label><input id="${sid}" class="p2-range" type="range" min="0" max="100" value="20">`;
      const inp = f.querySelector('input');
      const setP = (v) => {
        inp.value = String(v);
        f.classList.toggle('is-peek', v >= 50);
      };
      inp.addEventListener('input', () => setP(Number(inp.value)));
      setP(20);
      wrap.append(f);
      triggerDemo = () => setP(Number(inp.value) >= 50 ? 18 : 85);
      break;
    }

    // ── 05 TRN (+9 → 27) ───────────────────────────────────────────────────
    case 'venetian-blind-flip': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-vbf';
      f.innerHTML = [0, 1, 2, 3].map((i) => `<div class="sl" style="--i:${i}"><b class="fa">A</b><b class="fb">B</b></div>`).join('');
      const flip = () => f.classList.toggle('is-b');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'peel-stack-toss': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-toss';
      f.innerHTML = '<div class="bk">B</div><div class="fr">A</div>';
      const flip = () => f.classList.toggle('is-b');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-b', 1000);
      break;
    }
    case 'corner-circle-bloom': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-cbl';
      f.innerHTML = '<span class="a">A</span><span class="b">B</span>';
      const flip = () => f.classList.toggle('is-b');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'step-stairs-wipe': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-stair';
      f.innerHTML = '<span class="base">A</span>' + [0, 1, 2, 3].map((i) => `<i style="--i:${i};top:${i * 25}%"></i>`).join('') + '<span class="top">B</span>';
      const flip = () => f.classList.toggle('is-b');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'ripple-ring-crossfade': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-rxf';
      f.innerHTML = '<span class="a">A</span><span class="b">B</span><i class="r1"></i><i class="r2"></i>';
      const flip = () => {
        f.classList.toggle('is-b');
        pulseClass(f, 'is-ring', 620);
      };
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'zoom-tunnel-swap': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-ztun';
      f.innerHTML = '<span class="a">A</span><span class="b">B</span>';
      const flip = () => f.classList.toggle('is-b');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'zigzag-tear-curtain': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-wcur';
      f.innerHTML = '<span class="a">A</span><div class="wv"><svg viewBox="0 0 24 100" preserveAspectRatio="none"><path d="M24 0 H6 Q18 12 6 25 Q-4 37 6 50 Q18 62 6 75 Q-4 87 6 100 H24 Z"/></svg><b>B</b></div>';
      const flip = () => f.classList.toggle('is-b');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'squeeze-accordion-swap': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-sqz';
      f.innerHTML = '<span class="a">A</span><span class="b">B</span>';
      const flip = () => f.classList.toggle('is-b');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'split-quad-converge': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-quad';
      f.innerHTML = [0, 1, 2, 3].map((i) => `<i style="--i:${i}"><b>${i === 0 ? 'A' : ''}</b><u>${i === 3 ? 'B' : ''}</u></i>`).join('');
      const flip = () => f.classList.toggle('is-b');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }

    // ── 06 CUR (+6 → 27) ───────────────────────────────────────────────────
    case 'compass-arrow-pointer': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-cptr';
      f.innerHTML = '<span class="arr">➤</span>';
      const arr = f.querySelector('.arr');
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = f.getBoundingClientRect();
        const deg = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * (180 / Math.PI);
        arr.style.transform = `rotate(${deg.toFixed(1)}deg)`;
      });
      let a = 0;
      triggerDemo = () => { a = (a + 125) % 360; arr.style.transform = `rotate(${a}deg)`; };
      wrap.append(f);
      break;
    }
    case 'eye-pupil-tracker': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-eyes';
      f.innerHTML = '<span><i></i></span><span><i></i></span>';
      const pups = [...f.querySelectorAll('i')];
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        pups.forEach((p) => {
          const r = p.parentElement.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          const ang = Math.atan2(dy, dx);
          const dist = Math.min(6, Math.hypot(dx, dy) * 0.14);
          p.style.transform = `translate(${(Math.cos(ang) * dist).toFixed(1)}px, ${(Math.sin(ang) * dist).toFixed(1)}px)`;
        });
      });
      f.addEventListener('pointerleave', () => pups.forEach((p) => { p.style.transform = ''; }));
      let side = 1;
      triggerDemo = () => { side *= -1; pups.forEach((p) => { p.style.transform = `translate(${side * 5}px, -1px)`; }); };
      wrap.append(f);
      break;
    }
    case 'hover-ruler-readout': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-ruler';
      f.innerHTML = '<i class="gx"></i><i class="gy"></i><b class="rd">84, 46</b>';
      const gx = f.querySelector('.gx');
      const gy = f.querySelector('.gy');
      const rd = f.querySelector('.rd');
      const setXY = (x, y) => {
        const cx = Math.max(4, Math.min(f.clientWidth - 4 || 160, x));
        const cy = Math.max(4, Math.min(f.clientHeight - 4 || 80, y));
        gx.style.left = `${cx}px`;
        gy.style.top = `${cy}px`;
        rd.textContent = `${Math.round(cx)}, ${Math.round(cy)}`;
      };
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = f.getBoundingClientRect();
        setXY(e.clientX - r.left, e.clientY - r.top);
      });
      let step = 0;
      triggerDemo = () => {
        step = (step + 1) % 3;
        const pts = [[46, 28], [122, 54], [84, 42]];
        setXY(pts[step][0], pts[step][1]);
      };
      wrap.append(f);
      break;
    }
    case 'magnetic-grid-snap': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-gsnap';
      const ring = document.createElement('b');
      ring.className = 'halo';
      const dots = Array.from({ length: 8 }, () => {
        const d = document.createElement('i');
        return d;
      });
      const grid = document.createElement('div');
      grid.className = 'g';
      dots.forEach((d) => grid.append(d));
      f.append(grid, ring);
      let idx = 2;
      const snapTo = (k) => {
        idx = k;
        const col = k % 4;
        const row = Math.floor(k / 4);
        ring.style.transform = `translate(${(col - 1.5) * 32}px, ${(row - 0.5) * 28}px)`;
      };
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        let best = 0, bd = Infinity;
        dots.forEach((d, k) => {
          const r = d.getBoundingClientRect();
          const dist = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          if (dist < bd) { bd = dist; best = k; }
        });
        snapTo(best);
      });
      snapTo(2);
      wrap.append(f);
      triggerDemo = () => snapTo((idx + 3) % 8);
      break;
    }
    case 'hover-label-tag-follow': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-tagf';
      f.innerHTML = '<span class="z w"></span><span class="z c"></span><b class="pill">WARM</b>';
      const pill = f.querySelector('.pill');
      const setZone = (x, y, cool) => {
        pill.textContent = cool ? 'COOL' : 'WARM';
        pill.style.transform = `translate(${x}px, ${y}px)`;
      };
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = f.getBoundingClientRect();
        const x = Math.max(-44, Math.min(44, e.clientX - r.left - r.width / 2));
        const y = Math.max(-18, Math.min(18, e.clientY - r.top - r.height / 2));
        setZone(x, y, e.clientX > r.left + r.width / 2);
      });
      let cool = false;
      triggerDemo = () => { cool = !cool; setZone(cool ? 34 : -34, cool ? 4 : -4, cool); };
      wrap.append(f);
      break;
    }
    case 'scratch-reveal-dots': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-bfade';
      const cells = Array.from({ length: 18 }, () => {
        const i = document.createElement('i');
        const light = () => pulseClass(i, 'is-lit', 680);
        i.addEventListener('pointerenter', () => { if (finePtr() && !reduced()) light(); });
        i.addEventListener('click', light);
        f.append(i);
        return i;
      });
      wrap.append(f);
      triggerDemo = () => cells.forEach((c, k) => setTimeout(() => pulseClass(c, 'is-lit', 520), (k % 6) * 65));
      break;
    }

    // ── 07 IMG (+9 → 27) ───────────────────────────────────────────────────
    case 'duotone-color-shift': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-duo';
      f.innerHTML = '<svg viewBox="0 0 160 80"><rect width="160" height="80" class="bg"/><circle cx="118" cy="24" r="14" class="sn"/><path d="M0 80 L46 32 L86 64 L118 40 L160 80 Z" class="mt"/></svg>';
      const flip = () => f.classList.toggle('is-color');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'frame-mat-zoom': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-mat';
      f.innerHTML = '<div class="art"><span>ART</span></div>';
      const flip = () => f.classList.toggle('is-mat');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'loupe-magnifier-card': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-loupe';
      f.innerHTML = '<span class="base">UI</span><i class="glass"><span>UI</span></i>';
      const flip = () => f.classList.toggle('is-on');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-on', 1000);
      break;
    }
    case 'arch-window-mask': {
      const f = document.createElement('button');
      f.type = 'button';
      f.className = 'p5-arch';
      f.innerHTML = '<i></i>';
      const flip = () => f.classList.toggle('is-arch');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'panorama-pan-window': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-pano';
      f.innerHTML = '<svg viewBox="0 0 280 76"><rect width="280" height="76" fill="#141414"/><circle cx="70" cy="24" r="10" fill="#edde91"/><circle cx="220" cy="22" r="12" fill="#ef4423"/><path d="M0 76 L36 38 L78 62 L120 26 L168 58 L210 34 L250 56 L280 42 V76 Z" fill="#f5f1ea" opacity="0.9"/></svg>';
      const flip = () => f.classList.toggle('is-pan');
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'mosaic-tile-assemble': {
      const f = document.createElement('button');
      f.type = 'button';
      f.className = 'p5-mos';
      const cols = ['#ef4423', '#141414', '#edde91', '#2a67ee', '#1b7847', '#ef4423'];
      f.innerHTML = cols.map((c, i) => `<i style="--d:${(i % 3 + Math.floor(i / 3)) * 55}ms;background:${c}"></i>`).join('');
      const fire = () => { f.classList.add('is-zero'); void f.offsetWidth; setTimeout(() => f.classList.remove('is-zero'), 70); };
      f.addEventListener('click', fire);
      wrap.append(f);
      triggerDemo = fire;
      break;
    }
    case 'spotlight-band-scan': {
      const f = document.createElement('div');
      f.className = 'lp-frame p5-slit';
      f.innerHTML = '<span class="dim">SCAN</span><span class="lit" aria-hidden="true">SCAN</span><i class="beam"></i>';
      const fire = () => pulseClass(f, 'is-scan', 900);
      f.addEventListener('click', fire);
      wrap.append(f);
      triggerDemo = fire;
      break;
    }
    case 'tape-photo-mount': {
      const f = document.createElement('button');
      f.type = 'button';
      f.className = 'p5-tape';
      f.innerHTML = '<i class="t1"></i><i class="t2"></i><span>NOTE</span>';
      const flip = () => { f.classList.add('is-off'); void f.offsetWidth; setTimeout(() => f.classList.remove('is-off'), 70); };
      f.addEventListener('click', flip);
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'aspect-ratio-morph': {
      const box = document.createElement('div');
      box.className = 'p5-ratio';
      box.innerHTML = '<div class="fr"><i></i></div><div class="ctrl"><button type="button" data-r="w">16:9</button><button type="button" data-r="s">1:1</button><button type="button" data-r="p">4:5</button></div>';
      const fr = box.querySelector('.fr');
      const btns = [...box.querySelectorAll('button')];
      const modes = ['w', 's', 'p'];
      let idx = 0;
      const set = (m) => {
        idx = modes.indexOf(m);
        fr.dataset.r = m;
        btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.r === m)));
      };
      btns.forEach((b) => b.addEventListener('click', () => set(b.dataset.r)));
      set('w');
      wrap.append(box);
      triggerDemo = () => set(modes[(idx + 1) % 3]);
      break;
    }

    default:
      return null;
  }

  return triggerDemo;
}
