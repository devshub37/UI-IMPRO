// Pack 6: 24 fresh, unique interactive demos
// (10 @lottiewizard reel toggles, 1 @uiximran reel loader, 13 unique web UI patterns).
export function buildPack6Demo(anim, wrap, { uid, reduced, finePtr, pulseClass }) {
  let triggerDemo = () => {};

  switch (anim.id) {
    // ── 10 @lottiewizard Reel Toggles (UI) ─────────────────────────────────
    case 'geode-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p6-geode';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Geode crack toggle');
      btn.innerHTML = '<span class="cav"><i class="cr1"></i><i class="cr2"></i><i class="cr3"></i><b class="gl"></b></span><span class="lid top"></span><span class="lid bot"></span><i class="kn"></i>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'tortoise-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p6-tort';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Tortoise walk toggle');
      btn.innerHTML = '<span class="flw"><i></i><i></i><i></i></span><span class="guy"><b class="legs"><u></u><u></u></b><b class="hd"></b><b class="sh"></b></span>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
        pulseClass(btn, 'is-walk', 960);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'twist-ribbon-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p6-twist';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Satin twist ribbon toggle');
      btn.innerHTML = '<span class="rib"><i class="fa"></i><i class="fb"></i></span><b class="kn"></b>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'claw-crane-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p6-claw';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Arcade claw crane toggle');
      btn.innerHTML = '<span class="rail"><span class="arm"><i class="cable"></i><b class="pinc"></b></span></span><span class="trk"><i class="mq"></i><b class="kn">★</b></span>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
        pulseClass(btn, 'is-grab', 960);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'cassette-rewind-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p6-cass';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Cassette rewind toggle');
      btn.innerHTML = '<span class="sp s1"><b></b></span><span class="win"><i></i></span><span class="sp s2"><b></b></span>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
        pulseClass(btn, 'is-spin', 680);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'drawbridge-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p6-brdg';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Drawbridge span toggle');
      btn.innerHTML = '<span class="water"></span><i class="sp l"></i><i class="sp r"></i><b class="kn"></b>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'slinky-coil-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p6-slky';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Slinky coil toggle');
      btn.innerHTML = [0, 1, 2, 3, 4].map((i) => `<i style="--i:${i}"></i>`).join('');
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
        pulseClass(btn, 'is-hop', 640);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'sewn-button-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p6-sewn';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Sewn button toggle');
      btn.innerHTML = '<span class="emb"></span><b class="bt"><i></i><i></i><i></i><i></i></b>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'balloon-lap-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p6-bln';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Hot air balloon toggle');
      btn.innerHTML = '<svg class="arc" viewBox="0 0 84 42" aria-hidden="true"><path d="M16 32 Q42 -6 68 32"/></svg><span class="trk"></span><b class="orb"><u></u></b>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
        pulseClass(btn, 'is-fly', 860);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }
    case 'three-cups-toggle': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'switch';
      btn.className = 'p6-cups';
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', 'Three cups shell game toggle');
      btn.innerHTML = '<b class="ball"></b><i class="cp c1"></i><i class="cp c2"></i><i class="cp c3"></i>';
      const flip = () => {
        const on = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', String(on));
        pulseClass(btn, 'is-shuf', 840);
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 2 Unique Web UI Controls ───────────────────────────────────────────
    case 'anchor-snap-tooltip': {
      const f = document.createElement('div');
      f.className = 'lp-frame p6-anc';
      f.innerHTML = '<button type="button" class="tr"><span>Hover / Tap</span><b class="tip">Auto-flipped</b></button>';
      const flip = () => f.classList.toggle('is-bot');
      f.querySelector('button').addEventListener('click', flip);
      f.addEventListener('click', (e) => { if (e.target === f) flip(); });
      wrap.append(f);
      triggerDemo = flip;
      break;
    }
    case 'rotary-volume-knob': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p6-knob';
      btn.setAttribute('aria-label', 'Step rotary knob');
      btn.innerHTML = '<span class="tks">' + [-120, -40, 40, 120].map((a) => `<i style="transform:rotate(${a}deg) translateY(-27px)"></i>`).join('') + '</span><span class="dl"><b></b></span>';
      const dl = btn.querySelector('.dl');
      const tks = [...btn.querySelectorAll('.tks i')];
      const degs = [-120, -40, 40, 120];
      let step = 1;
      const paint = () => {
        dl.style.transform = `rotate(${degs[step]}deg)`;
        tks.forEach((t, k) => t.classList.toggle('is-on', k <= step));
      };
      paint();
      const next = () => { step = (step + 1) % 4; paint(); };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }

    // ── 03 TXT ─────────────────────────────────────────────────────────────
    case 'blend-mode-headline': {
      const f = document.createElement('div');
      f.className = 'lp-frame p6-blnd';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Trigger blend invert sweep');
      f.innerHTML = '<i class="slab"></i><span>CONTRAST</span>';
      const flip = () => f.classList.toggle('is-alt');
      f.addEventListener('click', flip);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      wrap.append(f);
      triggerDemo = () => pulseClass(f, 'is-alt', 980);
      break;
    }

    // ── 05 TRN ─────────────────────────────────────────────────────────────
    case 'view-transition-card-morph': {
      const f = document.createElement('div');
      f.className = 'lp-frame p6-vtm';
      f.setAttribute('role', 'button');
      f.setAttribute('tabindex', '0');
      f.setAttribute('aria-label', 'Toggle shared element morph');
      f.innerHTML = '<i class="hero"></i><b class="ttl">Case Study</b><span class="sub">Smooth morph</span>';
      const flip = () => f.classList.toggle('is-det');
      f.addEventListener('click', flip);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      wrap.append(f);
      triggerDemo = flip;
      break;
    }

    // ── 06 CUR ─────────────────────────────────────────────────────────────
    case 'edge-avoid-pill': {
      const f = document.createElement('div');
      f.className = 'lp-frame p6-shy';
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = 'Catch me';
      const spots = [[-36, -16], [36, 14], [32, -16], [-34, 15], [0, 0]];
      let si = 0;
      const dodge = () => {
        si = (si + 1) % spots.length;
        const [x, y] = spots[si];
        b.style.transform = `translate(${x}px, ${y}px)`;
      };
      b.addEventListener('pointerenter', () => { if (finePtr() && !reduced()) dodge(); });
      b.addEventListener('click', dodge);
      f.append(b);
      wrap.append(f);
      triggerDemo = dodge;
      break;
    }

    // ── 08 LDR (1 @uiximran + 2 unique web loaders) ────────────────────────
    case 'matrix-blob-loader': {
      const el = document.createElement('div');
      el.className = 'p6-mblob';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-label', 'Loading');
      const delays = [
        4, 2, 1, 2, 4,
        2, 1, 0, 1, 2,
        1, 0, 0, 0, 1,
        2, 1, 0, 1, 2,
        4, 2, 1, 2, 4,
      ];
      el.innerHTML = delays.map((d) => `<i style="animation-delay:${d * 140}ms"></i>`).join('');
      wrap.append(el);
      break;
    }
    case 'tetris-block-drop': {
      wrap.innerHTML = '<div class="p6-tet" role="status" aria-label="Loading"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>';
      break;
    }
    case 'spiral-dot-bloom': {
      const el = document.createElement('div');
      el.className = 'p6-sprl';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-label', 'Loading');
      el.innerHTML = Array.from({ length: 8 }, (_, k) => {
        const ang = k * 48;
        const rad = 8 + k * 2.5;
        return `<i style="transform:rotate(${ang}deg) translate(${rad.toFixed(1)}px);animation-delay:${k * 120}ms"></i>`;
      }).join('');
      wrap.append(el);
      break;
    }

    // ── 09 SVG ─────────────────────────────────────────────────────────────
    case 'map-pin-drop-bounce': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p6-pin';
      btn.setAttribute('aria-label', 'Drop map pin');
      btn.innerHTML = '<svg viewBox="0 0 48 56" aria-hidden="true"><ellipse class="shd" cx="24" cy="49" rx="11" ry="3.5"/><path class="mk" d="M24 6C15.7 6 9 12.7 9 21c0 11 15 26 15 26s15-15 15-26c0-8.3-6.7-15-15-15z"/><circle class="hl" cx="24" cy="21" r="5.5"/></svg>';
      const fire = () => pulseClass(btn, 'is-drop', 820);
      btn.addEventListener('click', fire);
      wrap.append(btn);
      triggerDemo = fire;
      break;
    }

    // ── 12 DATA ────────────────────────────────────────────────────────────
    case 'sankey-flow-ribbons': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p6-snk';
      btn.setAttribute('aria-label', 'Flow stream ribbons');
      btn.innerHTML = '<svg viewBox="0 0 148 64" aria-hidden="true"><path class="f1" d="M18 24 C66 24, 78 16, 130 16"/><path class="f2" d="M18 39 C66 39, 78 48, 130 48"/><path class="fl1" d="M18 24 C66 24, 78 16, 130 16"/><path class="fl2" d="M18 39 C66 39, 78 48, 130 48"/><rect x="8" y="13" width="12" height="38" rx="3" class="nd"/><rect x="128" y="8" width="12" height="17" rx="3" class="t1"/><rect x="128" y="38" width="12" height="19" rx="3" class="t2"/></svg>';
      btn.addEventListener('click', () => btn.classList.toggle('is-alt'));
      wrap.append(btn);
      triggerDemo = () => pulseClass(btn, 'is-alt', 950);
      break;
    }
    case 'venn-overlap-shift': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p6-venn';
      btn.setAttribute('aria-label', 'Toggle Venn overlap');
      btn.innerHTML = '<i class="a"></i><i class="b"></i><b>12</b>';
      const num = btn.querySelector('b');
      const flip = () => {
        const on = btn.classList.toggle('is-in');
        num.textContent = on ? '28' : '12';
      };
      btn.addEventListener('click', flip);
      wrap.append(btn);
      triggerDemo = flip;
      break;
    }

    // ── 13 FRM ─────────────────────────────────────────────────────────────
    case 'slug-auto-mirror': {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'p6-slug';
      const titles = ['Hello World', 'Launch Notes', 'Design System'];
      let i = 0;
      const toSlug = (s) => '/' + s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      btn.innerHTML = `<strong class="ti">${titles[0]}</strong><code class="sl">${toSlug(titles[0])}</code>`;
      const ti = btn.querySelector('.ti');
      const sl = btn.querySelector('.sl');
      const next = () => {
        i = (i + 1) % titles.length;
        ti.textContent = titles[i];
        sl.textContent = toSlug(titles[i]);
        pulseClass(sl, 'is-pop', 300);
      };
      btn.addEventListener('click', next);
      wrap.append(btn);
      triggerDemo = next;
      break;
    }

    // ── 14 LYT ─────────────────────────────────────────────────────────────
    case 'drag-reorder-rows': {
      const box = document.createElement('div');
      box.className = 'p6-reord';
      box.innerHTML = '<div class="rows"><span class="r r1"><i></i><b>Design</b></span><span class="r r2"><i></i><b>Ship</b></span></div><button type="button" aria-label="Swap row order">⇅</button>';
      const flip = () => box.classList.toggle('is-swp');
      box.querySelector('button').addEventListener('click', flip);
      wrap.append(box);
      triggerDemo = flip;
      break;
    }
    case 'thread-reply-branch': {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'p6-thrd';
      box.innerHTML = '<span class="par">Main note</span><svg viewBox="0 0 18 44" aria-hidden="true"><path pathLength="1" d="M6 0 V32 Q6 36 10 36 H18"/></svg><span class="rep r1">Reply 1</span><span class="rep r2">Reply 2</span>';
      const flip = () => box.classList.toggle('is-open');
      box.addEventListener('click', flip);
      wrap.append(box);
      triggerDemo = () => pulseClass(box, 'is-open', 1100);
      break;
    }

    default:
      return null;
  }

  return triggerDemo;
}
