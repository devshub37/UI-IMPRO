// Builds and wires all 168 interactive specimen demos across 14 categories.
// Core demos (01–90) live here; 91–132 in specimen-extra.js; 133–168 in specimen-pack2.js.
// Returns { element, triggerDemo } so Auto-Wave mode can animate cells asynchronously.

import { buildExtraSpecimenControl } from './specimen-extra.js';

const uid = (p) => `${p}-${Math.random().toString(36).slice(2, 7)}`;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePtr = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function pulseClass(el, cls, ms = 750) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  clearTimeout(Number(el.dataset.pt || 0));
  el.dataset.pt = String(setTimeout(() => el.classList.remove(cls), ms));
}

export function buildSpecimenControl(anim) {
  const wrap = document.createElement('div');
  wrap.style.display = 'inline-flex';
  wrap.style.alignItems = 'center';
  wrap.style.justifyContent = 'center';

  let triggerDemo = () => {};

  switch (anim.id) {
    case 'press-down': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-press';
      b.textContent = 'Press';
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 420);
      break;
    }

    case 'ripple': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-ripple';
      b.innerHTML = '<span>Tap</span>';
      const spawn = (x, y) => {
        const d = document.createElement('i');
        d.className = 'ripple-dot';
        const r = b.getBoundingClientRect();
        const sz = Math.max(r.width, r.height);
        d.style.width = d.style.height = `${sz}px`;
        d.style.left = `${x}px`;
        d.style.top = `${y}px`;
        b.append(d);
        setTimeout(() => d.remove(), 600);
      };
      b.addEventListener('click', (e) => {
        const r = b.getBoundingClientRect();
        const sx = b.offsetWidth ? r.width / b.offsetWidth : 1;
        const sy = b.offsetHeight ? r.height / b.offsetHeight : 1;
        spawn((e.clientX - r.left) / sx, (e.clientY - r.top) / sy);
      });
      wrap.append(b);
      triggerDemo = () => spawn(56, 22);
      break;
    }

    case 'jelly': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-jelly';
      b.textContent = 'Boing';
      b.addEventListener('click', () => pulseClass(b, 'is-active', 560));
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 560);
      break;
    }

    case 'magnetic': {
      wrap.className = 'mag-wrap';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-magnetic';
      b.innerHTML = '<span>Pull</span>';
      const lbl = b.querySelector('span');
      wrap.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = b.getBoundingClientRect();
        const dx = Math.max(-10, Math.min(10, (e.clientX - (r.left + r.width / 2)) * 0.3));
        const dy = Math.max(-8, Math.min(8, (e.clientY - (r.top + r.height / 2)) * 0.3));
        b.style.transform = `translate(${dx}px, ${dy}px)`;
        lbl.style.transform = `translate(${dx * 0.6}px, ${dy * 0.6}px)`;
      });
      wrap.addEventListener('pointerleave', () => {
        b.style.transform = '';
        lbl.style.transform = '';
      });
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-demo', 780);
      break;
    }

    case 'tilt-3d': {
      wrap.className = 'tilt-wrap';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-tilt';
      b.textContent = 'Tilt';
      b.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = b.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        b.style.transform = `rotateX(${-py * 24}deg) rotateY(${px * 26}deg)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-demo', 800);
      break;
    }

    case 'echo-ring': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-echo';
      b.innerHTML = '<span>Ping</span><i class="echo-ring"></i><i class="echo-ring"></i>';
      b.addEventListener('click', () => pulseClass(b, 'is-active', 820));
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 820);
      break;
    }

    case 'fill-sweep': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--outline b-sweep';
      b.innerHTML = '<span>Hover</span>';
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 860);
      break;
    }

    case 'border-draw': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--outline b-border-draw';
      b.innerHTML = '<span>Explore</span><svg class="bd-svg" viewBox="0 0 120 48" preserveAspectRatio="none"><rect x="1.5" y="1.5" width="117" height="45" rx="22.5" ry="22.5"/></svg>';
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 960);
      break;
    }

    case 'shine': {
      wrap.className = 'shine-wrap';
      wrap.innerHTML = '<button type="button" class="sb sb--outline b-shine"><span>Go Pro</span><i class="shine-bar"></i></button><span class="spark spark-1" aria-hidden="true">✦</span><span class="spark spark-2" aria-hidden="true">✦</span>';
      const b = wrap.querySelector('button');
      b.addEventListener('click', () => pulseClass(wrap, 'is-active', 720));
      triggerDemo = () => {
        pulseClass(wrap, 'is-active', 720);
        pulseClass(b, 'is-active', 720);
      };
      break;
    }

    case 'pixel-fill': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-pixel';
      const cells = Array.from({ length: 16 }, (_, i) => `<i style="transition-delay:${(i % 8) * 28 + Math.floor(i / 8) * 35}ms"></i>`).join('');
      b.innerHTML = `<span class="px-grid" aria-hidden="true">${cells}</span><span>Start</span>`;
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 860);
      break;
    }

    case 'spotlight': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-spot';
      b.innerHTML = '<span>Look</span>';
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--mx', `${e.clientX - r.left}px`);
        b.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 820);
      break;
    }

    case 'liquid-fill': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--outline b-liqfill';
      b.innerHTML = '<i class="liqfill-wave" aria-hidden="true"></i><span>Fill up</span>';
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 980);
      break;
    }

    case 'text-roll': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--outline b-roll';
      b.innerHTML = `<span class="roll-window"><span>Let's go</span><span>Let's go</span></span>`;
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 860);
      break;
    }

    case 'arrow-slide': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--outline b-arrow';
      b.innerHTML = '<span>Next</span><span class="arr" aria-hidden="true">→</span>';
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 820);
      break;
    }

    case 'flip': {
      wrap.className = 'flip-wrap';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb b-flip';
      b.innerHTML = '<span class="flip-face flip-front">Buy</span><span class="flip-face flip-back">Thanks!</span>';
      b.addEventListener('click', () => b.classList.toggle('is-flipped'));
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 960);
      break;
    }

    case 'peel': {
      wrap.className = 'peel-wrap';
      wrap.innerHTML = '<div class="peel-under" aria-hidden="true">♥</div><button type="button" class="sb sb--solid b-peel">Peel</button>';
      wrap.querySelector('button').addEventListener('click', () => pulseClass(wrap, 'is-active', 920));
      triggerDemo = () => pulseClass(wrap, 'is-active', 920);
      break;
    }

    case 'tooltip': {
      wrap.className = 'tip-wrap';
      wrap.innerHTML = '<span class="tip-bubble">Ctrl + S</span><button type="button" class="sb sb--outline">Save</button>';
      wrap.querySelector('button').addEventListener('click', () => pulseClass(wrap, 'is-active', 980));
      triggerDemo = () => pulseClass(wrap, 'is-active', 980);
      break;
    }

    case 'gooey-split': {
      wrap.className = 'goo-wrap';
      wrap.innerHTML = '<button type="button" class="sb sb--solid b-goo">New</button><button type="button" class="goo-plus" aria-label="Quick add">+</button>';
      wrap.querySelector('.b-goo').addEventListener('click', () => wrap.classList.toggle('is-active'));
      triggerDemo = () => pulseClass(wrap, 'is-active', 1000);
      break;
    }

    case 'load-to-check': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-loadcheck';
      b.innerHTML = '<span>Submit</span>';
      let busy = false;
      const run = () => {
        if (busy) return;
        busy = true;
        b.classList.add('is-loading');
        setTimeout(() => {
          b.classList.remove('is-loading');
          b.classList.add('is-done');
          b.innerHTML = '<span>✓</span>';
          setTimeout(() => {
            b.classList.remove('is-done');
            b.innerHTML = '<span>Submit</span>';
            busy = false;
          }, 1050);
        }, 720);
      };
      b.addEventListener('click', run);
      wrap.append(b);
      triggerDemo = run;
      break;
    }

    case 'download': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-download';
      b.innerHTML = '<i class="dl-fill" aria-hidden="true"></i><span>Get</span>';
      const lbl = b.querySelector('span');
      let busy = false;
      const run = () => {
        if (busy) return;
        busy = true;
        let p = 0;
        const iv = setInterval(() => {
          p = Math.min(100, p + 12);
          b.style.setProperty('--dp', (p / 100).toFixed(2));
          lbl.textContent = p < 100 ? `↓ ${p}%` : '✓ Got it';
          if (p >= 100) {
            clearInterval(iv);
            setTimeout(() => {
              b.style.setProperty('--dp', '0');
              lbl.textContent = 'Get';
              busy = false;
            }, 950);
          }
        }, 80);
      };
      b.addEventListener('click', run);
      wrap.append(b);
      triggerDemo = run;
      break;
    }

    case 'hold-confirm': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-hold';
      b.innerHTML = '<span>Hold</span><svg class="hold-svg" viewBox="0 0 124 52" preserveAspectRatio="none"><rect x="2" y="2" width="120" height="48" rx="24"/></svg>';
      const lbl = b.querySelector('span');
      let raf = null, prog = 0, holding = false, done = false;
      const tick = () => {
        if (done) return;
        prog = holding ? Math.min(1, prog + 0.032) : Math.max(0, prog - 0.07);
        b.style.setProperty('--ho', String(Math.round(340 * (1 - prog))));
        if (prog >= 1) {
          done = true; b.classList.add('is-done'); lbl.textContent = '✓ Done';
          setTimeout(() => { done = false; prog = 0; b.classList.remove('is-done'); b.style.setProperty('--ho', '340'); lbl.textContent = 'Hold'; }, 1000);
          raf = null; return;
        }
        if (holding || prog > 0) raf = requestAnimationFrame(tick); else raf = null;
      };
      const start = (e) => { e.preventDefault(); holding = true; if (!raf) raf = requestAnimationFrame(tick); };
      const stop = () => { holding = false; if (!raf) raf = requestAnimationFrame(tick); };
      b.addEventListener('pointerdown', start);
      b.addEventListener('pointerup', stop);
      b.addEventListener('pointerleave', stop);
      b.addEventListener('pointercancel', stop);
      b.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); });
      b.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') stop(); });
      wrap.append(b);
      triggerDemo = () => { holding = true; if (!raf) raf = requestAnimationFrame(tick); setTimeout(stop, 820); };
      break;
    }

    case 'slide-unlock': {
      const tr = document.createElement('div');
      tr.className = 'slide-track';
      tr.setAttribute('role', 'button');
      tr.setAttribute('tabindex', '0');
      tr.innerHTML = '<i class="slide-fill"></i><span class="slide-knob">🔒</span><span class="slide-label">Slide</span>';
      const knob = tr.querySelector('.slide-knob');
      const lbl = tr.querySelector('.slide-label');
      let open = false;
      const setOpen = (v) => {
        open = v;
        tr.style.setProperty('--sp', v ? '1' : '0');
        knob.textContent = v ? '🔓' : '🔒';
        lbl.textContent = v ? 'Open' : 'Slide';
      };
      tr.addEventListener('click', () => setOpen(!open));
      tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(!open); } });
      wrap.append(tr);
      triggerDemo = () => { setOpen(true); setTimeout(() => setOpen(false), 950); };
      break;
    }

    case 'copied': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--outline b-copied';
      b.textContent = 'Copy';
      const run = () => {
        b.classList.add('is-done');
        b.textContent = '✓ Copied';
        setTimeout(() => { b.classList.remove('is-done'); b.textContent = 'Copy'; }, 1050);
      };
      b.addEventListener('click', run);
      wrap.append(b);
      triggerDemo = run;
      break;
    }

    case 'error-shake': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-shake';
      b.textContent = 'Log in';
      const run = () => {
        b.textContent = 'Nope';
        pulseClass(b, 'is-err', 680);
        setTimeout(() => { b.textContent = 'Log in'; }, 720);
      };
      b.addEventListener('click', run);
      wrap.append(b);
      triggerDemo = run;
      break;
    }

    case 'like-burst': {
      let n = 128;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--outline b-like';
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = `<span class="like-heart">♡</span><span class="mono">${n}</span>`;
      const h = b.querySelector('.like-heart');
      const cnt = b.querySelector('.mono');
      const burst = () => {
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2;
          const d = document.createElement('i');
          d.className = 'burst-dot';
          d.style.setProperty('--bx', `${Math.cos(ang) * 26}px`);
          d.style.setProperty('--by', `${Math.sin(ang) * 26}px`);
          b.append(d);
          setTimeout(() => d.remove(), 560);
        }
      };
      b.addEventListener('click', () => {
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', String(on));
        h.textContent = on ? '♥' : '♡';
        n += on ? 1 : -1;
        cnt.textContent = String(n);
        if (on) burst();
      });
      wrap.append(b);
      triggerDemo = () => {
        b.setAttribute('aria-pressed', 'true');
        h.textContent = '♥'; cnt.textContent = String(n + 1); burst();
        setTimeout(() => { b.setAttribute('aria-pressed', 'false'); h.textContent = '♡'; cnt.textContent = String(n); }, 850);
      };
      break;
    }

    case 'add-to-cart': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--outline b-cart';
      b.innerHTML = '<span class="cart-ico">🛒</span><span class="cart-txt">Add</span>';
      const txt = b.querySelector('.cart-txt');
      const run = () => {
        b.classList.add('is-added');
        txt.textContent = 'Added';
        setTimeout(() => { b.classList.remove('is-added'); txt.textContent = 'Add'; }, 1000);
      };
      b.addEventListener('click', run);
      wrap.append(b);
      triggerDemo = run;
      break;
    }

    case 'send': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-send';
      b.innerHTML = '<span class="send-txt">Send</span><span class="send-ico">➤</span>';
      const txt = b.querySelector('.send-txt');
      const run = () => {
        b.classList.add('is-sent');
        txt.textContent = 'Sent!';
        setTimeout(() => { b.classList.remove('is-sent'); txt.textContent = 'Send'; }, 900);
      };
      b.addEventListener('click', run);
      wrap.append(b);
      triggerDemo = run;
      break;
    }

    case 'delete-drop': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-del';
      const chars = 'Delete'.split('').map((c, i) => `<span style="transition-delay:${i * 38}ms">${c}</span>`).join('');
      b.innerHTML = `<span aria-hidden="true">🗑</span><span class="del-chars">${chars}</span>`;
      b.addEventListener('click', () => pulseClass(b, 'is-active', 780));
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 780);
      break;
    }

    case 'bell-ring': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-bell';
      b.innerHTML = '<span class="bell-ico">🔔</span><span>Notify</span><span class="bell-badge">3</span>';
      b.addEventListener('click', () => pulseClass(b, 'is-active', 1200));
      wrap.append(b);
      triggerDemo = () => pulseClass(b, 'is-active', 1200);
      break;
    }

    case 'confetti': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-confetti';
      b.innerHTML = '<span>Claim</span>';
      const lbl = b.querySelector('span');
      const fire = () => {
        lbl.textContent = 'Yay!';
        for (let i = 0; i < 12; i++) {
          const bit = document.createElement('i');
          bit.className = 'conf-bit';
          bit.style.background = i % 2 ? '#ef4423' : '#141414';
          const cx = (Math.random() - 0.5) * 96;
          const cy = -28 - Math.random() * 44;
          bit.style.setProperty('--cx', `${cx}px`);
          bit.style.setProperty('--cy', `${cy}px`);
          b.append(bit);
          setTimeout(() => bit.remove(), 760);
        }
        setTimeout(() => { lbl.textContent = 'Claim'; }, 850);
      };
      b.addEventListener('click', fire);
      wrap.append(b);
      triggerDemo = fire;
      break;
    }

    case 'day-night': {
      const b = document.createElement('button');
      b.type = 'button';
      b.role = 'switch';
      b.className = 'sb b-daynight';
      b.setAttribute('aria-checked', 'false');
      b.setAttribute('aria-label', 'Toggle day or night');
      b.innerHTML = '<span class="dn-knob">☀</span>';
      const k = b.querySelector('.dn-knob');
      const toggle = () => {
        const on = b.getAttribute('aria-checked') !== 'true';
        b.setAttribute('aria-checked', String(on));
        k.textContent = on ? '☾' : '☀';
      };
      b.addEventListener('click', toggle);
      wrap.append(b);
      triggerDemo = toggle;
      break;
    }

    case 'play-pause': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--outline b-play';
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="pp-ico">▶</span><span class="pp-lbl">Play</span><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
      const ico = b.querySelector('.pp-ico');
      const lbl = b.querySelector('.pp-lbl');
      const toggle = () => {
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', String(on));
        ico.textContent = on ? '⏸' : '▶';
        lbl.textContent = on ? 'Pause' : 'Play';
      };
      b.addEventListener('click', toggle);
      wrap.append(b);
      triggerDemo = () => {
        b.setAttribute('aria-pressed', 'true'); ico.textContent = '⏸'; lbl.textContent = 'Pause';
        setTimeout(() => { b.setAttribute('aria-pressed', 'false'); ico.textContent = '▶'; lbl.textContent = 'Play'; }, 1200);
      };
      break;
    }

    case 'stepper': {
      let count = 0;
      const paint = () => {
        wrap.innerHTML = '';
        if (count === 0) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'sb sb--solid';
          b.textContent = 'Add';
          b.addEventListener('click', () => { count = 1; paint(); });
          wrap.append(b);
        } else {
          const box = document.createElement('div');
          box.className = 'step-pill';
          box.innerHTML = `<button type="button" aria-label="Decrease">−</button><span class="step-val">${count}</span><button type="button" class="step-plus" aria-label="Increase">+</button>`;
          const [dec, inc] = box.querySelectorAll('button');
          dec.addEventListener('click', () => { count = Math.max(0, count - 1); paint(); });
          inc.addEventListener('click', () => { count = Math.min(9, count + 1); paint(); });
          wrap.append(box);
        }
      };
      paint();
      triggerDemo = () => { count = 1; paint(); setTimeout(() => { count = 2; paint(); setTimeout(() => { count = 0; paint(); }, 700); }, 500); };
      break;
    }

    case 'share-split': {
      let split = false;
      const paint = () => {
        wrap.innerHTML = '';
        if (!split) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'sb sb--solid';
          b.textContent = 'Share';
          b.addEventListener('click', () => { split = true; paint(); });
          wrap.append(b);
        } else {
          const row = document.createElement('div');
          row.className = 'share-wrap';
          [['🔗', 'Link'], ['✉', 'Email'], ['💬', 'Message']].forEach(([ico, lbl]) => {
            const c = document.createElement('button');
            c.type = 'button'; c.className = 'share-ico-btn'; c.setAttribute('aria-label', lbl); c.textContent = ico;
            c.addEventListener('click', () => { split = false; paint(); });
            row.append(c);
          });
          wrap.append(row);
        }
      };
      paint();
      triggerDemo = () => { split = true; paint(); setTimeout(() => { split = false; paint(); }, 1050); };
      break;
    }

    case 'search-expand': {
      const box = document.createElement('div');
      box.className = 'se-box';
      const sid = uid('se');
      box.innerHTML = `<button type="button" class="se-btn" aria-label="Expand search">🔍</button><label for="${sid}" class="sr-only">Search</label><input id="${sid}" class="se-inp" type="text" placeholder="Search…" />`;
      const btn = box.querySelector('button');
      const inp = box.querySelector('input');
      btn.addEventListener('click', () => {
        const open = box.classList.toggle('is-open');
        if (open) setTimeout(() => inp.focus(), 80);
        else inp.value = '';
      });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Escape') { box.classList.remove('is-open'); inp.value = ''; btn.focus(); } });
      wrap.append(box);
      triggerDemo = () => {
        box.classList.add('is-open');
        inp.value = 'cat';
        setTimeout(() => { box.classList.remove('is-open'); inp.value = ''; }, 1100);
      };
      break;
    }

    case 'reactions': {
      wrap.className = 'react-wrap';
      wrap.innerHTML = `<div class="react-picker" role="menu"><button type="button">♥</button><button type="button">😊</button><button type="button">★</button></div><button type="button" class="sb sb--outline">React</button>`;
      const trigger = wrap.querySelector('.sb');
      trigger.addEventListener('click', () => wrap.classList.toggle('is-open'));
      wrap.querySelectorAll('.react-picker button').forEach((rb) => {
        rb.addEventListener('click', () => {
          trigger.textContent = rb.textContent;
          wrap.classList.remove('is-open');
          setTimeout(() => { trigger.textContent = 'React'; }, 1200);
        });
      });
      triggerDemo = () => pulseClass(wrap, 'is-open', 1050);
      break;
    }

    // ── 7 UNIQUE SIGNATURE UI TRANSITIONS (@theecommguy) ───────────────────
    case 'toggle-squash': {
      const b = document.createElement('button');
      b.type = 'button'; b.role = 'switch';
      b.className = 'sb b-squash';
      b.setAttribute('aria-checked', 'false');
      b.setAttribute('aria-label', 'Toggle squash');
      b.innerHTML = '<span class="sq-knob"></span>';
      const toggle = () => {
        const on = b.getAttribute('aria-checked') !== 'true';
        b.setAttribute('aria-checked', String(on));
        b.classList.remove('is-on-anim', 'is-off-anim');
        if (!reduced()) { void b.offsetWidth; b.classList.add(on ? 'is-on-anim' : 'is-off-anim'); }
      };
      b.addEventListener('click', toggle);
      wrap.append(b);
      triggerDemo = toggle;
      break;
    }

    case 'tab-pill-glide': {
      wrap.innerHTML = '<div class="tg-track" role="tablist"><span class="tg-pill"></span><button type="button" role="tab" class="tg-tab" aria-selected="true">Day</button><button type="button" role="tab" class="tg-tab" aria-selected="false">Week</button><button type="button" role="tab" class="tg-tab" aria-selected="false">Year</button></div>';
      const track = wrap.querySelector('.tg-track');
      const pill = wrap.querySelector('.tg-pill');
      const tabs = [...wrap.querySelectorAll('.tg-tab')];
      let curL = 0, idx = 0;
      const move = (target, instant = false) => {
        if (!target.offsetWidth) return;
        const left = target.offsetLeft;
        const width = target.offsetWidth;
        const right = left >= curL;
        curL = left;
        pill.style.transition = instant || reduced() ? 'none' : right
          ? 'left 300ms 75ms cubic-bezier(0.22,1,0.36,1), width 240ms cubic-bezier(0.22,1,0.36,1)'
          : 'left 230ms cubic-bezier(0.22,1,0.36,1), width 300ms 75ms cubic-bezier(0.22,1,0.36,1)';
        pill.style.left = `${left}px`; pill.style.width = `${width}px`;
      };
      requestAnimationFrame(() => move(tabs[0], true));
      tabs.forEach((t, i) => t.addEventListener('click', () => {
        idx = i; tabs.forEach((x) => x.setAttribute('aria-selected', String(x === t))); move(t, false);
      }));
      triggerDemo = () => { idx = (idx + 1) % tabs.length; tabs.forEach((x, i) => x.setAttribute('aria-selected', String(i === idx))); move(tabs[idx], false); };
      break;
    }

    case 'skeleton-handoff': {
      const box = document.createElement('div');
      box.className = 'sk-box is-loaded';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.innerHTML = '<div class="sk-row"><span class="sk-shim"></span><span class="sk-txt"><strong>UI IMPRO</strong> · Ready</span></div><div class="sk-row" style="width:78%;"><span class="sk-shim"></span><span class="sk-txt">Click to replay shimmer</span></div>';
      const replay = () => { box.classList.remove('is-loaded'); setTimeout(() => box.classList.add('is-loaded'), 820); };
      box.addEventListener('click', replay);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(box);
      triggerDemo = replay;
      break;
    }

    case 'button-progress': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid b-prog';
      b.innerHTML = '<i class="b-prog-bar"></i><span>Upload</span>';
      const lbl = b.querySelector('span');
      let busy = false;
      const run = () => {
        if (busy) return;
        busy = true;
        let p = 0;
        const iv = setInterval(() => {
          p = Math.min(1, p + 0.16);
          b.style.setProperty('--pp', p.toFixed(2));
          lbl.textContent = p < 1 ? `Uploading ${Math.round(p * 100)}%` : 'Done ✓';
          if (p >= 1) {
            clearInterval(iv);
            setTimeout(() => { b.style.setProperty('--pp', '0'); lbl.textContent = 'Upload'; busy = false; }, 950);
          }
        }, 100);
      };
      b.addEventListener('click', run);
      wrap.append(b);
      triggerDemo = run;
      break;
    }

    case 'origin-menu': {
      wrap.className = 'om-wrap';
      wrap.innerHTML = '<button type="button" class="sb sb--outline om-btn" data-o="l">Left ▾</button><button type="button" class="sb sb--outline om-btn" data-o="r">Right ▾</button><div class="om-pop om-pop--l"><button type="button">Copy</button><button type="button">Share</button></div><div class="om-pop om-pop--r"><button type="button">Edit</button><button type="button">Archive</button></div>';
      const close = () => wrap.querySelectorAll('.om-pop').forEach((p) => p.classList.remove('is-open'));
      wrap.querySelectorAll('[data-o]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = wrap.querySelector(`.om-pop--${btn.dataset.o}`);
          const open = p.classList.contains('is-open');
          close();
          if (!open) p.classList.add('is-open');
        });
      });
      wrap.querySelectorAll('.om-pop button').forEach((mi) => mi.addEventListener('click', close));
      let side = 'l';
      triggerDemo = () => {
        close();
        const p = wrap.querySelector(`.om-pop--${side}`);
        p.classList.add('is-open');
        side = side === 'l' ? 'r' : 'l';
        setTimeout(close, 950);
      };
      break;
    }

    case 'velocity-tilt': {
      const b = document.createElement('div');
      b.className = 'vt-bubble';
      b.textContent = '⇄ Drag fast';
      let drag = false, sx = 0, lx = 0, lt = 0, ox = 0;
      b.addEventListener('pointerdown', (e) => { drag = true; sx = e.clientX - ox; lx = e.clientX; lt = performance.now(); b.setPointerCapture(e.pointerId); b.style.transition = 'none'; });
      b.addEventListener('pointermove', (e) => {
        if (!drag || reduced()) return;
        const now = performance.now(), vx = (e.clientX - lx) / Math.max(8, now - lt);
        ox = Math.max(-44, Math.min(44, e.clientX - sx));
        b.style.transform = `translateX(${ox}px) rotate(${Math.max(-12, Math.min(12, vx * 10)).toFixed(1)}deg)`;
        lx = e.clientX; lt = now;
      });
      const rel = () => { drag = false; ox = 0; b.style.transition = 'transform 320ms cubic-bezier(0.34,1.38,0.64,1)'; b.style.transform = 'translateX(0) rotate(0)'; };
      b.addEventListener('pointerup', rel); b.addEventListener('pointercancel', rel);
      wrap.append(b);
      triggerDemo = () => {
        b.style.transition = 'transform 260ms ease-out';
        b.style.transform = 'translateX(32px) rotate(11deg)';
        setTimeout(() => { b.style.transform = 'translateX(-28px) rotate(-10deg)'; setTimeout(rel, 260); }, 260);
      };
      break;
    }

    case 'liquid-heart': {
      const cid = uid('lh');
      let count = 42;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'sb sb--outline lh-btn'; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = `<svg class="lh-svg" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="${cid}"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></clipPath></defs><g clip-path="url(#${cid})"><rect class="lh-wave" x="-6" y="0" width="36" height="28" fill="#ef4423"/></g><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="none" stroke="#141414" stroke-width="1.8"/></svg><span class="mono">${count}</span>`;
      const cnt = b.querySelector('.mono');
      const flip = () => {
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', String(on));
        count += on ? 1 : -1; cnt.textContent = String(count);
      };
      b.addEventListener('click', flip);
      wrap.append(b);
      triggerDemo = () => {
        b.setAttribute('aria-pressed', 'true'); cnt.textContent = String(count + 1);
        setTimeout(() => { b.setAttribute('aria-pressed', 'false'); cnt.textContent = String(count); }, 950);
      };
      break;
    }

    // ── 15 LANDING PAGE, TRANSITION, SCROLL, TEXT & FX (landing.love) ──────
    case 'curtain-wipe': {
      const f = document.createElement('div');
      f.className = 'lp-frame';
      f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      f.innerHTML = '<div class="lp-page lp-page--a"><span class="lp-mini-lbl">Page 01</span><span>Click to wipe</span></div><div class="cw-curtain"></div>';
      const pg = f.querySelector('.lp-page');
      const lbl = f.querySelector('.lp-mini-lbl');
      let onB = false, busy = false;
      const run = () => {
        if (busy) return; busy = true;
        f.classList.add('is-wiping');
        setTimeout(() => {
          onB = !onB;
          pg.className = `lp-page ${onB ? 'lp-page--b' : 'lp-page--a'}`;
          lbl.textContent = onB ? 'Page 02' : 'Page 01';
        }, 320);
        setTimeout(() => { f.classList.remove('is-wiping'); busy = false; }, 720);
      };
      f.addEventListener('click', run);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(); } });
      wrap.append(f);
      triggerDemo = run;
      break;
    }

    case 'iris-reveal': {
      const f = document.createElement('div');
      f.className = 'lp-frame';
      f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      f.innerHTML = '<div class="lp-page lp-page--a"><span class="lp-mini-lbl">Origin</span><span>Click anywhere</span></div><div class="lp-page lp-page--b iris-top"><span class="lp-mini-lbl">Revealed</span><span>Circle iris</span></div>';
      const toggle = (x = 50, y = 50) => {
        f.style.setProperty('--ix', `${x}%`);
        f.style.setProperty('--iy', `${y}%`);
        f.classList.toggle('is-open');
      };
      f.addEventListener('click', (e) => {
        const r = f.getBoundingClientRect();
        toggle(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
      });
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      wrap.append(f);
      triggerDemo = () => { toggle(28, 35); setTimeout(() => toggle(72, 68), 900); };
      break;
    }

    case 'panel-slide-up': {
      const f = document.createElement('div');
      f.className = 'lp-frame';
      f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      f.innerHTML = '<div class="lp-page lp-page--a ps-a"><span class="lp-mini-lbl">Home</span><span>Click to open</span></div><div class="lp-page ps-b"><span class="lp-mini-lbl">Case 02</span><span>Click to close</span></div>';
      f.addEventListener('click', () => f.classList.toggle('is-open'));
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('is-open'); } });
      wrap.append(f);
      triggerDemo = () => { f.classList.add('is-open'); setTimeout(() => f.classList.remove('is-open'), 950); };
      break;
    }

    case 'split-text-reveal': {
      const box = document.createElement('div');
      box.className = 'st-box';
      box.setAttribute('role', 'button'); box.setAttribute('tabindex', '0');
      box.innerHTML = `
        <span class="st-mask"><span class="st-line" style="transition-delay:0ms">Ship</span></span>
        <span class="st-mask"><span class="st-line accent" style="transition-delay:70ms">sharper</span></span>
        <span class="st-mask"><span class="st-line" style="transition-delay:140ms">pages.</span></span>`;
      const replay = () => {
        box.classList.add('is-hidden');
        setTimeout(() => box.classList.remove('is-hidden'), 240);
      };
      box.addEventListener('click', replay);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(box);
      triggerDemo = replay;
      break;
    }

    case 'letter-scramble': {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb sb--solid scr-btn';
      const FINAL = 'CRAFTED';
      const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      b.textContent = FINAL;
      b.setAttribute('aria-label', FINAL);
      let iv = null;
      const run = () => {
        if (reduced()) return;
        clearInterval(iv);
        let iter = 0;
        iv = setInterval(() => {
          b.textContent = FINAL.split('').map((ch, i) => (i < iter ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join('');
          iter += 0.45;
          if (iter >= FINAL.length + 1) { clearInterval(iv); b.textContent = FINAL; }
        }, 34);
      };
      b.addEventListener('click', run);
      b.addEventListener('pointerenter', run);
      wrap.append(b);
      triggerDemo = run;
      break;
    }

    case 'statement-scrub': {
      const box = document.createElement('div');
      box.className = 'sc-wrap';
      const words = ['Scroll', 'lights', 'every', 'word', 'cleanly.'];
      const sid = uid('sc');
      box.innerHTML = `<div class="sc-text">${words.map((w, i) => `<span class="${i === 3 ? 'is-coral' : ''}">${w}</span>`).join(' ')}</div><label for="${sid}" class="sr-only">Scrub highlight</label><input id="${sid}" class="sc-range" type="range" min="0" max="5" value="3">`;
      const spans = [...box.querySelectorAll('.sc-text span')];
      const inp = box.querySelector('input');
      const paint = (v) => spans.forEach((s, i) => s.classList.toggle('is-lit', i < v));
      paint(3);
      inp.addEventListener('input', () => paint(Number(inp.value)));
      wrap.append(box);
      triggerDemo = () => {
        let v = 0;
        const iv = setInterval(() => { v++; inp.value = String(v); paint(v); if (v >= 5) clearInterval(iv); }, 130);
      };
      break;
    }

    case 'preloader-counter': {
      const f = document.createElement('div');
      f.className = 'lp-frame is-loaded';
      f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      f.innerHTML = '<div class="lp-page lp-page--a"><span class="lp-mini-lbl">Loaded ✓</span><span>Click to replay</span></div><div class="pl-over"><span class="pl-num">0%</span><div class="pl-bar-track"><div class="pl-bar-fill"></div></div></div>';
      const num = f.querySelector('.pl-num');
      let busy = false;
      const run = () => {
        if (busy) return; busy = true;
        f.classList.remove('is-loaded');
        let p = 0;
        const iv = setInterval(() => {
          p = Math.min(100, p + 10);
          num.textContent = `${p}%`;
          f.style.setProperty('--lp', (p / 100).toFixed(2));
          if (p >= 100) {
            clearInterval(iv);
            setTimeout(() => { f.classList.add('is-loaded'); busy = false; }, 160);
          }
        }, 55);
      };
      f.addEventListener('click', run);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(); } });
      wrap.append(f);
      triggerDemo = run;
      break;
    }

    case 'marquee-ticker': {
      wrap.innerHTML = '<div class="mq-frame"><div class="mq-track"><span>Motion</span><i>•</i><span>Craft</span><i>•</i><span>Simple</span><i>•</i><span>Motion</span><i>•</i><span>Craft</span><i>•</i><span>Simple</span><i>•</i></div></div>';
      break;
    }

    case 'scroll-progress': {
      const f = document.createElement('div');
      f.className = 'lp-frame';
      f.innerHTML = '<div class="sp-bar"></div><div class="sp-scroll"><div class="sp-block"></div><div class="sp-block"></div><div class="sp-block"></div><div class="sp-block"></div><div class="sp-block"></div><div class="sp-block"></div></div>';
      const sc = f.querySelector('.sp-scroll');
      const sync = () => {
        const max = Math.max(1, sc.scrollHeight - sc.clientHeight);
        f.style.setProperty('--sp', Math.max(0.08, sc.scrollTop / max).toFixed(2));
      };
      sc.addEventListener('scroll', sync, { passive: true });
      wrap.append(f);
      triggerDemo = () => {
        sc.scrollTo({ top: sc.scrollTop > 40 ? 0 : sc.scrollHeight, behavior: 'smooth' });
      };
      break;
    }

    case 'parallax-depth': {
      const f = document.createElement('div');
      f.className = 'lp-frame px-stage';
      f.innerHTML = '<i class="px-layer px-l1"></i><i class="px-layer px-l2"></i><span class="px-l3">Depth</span>';
      const l1 = f.querySelector('.px-l1'), l2 = f.querySelector('.px-l2'), l3 = f.querySelector('.px-l3');
      const shift = (nx, ny) => {
        l1.style.transform = `translate3d(${nx * 8}px, ${ny * 6}px, 0)`;
        l2.style.transform = `translate3d(${nx * 18}px, ${ny * 12}px, 0)`;
        l3.style.transform = `translate3d(${nx * 26}px, ${ny * 16}px, 0)`;
      };
      f.addEventListener('pointermove', (e) => {
        if (!finePtr() || reduced()) return;
        const r = f.getBoundingClientRect();
        shift((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
      });
      f.addEventListener('pointerleave', () => shift(0, 0));
      wrap.append(f);
      triggerDemo = () => { shift(0.35, -0.3); setTimeout(() => shift(-0.35, 0.25), 350); setTimeout(() => shift(0, 0), 700); };
      break;
    }

    case 'card-expand': {
      const f = document.createElement('div');
      f.className = 'lp-frame ce-frame';
      f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      f.innerHTML = '<div class="ce-card"><span>Case 01</span><small>Click to collapse</small></div>';
      f.addEventListener('click', () => f.classList.toggle('is-exp'));
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('is-exp'); } });
      wrap.append(f);
      triggerDemo = () => { f.classList.add('is-exp'); setTimeout(() => f.classList.remove('is-exp'), 950); };
      break;
    }

    case 'hover-image-peek': {
      const box = document.createElement('div');
      box.className = 'hp-wrap';
      const rows = [['01 Studio', '#ef4423'], ['02 Shop', '#2a67ee'], ['03 Film', '#141414']];
      box.innerHTML = rows.map(([lbl, col], i) => `<button type="button" class="hp-row" data-col="${col}" data-lbl="${lbl.slice(3)}"><span>${lbl}</span><span>↗</span></button>`).join('') + '<div class="hp-peek">Studio</div>';
      const peek = box.querySelector('.hp-peek');
      const btns = [...box.querySelectorAll('.hp-row')];
      const show = (b) => {
        btns.forEach((x) => x.classList.toggle('is-active', x === b));
        peek.style.background = b.dataset.col;
        peek.textContent = b.dataset.lbl;
        box.classList.add('is-peek');
      };
      btns.forEach((b) => {
        b.addEventListener('pointerenter', () => show(b));
        b.addEventListener('focus', () => show(b));
      });
      box.addEventListener('pointerleave', () => { box.classList.remove('is-peek'); btns.forEach((x) => x.classList.remove('is-active')); });
      wrap.append(box);
      let hi = 0;
      triggerDemo = () => {
        show(btns[hi]); hi = (hi + 1) % btns.length;
        setTimeout(() => { box.classList.remove('is-peek'); btns.forEach((x) => x.classList.remove('is-active')); }, 900);
      };
      break;
    }

    case 'cursor-trail': {
      const f = document.createElement('div');
      f.className = 'lp-frame';
      const dots = Array.from({ length: 5 }, (_, i) => {
        const d = document.createElement('i');
        d.className = 'ct-dot';
        const s = 1 - i * 0.16;
        d.style.opacity = String(1 - i * 0.18);
        d.style.width = d.style.height = `${11 * s}px`;
        d.style.left = '98px'; d.style.top = '56px';
        f.append(d);
        return { el: d, x: 98, y: 56 };
      });
      const hint = document.createElement('span');
      hint.style.cssText = 'font-family:var(--font-mono);font-size:10px;color:var(--ink-muted);';
      hint.textContent = 'Move cursor here';
      f.append(hint);
      let tx = 98, ty = 56, raf = null;
      const step = () => {
        let px = tx, py = ty;
        dots.forEach((d) => {
          d.x += (px - d.x) * 0.34;
          d.y += (py - d.y) * 0.34;
          d.el.style.left = `${d.x}px`;
          d.el.style.top = `${d.y}px`;
          px = d.x; py = d.y;
        });
        if (f.isConnected) raf = requestAnimationFrame(step);
      };
      f.addEventListener('pointermove', (e) => {
        const r = f.getBoundingClientRect();
        tx = e.clientX - r.left; ty = e.clientY - r.top;
      });
      requestAnimationFrame(step);
      wrap.append(f);
      triggerDemo = () => {
        tx = 42; ty = 32;
        setTimeout(() => { tx = 152; ty = 78; }, 320);
        setTimeout(() => { tx = 98; ty = 56; }, 640);
      };
      break;
    }

    case 'blur-to-sharp': {
      const f = document.createElement('div');
      f.className = 'lp-frame';
      f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      f.innerHTML = '<div class="bs-tile"><span>Focus</span></div>';
      const replay = () => { f.classList.add('is-blur'); setTimeout(() => f.classList.remove('is-blur'), 420); };
      f.addEventListener('click', replay);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(f);
      triggerDemo = replay;
      break;
    }

    case 'stacked-deck': {
      const dk = document.createElement('div');
      dk.className = 'dk-wrap';
      dk.setAttribute('role', 'button'); dk.setAttribute('tabindex', '0');
      const data = [
        ['01 Hero', '#fff', '#141414'],
        ['02 Work', '#ef4423', '#fff'],
        ['03 About', '#141414', '#fff'],
      ];
      const cards = data.map(([txt, bg, fg], i) => {
        const c = document.createElement('div');
        c.className = 'dk-card';
        c.style.background = bg; c.style.color = fg;
        c.dataset.pos = String(i);
        c.textContent = txt;
        dk.append(c);
        return c;
      });
      const cycle = () => {
        cards.forEach((c) => {
          const p = (Number(c.dataset.pos) + 2) % 3;
          c.dataset.pos = String(p);
        });
      };
      dk.addEventListener('click', cycle);
      dk.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cycle(); } });
      wrap.append(dk);
      triggerDemo = cycle;
      break;
    }

    // ── 59–74: LOCAL PROJECT PATTERNS ──────────────────────────────────────
    case 'counter-rolls': {
      const box = document.createElement('button');
      box.type = 'button'; box.className = 'cr-box';
      box.innerHTML = '<span class="cr-num">248</span><span class="cr-lbl">users</span>';
      const num = box.querySelector('.cr-num');
      let busy = false;
      const run = () => {
        if (busy || reduced()) return; busy = true;
        let cur = 0; const target = 248;
        const iv = setInterval(() => {
          cur = Math.min(target, cur + 19);
          num.textContent = String(cur);
          if (cur >= target) { clearInterval(iv); busy = false; }
        }, 32);
      };
      box.addEventListener('click', run);
      wrap.append(box);
      triggerDemo = run;
      break;
    }

    case 'word-rotate': {
      const words = ['faster', 'cleaner', 'bolder'];
      let i = 0;
      const line = document.createElement('div');
      line.className = 'wr-line';
      line.setAttribute('role', 'button'); line.setAttribute('tabindex', '0');
      line.innerHTML = `<span>Build</span><span class="wr-slot"><span class="wr-track">${words.map((w) => `<span>${w}</span>`).join('')}</span></span>`;
      const track = line.querySelector('.wr-track');
      const step = () => { i = (i + 1) % words.length; track.style.transform = `translateY(-${i * 26}px)`; };
      line.addEventListener('click', step);
      line.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); step(); } });
      wrap.append(line);
      triggerDemo = step;
      break;
    }

    case 'scribble-draw': {
      const el = document.createElement('div');
      el.className = 'sd-word';
      el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0');
      el.innerHTML = '<span>Crafted</span><svg class="sd-svg" viewBox="0 0 120 12" preserveAspectRatio="none"><path class="sd-path" d="M2 8 Q32 2 62 7 T118 5"/></svg>';
      const replay = () => { el.classList.add('is-reset'); void el.offsetWidth; setTimeout(() => el.classList.remove('is-reset'), 40); };
      el.addEventListener('click', replay);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(el);
      triggerDemo = replay;
      break;
    }

    case 'check-stroke': {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ck-btn'; b.setAttribute('aria-label', 'Replay checkmark draw');
      b.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><path class="ck-path" d="M5 13l4 4L19 7"/></svg>';
      const replay = () => {
        b.classList.add('is-reset'); b.classList.remove('is-pop');
        void b.offsetWidth;
        b.classList.remove('is-reset'); b.classList.add('is-pop');
      };
      b.addEventListener('click', replay);
      wrap.append(b);
      triggerDemo = replay;
      break;
    }

    case 'dashed-path-flow': {
      wrap.innerHTML = '<div class="df-wrap"><span class="df-node">Input</span><svg width="64" height="8" viewBox="0 0 64 8"><line class="df-line" x1="0" y1="4" x2="64" y2="4"/></svg><span class="df-node df-node--end">Ship</span></div>';
      break;
    }

    case 'icon-crossfade-blur': {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'sb sb--outline ib-btn';
      b.setAttribute('aria-label', 'Toggle icon crossfade');
      b.innerHTML = '<span class="ib-ico ib-ico--a">⧉</span><span class="ib-ico ib-ico--b">✓</span>';
      const flip = () => b.classList.toggle('is-b');
      b.addEventListener('click', flip);
      wrap.append(b);
      triggerDemo = flip;
      break;
    }

    case 'typing-dots': {
      wrap.innerHTML = '<div class="td-bubble" aria-label="Typing indicator"><i></i><i></i><i></i></div>';
      break;
    }

    case 'live-pulse': {
      wrap.innerHTML = '<div class="lp-beacon"><span class="beacon-dot"></span><span>Live now</span></div>';
      break;
    }

    case 'picture-develops': {
      const f = document.createElement('div');
      f.className = 'lp-frame'; f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      f.innerHTML = '<div class="pd-art">Develop</div>';
      const replay = () => { f.classList.add('is-raw'); setTimeout(() => f.classList.remove('is-raw'), 460); };
      f.addEventListener('click', replay);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(f);
      triggerDemo = replay;
      break;
    }

    case 'mask-reveal-x': {
      const f = document.createElement('div');
      f.className = 'lp-frame'; f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      f.innerHTML = '<div class="mr-bar">Unveiled →</div>';
      const replay = () => { f.classList.add('is-masked'); void f.offsetWidth; setTimeout(() => f.classList.remove('is-masked'), 60); };
      f.addEventListener('click', replay);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(f);
      triggerDemo = replay;
      break;
    }

    case 'letters-assemble': {
      const el = document.createElement('div');
      el.className = 'la-word'; el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0');
      el.innerHTML = 'MOTION'.split('').map((c, i) => `<span style="transition-delay:${i * 35}ms">${c}</span>`).join('');
      const replay = () => { el.classList.add('is-scat'); setTimeout(() => el.classList.remove('is-scat'), 460); };
      el.addEventListener('click', replay);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(el);
      triggerDemo = replay;
      break;
    }

    case 'giant-type-pass': {
      wrap.innerHTML = '<div class="lp-frame gt-frame"><span class="gt-bg" aria-hidden="true">DESIGN MOTION</span><span class="gt-fg">Featured</span></div>';
      break;
    }

    case 'cursor-spotlight-card': {
      const c = document.createElement('div');
      c.className = 'cs-card';
      c.innerHTML = '<span>Move cursor</span>';
      c.addEventListener('pointermove', (e) => {
        if (!finePtr()) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty('--sx', `${e.clientX - r.left}px`);
        c.style.setProperty('--sy', `${e.clientY - r.top}px`);
      });
      wrap.append(c);
      triggerDemo = () => {
        c.style.setProperty('--sx', '22%'); c.style.setProperty('--sy', '32%');
        setTimeout(() => { c.style.setProperty('--sx', '78%'); c.style.setProperty('--sy', '70%'); }, 350);
        setTimeout(() => { c.style.setProperty('--sx', '50%'); c.style.setProperty('--sy', '50%'); }, 700);
      };
      break;
    }

    case 'scroll-cue-bounce': {
      wrap.innerHTML = '<div class="scb-btn" aria-label="Scroll down"><span class="scb-arr">↓</span></div>';
      break;
    }

    case 'floating-drift': {
      wrap.innerHTML = '<div class="fd-wrap"><span class="fd-chip fd-a">Card A</span><span class="fd-chip fd-b">Card B</span></div>';
      break;
    }

    case 'modal-scale-reveal': {
      const f = document.createElement('div');
      f.className = 'lp-frame'; f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      f.innerHTML = '<span class="lp-mini-lbl" style="font-size:13px;">Click to open</span><div class="ms-backdrop"><div class="ms-panel">Dialog ✓</div></div>';
      f.addEventListener('click', () => f.classList.toggle('is-modal'));
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('is-modal'); } });
      wrap.append(f);
      triggerDemo = () => { f.classList.add('is-modal'); setTimeout(() => f.classList.remove('is-modal'), 950); };
      break;
    }

    // ── 75–90: SUPERDESIGN.DEV PATTERNS ────────────────────────────────────
    case 'typing-prompt': {
      const phrases = ['Design a landing page…', 'Build a calm dashboard…', 'Create a pricing card…'];
      const box = document.createElement('div');
      box.className = 'tp-box';
      box.setAttribute('role', 'button'); box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', 'Replay typing prompt');
      box.innerHTML = '<span class="tp-txt"></span><span class="tp-caret" aria-hidden="true"></span>';
      const txt = box.querySelector('.tp-txt');
      let pIdx = 0, cIdx = 0, erasing = false, timer = null;
      const tick = () => {
        if (!box.isConnected) return;
        const word = phrases[pIdx];
        if (reduced()) { txt.textContent = word; return; }
        if (!erasing) {
          cIdx += 1;
          txt.textContent = word.slice(0, cIdx);
          if (cIdx >= word.length) { erasing = true; timer = setTimeout(tick, 1050); return; }
          timer = setTimeout(tick, 52);
        } else {
          cIdx -= 1;
          txt.textContent = word.slice(0, cIdx);
          if (cIdx <= 0) { erasing = false; pIdx = (pIdx + 1) % phrases.length; timer = setTimeout(tick, 220); return; }
          timer = setTimeout(tick, 26);
        }
      };
      const restart = () => { clearTimeout(timer); erasing = false; cIdx = 0; pIdx = (pIdx + 1) % phrases.length; tick(); };
      box.addEventListener('click', restart);
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); restart(); } });
      wrap.append(box);
      if (reduced()) txt.textContent = phrases[0]; else timer = setTimeout(tick, 320);
      triggerDemo = () => { if (!reduced()) restart(); };
      break;
    }

    case 'blur-verb-swap': {
      const pairs = [['Vibe', 'Design'], ['Think', 'Explore'], ['Imagine', 'Iterate']];
      let pi = 0;
      const el = document.createElement('div');
      el.className = 'bv-line';
      el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0');
      el.innerHTML = '<span class="bv-v">Vibe</span> it. <span class="bv-v bv-accent">Design</span> it.';
      const vs = [...el.querySelectorAll('.bv-v')];
      const swap = () => {
        pi = (pi + 1) % pairs.length;
        if (reduced()) { vs[0].textContent = pairs[pi][0]; vs[1].textContent = pairs[pi][1]; return; }
        vs.forEach((v) => v.classList.add('is-out'));
        setTimeout(() => {
          vs[0].textContent = pairs[pi][0];
          vs[1].textContent = pairs[pi][1];
          vs.forEach((v) => v.classList.remove('is-out'));
        }, 210);
      };
      el.addEventListener('click', swap);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); swap(); } });
      wrap.append(el);
      triggerDemo = swap;
      break;
    }

    case 'text-blur-reveal': {
      const el = document.createElement('div');
      el.className = 'tbr-line';
      el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0');
      el.innerHTML = ['Soft', 'words,', 'sharp', 'focus.'].map((w, i) => `<span style="transition-delay:${i * 75}ms">${w}</span>`).join(' ');
      const replay = () => {
        el.classList.add('is-haze');
        void el.offsetWidth;
        setTimeout(() => el.classList.remove('is-haze'), 180);
      };
      el.addEventListener('click', replay);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });
      wrap.append(el);
      triggerDemo = replay;
      break;
    }

    case 'aurora-mesh-glow': {
      wrap.innerHTML = '<div class="lp-frame au-frame"><span class="au-orb au-a" aria-hidden="true"></span><span class="au-orb au-b" aria-hidden="true"></span><span class="au-orb au-c" aria-hidden="true"></span><span class="au-lbl">Aurora</span></div>';
      break;
    }

    case 'tubes-cursor': {
      const f = document.createElement('div');
      f.className = 'lp-frame tc-frame';
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 196 112');
      svg.setAttribute('class', 'tc-svg');
      svg.setAttribute('aria-hidden', 'true');
      const colors = ['#ef4423', '#ff9e44', '#63d2ff', '#c9b8ff'];
      const pts = Array.from({ length: 12 }, () => ({ x: 98, y: 56 }));
      const paths = colors.map((col, idx) => {
        const p = document.createElementNS(svgNS, 'path');
        p.setAttribute('stroke', col);
        p.setAttribute('stroke-width', String(8 - idx * 1.4));
        p.setAttribute('fill', 'none');
        p.setAttribute('stroke-linecap', 'round');
        p.setAttribute('stroke-linejoin', 'round');
        p.setAttribute('opacity', String(0.85 - idx * 0.14));
        svg.append(p);
        return p;
      });
      const lbl = document.createElement('span');
      lbl.className = 'tc-lbl';
      lbl.textContent = 'Move cursor';
      f.append(svg, lbl);
      let tx = 98, ty = 56, angle = 0, hovering = false;
      const tick = () => {
        if (!f.isConnected) return;
        if (!hovering && !reduced()) {
          angle += 0.055;
          tx = 98 + Math.cos(angle) * 58;
          ty = 56 + Math.sin(angle * 2) * 26;
        }
        pts[0].x += (tx - pts[0].x) * 0.28;
        pts[0].y += (ty - pts[0].y) * 0.28;
        for (let i = 1; i < pts.length; i++) {
          pts[i].x += (pts[i - 1].x - pts[i].x) * 0.34;
          pts[i].y += (pts[i - 1].y - pts[i].y) * 0.34;
        }
        paths.forEach((p, idx) => {
          const off = (idx - 1.5) * 2.5;
          const d = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${(pt.x + off).toFixed(1)},${(pt.y - off * 0.6).toFixed(1)}`).join(' ');
          p.setAttribute('d', d);
        });
        if (!reduced()) requestAnimationFrame(tick);
      };
      f.addEventListener('pointermove', (e) => {
        if (!finePtr()) return;
        hovering = true;
        const r = f.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width) * 196;
        ty = ((e.clientY - r.top) / r.height) * 112;
      });
      f.addEventListener('pointerleave', () => { hovering = false; });
      if (reduced()) {
        paths.forEach((p, idx) => p.setAttribute('d', `M36,${66 - idx * 4} Q98,${24 + idx * 6} 160,${58 - idx * 3}`));
      } else {
        requestAnimationFrame(tick);
      }
      wrap.append(f);
      triggerDemo = () => { hovering = false; angle += 1.4; };
      break;
    }

    case 'liquid-ether': {
      wrap.innerHTML = '<div class="lp-frame le-frame"><span class="le-blob le-a" aria-hidden="true"></span><span class="le-blob le-b" aria-hidden="true"></span><span class="le-lbl">Ether</span></div>';
      break;
    }

    case 'force-field-grid': {
      const f = document.createElement('div');
      f.className = 'lp-frame ff-frame';
      const cols = 7, rows = 4;
      const dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const d = document.createElement('i');
          d.className = 'ff-dot';
          const bx = 26 + c * 24;
          const by = 22 + r * 22;
          d.style.left = `${bx}px`; d.style.top = `${by}px`;
          f.append(d);
          dots.push({ el: d, bx, by });
        }
      }
      const apply = (mx, my) => {
        dots.forEach(({ el, bx, by }) => {
          const dx = bx - mx, dy = by - my;
          const dist = Math.hypot(dx, dy);
          if (dist < 56 && dist > 0.1) {
            const push = (1 - dist / 56) * 12;
            el.style.transform = `translate(${(dx / dist) * push}px, ${(dy / dist) * push}px)`;
            el.classList.add('is-lit');
          } else {
            el.style.transform = 'translate(0, 0)';
            el.classList.remove('is-lit');
          }
        });
      };
      const reset = () => dots.forEach(({ el }) => { el.style.transform = 'translate(0, 0)'; el.classList.remove('is-lit'); });
      f.addEventListener('pointermove', (e) => {
        if (!finePtr()) return;
        const r = f.getBoundingClientRect();
        apply(((e.clientX - r.left) / r.width) * 196, ((e.clientY - r.top) / r.height) * 112);
      });
      f.addEventListener('pointerleave', reset);
      wrap.append(f);
      triggerDemo = () => {
        apply(64, 44);
        setTimeout(() => apply(132, 68), 320);
        setTimeout(reset, 760);
      };
      break;
    }

    case 'scroll-journey-line': {
      const box = document.createElement('div');
      box.className = 'lp-frame sj-frame';
      box.innerHTML = `
        <svg class="sj-svg" viewBox="0 0 180 76" aria-hidden="true">
          <path class="sj-track" d="M18 38 C52 10, 74 66, 108 38 S148 16, 162 38"/>
          <path class="sj-prog" d="M18 38 C52 10, 74 66, 108 38 S148 16, 162 38"/>
          <circle class="sj-node" cx="18" cy="38" r="5" data-at="0"/>
          <circle class="sj-node" cx="90" cy="40" r="5" data-at="0.5"/>
          <circle class="sj-node" cx="162" cy="38" r="5" data-at="0.92"/>
        </svg>
        <input class="lp-slider sj-slider" type="range" min="0" max="100" value="60" aria-label="Journey scroll progress">`;
      const path = box.querySelector('.sj-prog');
      const len = 185;
      path.style.strokeDasharray = String(len);
      const nodes = [...box.querySelectorAll('.sj-node')];
      const rng = box.querySelector('.sj-slider');
      const setP = (v) => {
        const p = v / 100;
        path.style.strokeDashoffset = String(len * (1 - p));
        nodes.forEach((n) => n.classList.toggle('is-on', p >= Number(n.dataset.at)));
      };
      setP(60);
      rng.addEventListener('input', () => setP(Number(rng.value)));
      wrap.append(box);
      triggerDemo = () => {
        setP(8);
        setTimeout(() => { rng.value = '100'; setP(100); }, 220);
        setTimeout(() => { rng.value = '60'; setP(60); }, 980);
      };
      break;
    }

    case 'stacking-cards': {
      const f = document.createElement('div');
      f.className = 'lp-frame stc-frame';
      f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      const items = [['Step 01', '#fffdf6', '#141414'], ['Step 02', '#edde91', '#141414'], ['Step 03', '#ef4423', '#fff']];
      let step = 0;
      const els = items.map(([txt, bg, fg]) => {
        const c = document.createElement('div');
        c.className = 'stc-card';
        c.style.background = bg; c.style.color = fg;
        c.textContent = txt;
        f.append(c);
        return c;
      });
      const render = () => {
        els.forEach((c, idx) => {
          const d = (idx - step + 3) % 3; // 0 = front active, 1 = stacked up next, 2 = deep behind
          if (d === 0) { c.style.transform = 'translateY(8px) scale(1)'; c.style.opacity = '1'; c.style.zIndex = '3'; }
          else if (d === 1) { c.style.transform = 'translateY(-6px) scale(0.92)'; c.style.opacity = '0.9'; c.style.zIndex = '2'; }
          else { c.style.transform = 'translateY(-18px) scale(0.84)'; c.style.opacity = '0.72'; c.style.zIndex = '1'; }
        });
      };
      const next = () => { step = (step + 1) % 3; render(); };
      render();
      f.addEventListener('click', next);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } });
      wrap.append(f);
      triggerDemo = next;
      break;
    }

    case 'bottom-fade-scrim': {
      const f = document.createElement('div');
      f.className = 'lp-frame bfs-frame';
      f.innerHTML = '<div class="bfs-grid"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="bfs-scrim"></div><button type="button" class="bfs-btn">Browse all →</button>';
      const btn = f.querySelector('.bfs-btn');
      const pulse = () => { f.classList.add('is-lift'); setTimeout(() => f.classList.remove('is-lift'), 650); };
      btn.addEventListener('click', pulse);
      wrap.append(f);
      triggerDemo = pulse;
      break;
    }

    case 'underline-tab-slide': {
      const labels = ['New', 'Style', 'Motion'];
      const bar = document.createElement('div');
      bar.className = 'ut-bar';
      bar.innerHTML = labels.map((l, i) => `<button type="button" class="ut-tab${i === 0 ? ' is-on' : ''}">${l}</button>`).join('') + '<span class="ut-line" aria-hidden="true"></span>';
      const tabs = [...bar.querySelectorAll('.ut-tab')];
      const line = bar.querySelector('.ut-line');
      let cur = 0;
      const move = (idx) => {
        cur = idx;
        tabs.forEach((t, i) => t.classList.toggle('is-on', i === idx));
        const t = tabs[idx];
        line.style.width = `${t.offsetWidth}px`;
        line.style.transform = `translateX(${t.offsetLeft}px)`;
      };
      tabs.forEach((t, i) => t.addEventListener('click', () => move(i)));
      requestAnimationFrame(() => move(0));
      wrap.append(bar);
      triggerDemo = () => move((cur + 1) % tabs.length);
      break;
    }

    case 'chevron-mega-menu': {
      const box = document.createElement('div');
      box.className = 'cm-wrap';
      box.innerHTML = '<button type="button" class="cm-btn" aria-expanded="false"><span>Library</span><span class="cm-chev" aria-hidden="true">⌄</span></button><div class="cm-menu"><span>Prompts</span><span>Motion</span></div>';
      const btn = box.querySelector('.cm-btn');
      const toggle = (force) => {
        const open = typeof force === 'boolean' ? force : !box.classList.contains('is-open');
        box.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
      };
      btn.addEventListener('click', () => toggle());
      wrap.append(box);
      triggerDemo = () => { toggle(true); setTimeout(() => toggle(false), 950); };
      break;
    }

    case 'device-frame-morph': {
      const box = document.createElement('div');
      box.className = 'dfm-wrap';
      box.innerHTML = `
        <div class="dfm-screen is-desktop"><span class="dfm-dot"></span><span class="dfm-body">UI</span></div>
        <div class="dfm-tabs">
          <button type="button" data-m="desktop" class="is-on">Desk</button>
          <button type="button" data-m="tablet">Tab</button>
          <button type="button" data-m="mobile">Mob</button>
        </div>`;
      const scr = box.querySelector('.dfm-screen');
      const btns = [...box.querySelectorAll('.dfm-tabs button')];
      let mi = 0;
      const setMode = (i) => {
        mi = i;
        const m = btns[i].dataset.m;
        scr.className = `dfm-screen is-${m}`;
        btns.forEach((b, k) => b.classList.toggle('is-on', k === i));
      };
      btns.forEach((b, i) => b.addEventListener('click', () => setMode(i)));
      wrap.append(box);
      triggerDemo = () => setMode((mi + 1) % 3);
      break;
    }

    case 'card-hover-action': {
      const card = document.createElement('div');
      card.className = 'cha-card';
      card.setAttribute('tabindex', '0');
      card.innerHTML = '<div class="cha-art"></div><button type="button" class="cha-pill">+ Use prompt</button>';
      wrap.append(card);
      triggerDemo = () => { card.classList.add('is-on'); setTimeout(() => card.classList.remove('is-on'), 900); };
      break;
    }

    case 'row-info-peek': {
      const box = document.createElement('div');
      box.className = 'rip-wrap';
      const items = [['Fast', 'Quick drafts'], ['Pro', 'Fine detail']];
      box.innerHTML = `<div class="rip-menu">${items.map(([n, d], i) => `<button type="button" class="rip-row" data-d="${d}">${n}</button>`).join('')}</div><div class="rip-note">Quick drafts</div>`;
      const note = box.querySelector('.rip-note');
      const rows = [...box.querySelectorAll('.rip-row')];
      let ri = 0;
      const show = (i) => {
        ri = i;
        rows.forEach((r, k) => r.classList.toggle('is-on', k === i));
        note.textContent = rows[i].dataset.d;
        box.classList.add('is-peek');
      };
      rows.forEach((r, i) => {
        r.addEventListener('pointerenter', () => show(i));
        r.addEventListener('focus', () => show(i));
      });
      box.addEventListener('pointerleave', () => { box.classList.remove('is-peek'); rows.forEach((r) => r.classList.remove('is-on')); });
      wrap.append(box);
      triggerDemo = () => { show((ri + 1) % rows.length); setTimeout(() => { box.classList.remove('is-peek'); rows.forEach((r) => r.classList.remove('is-on')); }, 900); };
      break;
    }

    case 'frosted-glass-focus': {
      const f = document.createElement('div');
      f.className = 'lp-frame fgf-frame';
      f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0');
      f.innerHTML = '<div class="fgf-bg" aria-hidden="true"><span></span><span></span><span></span></div><div class="fgf-scrim"><div class="fgf-card">Import site</div></div>';
      f.addEventListener('click', () => f.classList.toggle('is-on'));
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('is-on'); } });
      wrap.append(f);
      triggerDemo = () => { f.classList.add('is-on'); setTimeout(() => f.classList.remove('is-on'), 980); };
      break;
    }

    default: {
      triggerDemo = buildExtraSpecimenControl(anim, wrap, { uid, reduced, finePtr, pulseClass });
      break;
    }
  }

  return { element: wrap, triggerDemo };
}