// Live Interactive UI Demos for all 50 rules (R1.01–R4.10)
// Rendered in both Marketplace cards and magnified Rule Detail playgrounds.

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const uid = (prefix, ctx) => `${prefix}-${ctx}-${Math.random().toString(36).slice(2, 7)}`;

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function renderRuleDemo(rule, context = 'card') {
  const id = rule.id;
  const wrap = document.createElement('div');
  wrap.className = 'demo-ui';
  wrap.dataset.demoId = id;
  wrap.dataset.demoCtx = context;

  // Prevent clicking inside interactive card demo from triggering parent card links unexpectedly
  const k = (name) => uid(`${id}-${name}`, context);

  switch (id) {
    // ── PART 1: LAYOUT, FORMS & FLOW ──────────────────────────────────────
    case 'R1.01': {
      let step = 0;
      const steps = [
        { title: 'Cart', note: '2 items · Subtotal $84', cta: 'Continue to delivery' },
        { title: 'Delivery', note: 'Standard shipping · Free', cta: 'Continue to payment' },
        { title: 'Review', note: 'Ready to submit · $84 total', cta: 'Place order' },
      ];
      wrap.innerHTML = `
        <div class="demo-sticky-shell">
          <div class="demo-sticky-scroll">
            <div class="demo-row"><strong data-s-title></strong><span class="demo-mono demo-muted" data-s-idx></span></div>
            <div class="demo-muted" data-s-note></div>
            <div class="demo-muted">Scrollable step content stays clear of the pinned footer CTA bar.</div>
            <div class="demo-muted">Bottom padding prevents covered fields or legal text.</div>
          </div>
          <div class="demo-sticky-bar">
            <button type="button" class="demo-pill-btn" data-back>Back</button>
            <button type="button" class="demo-pill-btn demo-pill-btn--solid" data-next></button>
          </div>
        </div>`;
      const paint = () => {
        const cur = steps[step];
        wrap.querySelector('[data-s-title]').textContent = cur.title;
        wrap.querySelector('[data-s-idx]').textContent = `Step ${step + 1}/3`;
        wrap.querySelector('[data-s-note]').textContent = cur.note;
        wrap.querySelector('[data-next]').textContent = cur.cta;
        wrap.querySelector('[data-back]').disabled = step === 0;
      };
      wrap.querySelector('[data-next]').addEventListener('click', () => { step = (step + 1) % 3; paint(); });
      wrap.querySelector('[data-back]').addEventListener('click', () => { step = Math.max(0, step - 1); paint(); });
      paint();
      break;
    }

    case 'R1.02': {
      const fid = k('email');
      const pid = k('promo');
      wrap.innerHTML = `
        <div>
          <label class="demo-label" for="${fid}">Email</label>
          <input class="demo-input" id="${fid}" type="email" autocomplete="email" placeholder="name@example.com" value="sam@example.com">
        </div>
        <div>
          <label class="demo-label" for="${pid}">Promo code (optional)</label>
          <input class="demo-input" id="${pid}" type="text" placeholder="CRAFT10">
        </div>`;
      break;
    }

    case 'R1.03': {
      const fid = k('mail');
      const eid = k('err');
      wrap.innerHTML = `
        <div>
          <label class="demo-label" for="${fid}">Work email</label>
          <input class="demo-input is-invalid" id="${fid}" type="email" value="sam@invalid" aria-invalid="true" aria-describedby="${eid}">
        </div>
        <p class="demo-err-msg" id="${eid}" style="margin:0;">⚠ Enter a valid email, like name@example.com</p>`;
      const inp = wrap.querySelector('input');
      const msg = wrap.querySelector('p');
      const validate = () => {
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
        inp.setAttribute('aria-invalid', ok ? 'false' : 'true');
        inp.classList.toggle('is-invalid', !ok);
        inp.classList.toggle('is-valid', ok);
        msg.className = ok ? 'demo-ok-msg' : 'demo-err-msg';
        msg.textContent = ok ? '✓ Looks good' : '⚠ Enter a valid email, like name@example.com';
      };
      inp.addEventListener('input', validate);
      inp.addEventListener('blur', validate);
      break;
    }

    case 'R1.04': {
      let savedY = 64;
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:6px;">
          <div class="demo-row">
            <span class="demo-mono demo-muted">List depth</span>
            <span class="demo-badge demo-badge--ok" data-pos>y = 64px saved</span>
          </div>
          <div data-scroller style="height:62px;overflow-y:auto;padding-right:4px;display:flex;flex-direction:column;gap:4px;">
            ${['01 Vanilla Whey', '02 Chocolate Whey', '03 Strawberry', '04 Matcha Plant', '05 Salted Caramel', '06 Unflavoured'].map((x) => `<div class="demo-mono" style="padding:4px 6px;border:1px solid var(--line-subtle);border-radius:4px;">${x}</div>`).join('')}
          </div>
          <div class="demo-row">
            <button type="button" class="demo-pill-btn" data-save>Save &amp; open</button>
            <button type="button" class="demo-pill-btn" data-restore>Restore back</button>
          </div>
        </div>`;
      const sc = wrap.querySelector('[data-scroller]');
      const pos = wrap.querySelector('[data-pos]');
      sc.scrollTop = savedY;
      wrap.querySelector('[data-save]').addEventListener('click', () => {
        savedY = Math.round(sc.scrollTop);
        pos.textContent = `y = ${savedY}px saved`;
        sc.scrollTop = 0;
      });
      wrap.querySelector('[data-restore]').addEventListener('click', () => {
        sc.scrollTop = savedY;
        pos.textContent = `Restored ${savedY}px ✓`;
      });
      break;
    }

    case 'R1.05': {
      let cur = 2;
      const names = ['Details', 'Shipping', 'Review · last step'];
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:8px;">
          <div class="demo-row">
            <strong data-step-name style="font-weight:500;"></strong>
            <span class="demo-mono demo-muted" data-step-num></span>
          </div>
          <progress class="craft-progress" value="2" max="3" aria-label="Flow progress"></progress>
          <div class="demo-row">
            <button type="button" class="demo-pill-btn" data-prev>Back</button>
            <button type="button" class="demo-pill-btn demo-pill-btn--solid" data-next>Next step</button>
          </div>
        </div>`;
      const paint = () => {
        wrap.querySelector('[data-step-name]').textContent = names[cur - 1];
        wrap.querySelector('[data-step-num]').textContent = cur === 3 ? `Step 3 of 3 · last` : `Step ${cur} of 3`;
        wrap.querySelector('progress').value = cur;
        wrap.querySelector('[data-prev]').disabled = cur === 1;
        wrap.querySelector('[data-next]').textContent = cur === 3 ? 'Restart' : 'Continue';
      };
      wrap.querySelector('[data-prev]').addEventListener('click', () => { cur = Math.max(1, cur - 1); paint(); });
      wrap.querySelector('[data-next]').addEventListener('click', () => { cur = cur === 3 ? 1 : cur + 1; paint(); });
      paint();
      break;
    }

    case 'R1.06': {
      const plans = [
        { name: 'Monthly', price: '$18' },
        { name: '2 weeks', price: '$15' },
        { name: 'Once', price: '$22' },
      ];
      wrap.innerHTML = `
        <div class="demo-radio-group" role="radiogroup" aria-label="Plan cadence">
          ${plans.map((p, i) => `
            <button type="button" role="radio" aria-checked="${i === 1}" class="demo-radio-card" data-idx="${i}">
              <span class="demo-mono">${p.price}</span>
              <span>${p.name}</span>
            </button>`).join('')}
        </div>
        <span class="demo-muted">Border weight + ✓ reads cleanly even in grayscale.</span>`;
      const btns = [...wrap.querySelectorAll('[role="radio"]')];
      btns.forEach((b) => {
        b.addEventListener('click', () => {
          btns.forEach((x) => x.setAttribute('aria-checked', String(x === b)));
        });
      });
      break;
    }

    case 'R1.07': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:8px;">
          <div class="demo-row">
            <span>Chocolate · 2 lb</span>
            <span class="demo-badge demo-badge--ok" data-state>Saved</span>
          </div>
          <div class="demo-row" style="padding-top:6px;border-top:1px solid var(--line-subtle);">
            <button type="button" class="demo-pill-btn demo-pill-btn--danger" data-del>Delete</button>
            <button type="button" class="demo-pill-btn demo-pill-btn--solid" data-save>Save</button>
          </div>
        </div>`;
      const st = wrap.querySelector('[data-state]');
      const del = wrap.querySelector('[data-del]');
      let armed = false;
      del.addEventListener('click', () => {
        if (!armed) {
          armed = true;
          del.textContent = 'Confirm delete';
          st.className = 'demo-badge demo-badge--warn';
          st.textContent = 'Tap again to delete';
        } else {
          armed = false;
          del.textContent = 'Undo delete';
          st.className = 'demo-badge demo-badge--err';
          st.textContent = 'Deleted · Undo ready';
        }
      });
      wrap.querySelector('[data-save]').addEventListener('click', () => {
        armed = false;
        del.textContent = 'Delete';
        st.className = 'demo-badge demo-badge--ok';
        st.textContent = '✓ Changes saved';
      });
      break;
    }

    case 'R1.08': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:7px;align-items:center;text-align:center;">
          <strong style="font-weight:500;" data-empty-title>No matches for “vegan cookies”</strong>
          <span class="demo-muted">Try a shorter search or browse:</span>
          <div class="demo-wrap-row" style="justify-content:center;">
            ${['Protein', 'Snacks', 'Best sellers'].map((c) => `<button type="button" class="demo-pill-btn" data-chip="${c}">${c}</button>`).join('')}
          </div>
        </div>`;
      const t = wrap.querySelector('[data-empty-title]');
      wrap.querySelectorAll('[data-chip]').forEach((b) => {
        b.addEventListener('click', () => {
          t.textContent = `Showing “${b.dataset.chip}” (12 items)`;
        });
      });
      break;
    }

    case 'R1.09': {
      const cid = k('agree');
      const wid = k('why');
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:7px;">
          <label style="display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer;">
            <input type="checkbox" id="${cid}" style="width:16px;height:16px;">
            I agree to the terms
          </label>
          <button type="button" class="demo-pill-btn demo-pill-btn--solid" disabled aria-describedby="${wid}" data-cta>Continue</button>
          <p id="${wid}" class="demo-muted" style="margin:0;">Accept the terms to continue</p>
        </div>`;
      const cb = wrap.querySelector('input');
      const btn = wrap.querySelector('[data-cta]');
      const why = wrap.querySelector(`[id="${wid}"]`);
      cb.addEventListener('change', () => {
        btn.disabled = !cb.checked;
        why.textContent = cb.checked ? 'Ready — press Continue' : 'Accept the terms to continue';
      });
      break;
    }

    case 'R1.10': {
      wrap.innerHTML = `
        <div class="demo-row">
          <span class="demo-mono demo-muted" data-lbl>65ch · readable</span>
          <button type="button" class="demo-pill-btn" data-toggle>Compare wide</button>
        </div>
        <div class="demo-measure-box" data-box>Your first order ships within two business days. You can pause, skip or change your plan anytime before 9 PM.</div>`;
      let wide = false;
      const box = wrap.querySelector('[data-box]');
      const lbl = wrap.querySelector('[data-lbl]');
      const btn = wrap.querySelector('[data-toggle]');
      btn.addEventListener('click', () => {
        wide = !wide;
        box.classList.toggle('is-wide', wide);
        lbl.textContent = wide ? 'Too wide · cramped' : '65ch · readable';
        btn.textContent = wide ? 'Use 65ch' : 'Compare wide';
      });
      break;
    }

    // ── PART 2: CONVERSION & E-COMMERCE UX ────────────────────────────────
    case 'R2.01': {
      wrap.innerHTML = `
        <div class="demo-sticky-shell">
          <div class="demo-sticky-scroll" style="height:64px;">
            <div class="demo-row"><strong>Studio Hoodie</strong><span class="demo-mono">$68</span></div>
            <div class="demo-muted">Heavyweight cotton · Free returns</div>
            <div class="demo-muted">Scroll further — action bar remains pinned.</div>
          </div>
          <div class="demo-sticky-bar">
            <span class="demo-mono"><strong>$68.00</strong> total</span>
            <button type="button" class="demo-pill-btn demo-pill-btn--solid" data-add>Add to bag</button>
          </div>
        </div>`;
      const b = wrap.querySelector('[data-add]');
      b.addEventListener('click', () => {
        b.textContent = 'Added ✓';
        setTimeout(() => { b.textContent = 'Add to bag'; }, 1400);
      });
      break;
    }

    case 'R2.02': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:8px;">
          <span class="demo-mono demo-muted">One clear primary per view</span>
          <div class="demo-row">
            <button type="button" class="demo-pill-btn">Save for later</button>
            <button type="button" class="demo-pill-btn demo-pill-btn--solid">Add to cart</button>
          </div>
          <span class="demo-muted">Quiet outline vs single solid action passes the squint test.</span>
        </div>`;
      break;
    }

    case 'R2.03': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:5px;">
          <div class="demo-row"><span class="demo-muted">Subtotal</span><span class="demo-mono">$48.00</span></div>
          <div class="demo-row">
            <label class="demo-muted" style="display:flex;align-items:center;gap:6px;cursor:pointer;">
              <input type="checkbox" data-exp> Express (+$9)
            </label>
            <span class="demo-mono" data-ship>$0.00</span>
          </div>
          <div class="demo-row" style="padding-top:5px;border-top:1px solid var(--line-subtle);">
            <strong>All-in total</strong><strong class="demo-mono" data-tot>$52.80</strong>
          </div>
        </div>`;
      const cb = wrap.querySelector('[data-exp]');
      const ship = wrap.querySelector('[data-ship]');
      const tot = wrap.querySelector('[data-tot]');
      cb.addEventListener('change', () => {
        const s = cb.checked ? 9 : 0;
        ship.textContent = `$${s.toFixed(2)}`;
        tot.textContent = `$${(48 + s + 4.8).toFixed(2)}`;
      });
      break;
    }

    case 'R2.04': {
      const swatches = [
        { name: 'Obsidian', bg: 'linear-gradient(135deg,#1d2028,#050608)' },
        { name: 'Prism Cyan', bg: 'linear-gradient(135deg,#39d5ff,#0f4f73)' },
        { name: 'Signal Pink', bg: 'linear-gradient(135deg,#ff4fa3,#6e1645)' },
        { name: 'Acid Lime', bg: 'linear-gradient(135deg,#5cff8d,#11522b)' },
      ];
      wrap.innerHTML = `
        <div class="demo-preview-card">
          <div class="demo-preview-chip" data-chip style="background:${swatches[1].bg};"></div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span class="demo-mono" data-sw-lbl>Finish: Prism Cyan</span>
            <div class="demo-wrap-row" role="radiogroup" aria-label="Finish color">
              ${swatches.map((s, i) => `<button type="button" class="demo-swatch-dot" role="radio" aria-label="${s.name}" aria-checked="${i === 1}" data-i="${i}" style="background:${s.bg};"></button>`).join('')}
            </div>
          </div>
        </div>`;
      const chip = wrap.querySelector('[data-chip]');
      const lbl = wrap.querySelector('[data-sw-lbl]');
      const dots = [...wrap.querySelectorAll('.demo-swatch-dot')];
      dots.forEach((d) => d.addEventListener('click', () => {
        const s = swatches[Number(d.dataset.i)];
        chip.style.background = s.bg;
        lbl.textContent = `Finish: ${s.name}`;
        dots.forEach((x) => x.setAttribute('aria-checked', String(x === d)));
      }));
      break;
    }

    case 'R2.05': {
      const fid = k('fuzzy');
      const items = ['Chocolate', 'Matcha', 'Espresso', 'Strawberry'];
      wrap.innerHTML = `
        <div>
          <label class="demo-label" for="${fid}">Try “choclate”</label>
          <input class="demo-input" id="${fid}" value="choclate" autocomplete="off">
        </div>
        <div class="demo-row"><span class="demo-badge demo-badge--ok" data-res>Matched: Chocolate</span><span class="demo-mono demo-muted">fuzzy</span></div>`;
      const inp = wrap.querySelector('input');
      const res = wrap.querySelector('[data-res]');
      inp.addEventListener('input', () => {
        const q = inp.value.toLowerCase().trim();
        if (!q) { res.textContent = '4 suggestions ready'; res.className = 'demo-badge'; return; }
        const m = items.find((i) => i.toLowerCase().includes(q.slice(0, 3)) || (q.includes('choc') && i === 'Chocolate'));
        res.textContent = m ? `Matched: ${m}` : 'Did you mean “Chocolate”?';
        res.className = m ? 'demo-badge demo-badge--ok' : 'demo-badge demo-badge--warn';
      });
      break;
    }

    case 'R2.06': {
      wrap.innerHTML = `
        <div class="demo-icon-nav">
          ${[
            ['⌂', 'Home'],
            ['⌕', 'Search'],
            ['♡', 'Saved'],
            ['▢', 'Pack'],
          ].map(([ico, txt]) => `<div class="demo-icon-item"><span aria-hidden="true" style="font-size:15px;">${ico}</span><span>${txt}</span></div>`).join('')}
        </div>
        <span class="demo-muted">Every meaningful icon carries a visible text label.</span>`;
      break;
    }

    case 'R2.07': {
      const fid = k('zip');
      wrap.innerHTML = `
        <div>
          <label class="demo-label" for="${fid}">Postcode (blur to validate)</label>
          <input class="demo-input" id="${fid}" value="9410" placeholder="94107">
        </div>
        <span class="demo-muted" data-msg>Leave the field to trigger inline validation.</span>`;
      const inp = wrap.querySelector('input');
      const msg = wrap.querySelector('[data-msg]');
      const check = () => {
        const ok = /^\d{5}$/.test(inp.value.trim());
        inp.classList.toggle('is-invalid', !ok);
        inp.classList.toggle('is-valid', ok);
        msg.className = ok ? 'demo-ok-msg' : 'demo-err-msg';
        msg.textContent = ok ? '✓ Valid 5-digit postcode' : '⚠ Enter 5 digits, like 94107';
      };
      inp.addEventListener('blur', check);
      inp.addEventListener('input', () => { if (inp.classList.contains('is-invalid')) check(); });
      break;
    }

    case 'R2.08': {
      const fid = k('addr');
      wrap.innerHTML = `
        <div>
          <label class="demo-label" for="${fid}">Street address</label>
          <input class="demo-input" id="${fid}" role="combobox" aria-autocomplete="list" aria-expanded="false" placeholder="Type 3+ chars (e.g. Market)">
        </div>
        <div class="demo-wrap-row" data-sugs>
          <button type="button" class="demo-pill-btn" data-fill="548 Market St · San Francisco">548 Market St</button>
          <button type="button" class="demo-pill-btn" data-manual>Enter manually</button>
        </div>`;
      const inp = wrap.querySelector('input');
      wrap.querySelector('[data-fill]').addEventListener('click', (e) => { inp.value = e.currentTarget.dataset.fill; });
      wrap.querySelector('[data-manual]').addEventListener('click', () => { inp.placeholder = 'Street, Apt, City, Postcode'; inp.focus(); });
      break;
    }

    case 'R2.09': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:5px;">
          <div class="demo-row"><span class="demo-mono demo-muted">Currency</span><span class="demo-badge demo-badge--ok">USD (editable)</span></div>
          <label style="display:flex;align-items:center;gap:6px;"><input type="checkbox" checked> Billing matches shipping</label>
          <label style="display:flex;align-items:center;gap:6px;"><input type="checkbox"> Email me promos (unchecked)</label>
        </div>`;
      break;
    }

    case 'R2.10': {
      wrap.innerHTML = `
        <div class="demo-row"><span class="demo-mono demo-muted">Recently viewed</span><span class="demo-mono demo-muted">3 items</span></div>
        <div class="demo-radio-group">
          <div class="demo-box" style="padding:7px;"><span class="demo-mono" style="color:var(--prism-cyan)">R1.01</span><div class="demo-muted">Sticky CTA</div></div>
          <div class="demo-box" style="padding:7px;"><span class="demo-mono" style="color:var(--prism-lime)">R4.04</span><div class="demo-muted">Pill glide</div></div>
          <div class="demo-box" style="padding:7px;"><span class="demo-mono" style="color:var(--prism-magenta)">R3.08</span><div class="demo-muted">404 page</div></div>
        </div>`;
      break;
    }

    // ── PART 3: 20-POINT PRE-LAUNCH FIXLIST ───────────────────────────────
    case 'R3.01': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:6px;">
          <div class="demo-row"><span class="demo-mono">320px audit</span><span class="demo-badge demo-badge--ok">0px overflow</span></div>
          <div class="demo-bar-track"><div class="demo-bar-fill" style="width:100%;background:var(--prism-lime);"></div></div>
          <span class="demo-mono demo-muted">scrollWidth (320) &lt;= clientWidth (320)</span>
        </div>`;
      break;
    }

    case 'R3.02': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:4px;">
          <div class="demo-row"><span class="demo-mono">/</span><span class="demo-badge demo-badge--ok">200 OK</span></div>
          <div class="demo-row"><span class="demo-mono">/#protocol</span><span class="demo-badge demo-badge--ok">200 OK</span></div>
          <div class="demo-row"><span class="demo-mono">external ↗</span><span class="demo-badge">noopener</span></div>
        </div>`;
      break;
    }

    case 'R3.03': {
      wrap.innerHTML = `
        <div class="demo-box">
          <div class="demo-row">
            <span class="demo-mono">craft</span>
            <button type="button" class="demo-pill-btn" aria-expanded="false" data-mbtn>Menu</button>
          </div>
          <div class="demo-muted" data-mpanel hidden style="margin-top:6px;padding-top:6px;border-top:1px solid var(--line-subtle);">Catalog · Protocol · Checklist · Escape closes</div>
        </div>`;
      const b = wrap.querySelector('[data-mbtn]');
      const p = wrap.querySelector('[data-mpanel]');
      b.addEventListener('click', () => {
        const open = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', String(!open));
        b.textContent = open ? 'Menu' : 'Close';
        p.hidden = open;
      });
      break;
    }

    case 'R3.04': {
      wrap.innerHTML = `
        <div class="demo-fav-grid">
          <div class="demo-fav-tile"><img src="/assets/favicon-32.png" width="16" height="16" alt="16px icon"><span>16px</span></div>
          <div class="demo-fav-tile"><img src="/assets/favicon-32.png" width="32" height="32" alt="32px icon"><span>32px</span></div>
          <div class="demo-fav-tile"><img src="/assets/apple-touch-icon.png" width="44" height="44" alt="Apple touch icon"><span>180px</span></div>
          <div class="demo-fav-tile"><img src="/favicon.svg" width="38" height="38" alt="SVG icon"><span>SVG</span></div>
        </div>
        <span class="demo-badge demo-badge--ok" style="align-self:flex-start;">site.webmanifest ✓</span>`;
      break;
    }

    case 'R3.05': {
      wrap.innerHTML = `
        <div class="demo-serp">
          <div class="demo-serp-url">uicraft.build › rule › R1.01</div>
          <div class="demo-serp-title">Keep the main button in one spot — UI Craft</div>
          <div class="demo-serp-desc">Unique ~50–60 char title per route. No duplicates, no “Untitled”.</div>
        </div>`;
      break;
    }

    case 'R3.06': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:5px;">
          <div class="demo-row"><span class="demo-mono">og:image</span><span class="demo-badge demo-badge--ok">1200×630</span></div>
          <div class="demo-row"><span class="demo-mono">description</span><span class="demo-badge demo-badge--ok">148 chars</span></div>
          <div class="demo-row"><span class="demo-mono">twitter:card</span><span class="demo-badge">summary_large_image</span></div>
        </div>`;
      break;
    }

    case 'R3.07': {
      wrap.innerHTML = `
        <div class="demo-wrap-row">
          ${['Catalog', 'Protocol', 'Checklist', 'Sources', 'Contact'].map((l) => `<span class="demo-badge demo-badge--ok">${l} ✓</span>`).join('')}
        </div>
        <span class="demo-muted">Zero dead “#” placeholders anywhere in the footer.</span>`;
      break;
    }

    case 'R3.08': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="demo-mono" style="font-size:20px;color:var(--ink);">404</div>
            <div class="demo-muted">Page not found — search or head home.</div>
          </div>
          <a href="/404.html" class="demo-pill-btn">Preview 404 ↗</a>
        </div>`;
      break;
    }

    case 'R3.09': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:5px;">
          <span class="demo-mono" style="color:var(--prism-cyan);">new Date().getFullYear()</span>
          <strong>© ${new Date().getFullYear()} UI Craft Prompt Pack</strong>
          <span class="demo-muted">Rolls over automatically every January.</span>
        </div>`;
      break;
    }

    case 'R3.10': {
      wrap.innerHTML = `
        <div class="demo-compress-grid">
          <div class="demo-compress-cell">
            <span class="demo-mono demo-muted">RAW PNG</span>
            <strong class="demo-mono" style="color:#ff949f;">2.4 MB</strong>
            <div class="demo-bar-track"><div class="demo-bar-fill" style="width:100%;background:var(--accent-danger);"></div></div>
          </div>
          <div class="demo-compress-cell">
            <span class="demo-mono demo-muted">AVIF / WebP</span>
            <strong class="demo-mono" style="color:var(--prism-lime);">84 KB</strong>
            <div class="demo-bar-track"><div class="demo-bar-fill" style="width:14%;background:var(--prism-lime);"></div></div>
          </div>
        </div>
        <span class="demo-mono demo-muted">width/height reserved · CLS ≈ 0</span>`;
      break;
    }

    case 'R3.11': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:6px;">
          <div class="demo-row"><code class="demo-mono">&lt;button type="button"&gt;</code><span class="demo-badge demo-badge--ok">action</span></div>
          <div class="demo-row"><code class="demo-mono">&lt;a href="/..."&gt;</code><span class="demo-badge demo-badge--ok">route</span></div>
          <span class="demo-muted">Zero dead controls · zero console errors.</span>
        </div>`;
      break;
    }

    case 'R3.12': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:7px;">
          <button type="button" class="demo-pill-btn demo-pill-btn--solid" data-fire>Simulate save</button>
          <div role="status" class="demo-badge demo-badge--ok" data-out style="justify-content:center;">role="status" ready</div>
        </div>`;
      const out = wrap.querySelector('[data-out]');
      wrap.querySelector('[data-fire]').addEventListener('click', () => {
        out.textContent = '✓ Saved to your pack · 1 item added';
      });
      break;
    }

    case 'R3.13': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:7px;border-color:rgba(255,107,122,0.4);">
          <div role="alert" class="demo-err-msg">⚠ Connection lost. Your draft is safe.</div>
          <div class="demo-row">
            <span class="demo-muted">No raw stack trace</span>
            <button type="button" class="demo-pill-btn" data-retry>Retry</button>
          </div>
        </div>`;
      const msg = wrap.querySelector('[role="alert"]');
      wrap.querySelector('[data-retry]').addEventListener('click', () => {
        msg.className = 'demo-ok-msg';
        msg.textContent = '✓ Reconnected — draft synced';
      });
      break;
    }

    case 'R3.14': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:4px;">
          <div class="demo-row"><span class="demo-muted" style="text-decoration:line-through;">Lorem ipsum dolor sit</span><span class="demo-badge demo-badge--err">removed</span></div>
          <div class="demo-row"><span class="demo-muted" style="text-decoration:line-through;">Your Company · John Doe</span><span class="demo-badge demo-badge--err">removed</span></div>
          <div class="demo-row"><span>Real, specific product copy</span><span class="demo-badge demo-badge--ok">live</span></div>
        </div>`;
      break;
    }

    case 'R3.15': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:5px;">
          <div class="demo-row"><span class="demo-mono">Desktop</span><span class="demo-mono demo-muted">Catalog · Protocol · Checklist</span></div>
          <div class="demo-row"><span class="demo-mono">Mobile</span><span class="demo-mono demo-muted">Catalog · Protocol · Checklist</span></div>
          <div class="demo-row"><span class="demo-mono">Footer</span><span class="demo-mono demo-muted">Catalog · Protocol · Checklist</span></div>
        </div>`;
      break;
    }

    case 'R3.16': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:5px;">
          <div class="demo-row"><span class="demo-mono">input font-size</span><span class="demo-badge demo-badge--ok">16px (no zoom)</span></div>
          <div class="demo-row"><span class="demo-mono">modals</span><span class="demo-badge">100dvw / 100dvh</span></div>
          <span class="demo-mono demo-muted" style="overflow-wrap:anywhere;">overflow-wrap: anywhere keeps long URLs contained.</span>
        </div>`;
      break;
    }

    case 'R3.17': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;align-items:center;justify-content:space-between;">
          <a href="#top" class="demo-pill-btn" aria-label="UI Craft — home" style="min-height:44px;padding:0 14px;">
            <img src="/favicon.svg" width="18" height="18" alt=""> craft
          </a>
          <span class="demo-badge demo-badge--ok">44px hit area</span>
        </div>`;
      break;
    }

    case 'R3.18': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;flex-direction:column;gap:6px;">
          <span class="demo-mono demo-muted">E.164 clickable dialer pattern (demo)</span>
          <span class="demo-mono" style="color:var(--prism-cyan);">href="tel:+1XXXXXXXXXX"</span>
          <span class="demo-muted">Opens native dialer on iOS/Android; copyable on desktop.</span>
        </div>`;
      break;
    }

    case 'R3.19': {
      wrap.innerHTML = `
        <div class="demo-box" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <a href="mailto:hello@uicraft.build" class="demo-mono" style="color:var(--prism-cyan);text-decoration:none;">hello@uicraft.build</a>
          <button type="button" class="demo-pill-btn" data-cp>Copy</button>
        </div>`;
      const btn = wrap.querySelector('[data-cp]');
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText('hello@uicraft.build').catch(() => {});
        btn.textContent = 'Copied ✓';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1300);
      });
      break;
    }

    case 'R3.20': {
      wrap.innerHTML = `
        <div class="demo-vp-row">
          <div class="demo-vp-frame" style="width:36px;height:58px;"><span>320</span><span style="color:var(--prism-lime)">✓</span></div>
          <div class="demo-vp-frame" style="width:44px;height:66px;"><span>390</span><span style="color:var(--prism-lime)">✓</span></div>
          <div class="demo-vp-frame" style="width:62px;height:74px;"><span>768</span><span style="color:var(--prism-lime)">✓</span></div>
          <div class="demo-vp-frame" style="width:88px;height:60px;"><span>1280</span><span style="color:var(--prism-lime)">✓</span></div>
        </div>
        <span class="demo-mono demo-muted" style="text-align:center;">≥ 16px body · 44px targets · zero clipping</span>`;
      break;
    }

    // ── PART 4: LIVE INTERACTIVE MOTION TRANSITIONS ───────────────────────
    case 'R4.01': {
      wrap.innerHTML = `
        <div class="demo-row" style="justify-content:center;gap:14px;">
          <button type="button" role="switch" aria-checked="false" aria-label="Toggle squash demo" class="m-squash-toggle">
            <span class="m-squash-knob"></span>
          </button>
          <span class="demo-mono demo-muted" data-st>OFF · click me</span>
        </div>`;
      const sw = wrap.querySelector('[role="switch"]');
      const st = wrap.querySelector('[data-st]');
      sw.addEventListener('click', () => {
        const next = sw.getAttribute('aria-checked') !== 'true';
        sw.setAttribute('aria-checked', String(next));
        sw.classList.remove('is-anim-on', 'is-anim-off');
        if (!reducedMotion()) {
          void sw.offsetWidth;
          sw.classList.add(next ? 'is-anim-on' : 'is-anim-off');
        }
        st.textContent = next ? 'ON · stretched' : 'OFF · settled';
      });
      break;
    }

    case 'R4.02': {
      wrap.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
          <button type="button" class="m-hold-btn" data-hold>
            <span class="m-hold-fill"></span>
            <span class="m-hold-label">Hold to delete</span>
          </button>
          <span class="demo-mono demo-muted" data-hint>Hold 700ms · release early drains</span>
        </div>`;
      const btn = wrap.querySelector('[data-hold]');
      const lbl = wrap.querySelector('.m-hold-label');
      const hint = wrap.querySelector('[data-hint]');
      let raf = null;
      let start = 0;
      let progress = 0;
      let holding = false;
      let done = false;
      const DUR = 700;

      const tick = (now) => {
        if (done) return;
        if (holding) {
          progress = Math.min(1, (now - start) / DUR);
          btn.style.setProperty('--hold-p', progress.toFixed(3));
          if (progress >= 1) {
            done = true;
            btn.classList.add('is-done');
            lbl.textContent = 'Deleted ✓ (reset)';
            hint.textContent = 'Completed once — tap to reset';
            navigator.vibrate?.(10);
            raf = null;
            return;
          }
          raf = requestAnimationFrame(tick);
        } else {
          progress = Math.max(0, progress - 0.08);
          btn.style.setProperty('--hold-p', progress.toFixed(3));
          if (progress > 0) raf = requestAnimationFrame(tick);
          else raf = null;
        }
      };

      const startHold = (e) => {
        if (done) {
          done = false;
          progress = 0;
          btn.classList.remove('is-done');
          btn.style.setProperty('--hold-p', '0');
          lbl.textContent = 'Hold to delete';
          hint.textContent = 'Hold 700ms · release early drains';
          return;
        }
        e.preventDefault();
        if (reducedMotion()) {
          done = true;
          btn.classList.add('is-done');
          btn.style.setProperty('--hold-p', '1');
          lbl.textContent = 'Deleted ✓ (reset)';
          return;
        }
        holding = true;
        start = performance.now() - progress * DUR;
        if (!raf) raf = requestAnimationFrame(tick);
      };

      const cancelHold = () => {
        if (!holding) return;
        holding = false;
        if (!done) hint.textContent = 'Released early — draining back';
        if (!raf) raf = requestAnimationFrame(tick);
      };

      btn.addEventListener('pointerdown', startHold);
      btn.addEventListener('pointerup', cancelHold);
      btn.addEventListener('pointercancel', cancelHold);
      btn.addEventListener('pointerleave', cancelHold);
      btn.addEventListener('keydown', (e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) startHold(e);
      });
      btn.addEventListener('keyup', (e) => {
        if (e.key === ' ' || e.key === 'Enter') cancelHold();
      });
      break;
    }

    case 'R4.03': {
      wrap.innerHTML = `
        <div class="m-magnet-zone" data-zone>
          <button type="button" class="m-magnet-btn" data-mag>
            <span class="m-magnet-label" data-mlbl>Hover near me</span>
          </button>
        </div>`;
      const zone = wrap.querySelector('[data-zone]');
      const btn = wrap.querySelector('[data-mag]');
      const lbl = wrap.querySelector('[data-mlbl]');
      const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
      zone.addEventListener('pointermove', (e) => {
        if (!fine.matches || reducedMotion()) return;
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const bx = Math.max(-9, Math.min(9, dx * 0.22));
        const by = Math.max(-8, Math.min(8, dy * 0.22));
        const tilt = Math.max(-2, Math.min(2, bx * 0.2));
        btn.style.transition = 'transform 120ms ease-out';
        lbl.style.transition = 'transform 120ms ease-out';
        btn.style.transform = `translate3d(${bx}px, ${by}px, 0)`;
        lbl.style.transform = `translate3d(${bx * 0.85}px, ${by * 0.85}px, 0) rotate(${tilt}deg)`;
      });
      zone.addEventListener('pointerleave', () => {
        btn.style.transition = 'transform 360ms var(--ease-spring)';
        lbl.style.transition = 'transform 360ms var(--ease-spring)';
        btn.style.transform = 'translate3d(0,0,0)';
        lbl.style.transform = 'translate3d(0,0,0) rotate(0deg)';
      });
      break;
    }

    case 'R4.04': {
      wrap.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
          <div class="m-glide-track" role="tablist" aria-label="Glide tabs demo">
            <span class="m-glide-pill" aria-hidden="true"></span>
            <button type="button" role="tab" class="m-glide-tab" aria-selected="true">Day</button>
            <button type="button" role="tab" class="m-glide-tab" aria-selected="false">Week</button>
            <button type="button" role="tab" class="m-glide-tab" aria-selected="false">All year</button>
          </div>
          <span class="demo-mono demo-muted">Leading edge leads, trailing edge catches up</span>
        </div>`;
      const track = wrap.querySelector('.m-glide-track');
      const pill = wrap.querySelector('.m-glide-pill');
      const tabs = [...wrap.querySelectorAll('.m-glide-tab')];
      let curLeft = 0;

      const movePill = (target, instant = false) => {
        const tr = track.getBoundingClientRect();
        const r = target.getBoundingClientRect();
        if (tr.width === 0) return;
        const left = r.left - tr.left;
        const width = r.width;
        const movingRight = left >= curLeft;
        curLeft = left;

        if (instant || reducedMotion()) {
          pill.style.transition = 'none';
        } else {
          // Leading edge fast ease-out, trailing edge lags 80ms so pill stretches & catches up
          pill.style.transition = movingRight
            ? 'left 290ms 75ms var(--ease-out-expo), width 260ms var(--ease-out-expo)'
            : 'left 240ms var(--ease-out-expo), width 300ms 75ms var(--ease-out-expo)';
        }
        pill.style.left = `${left}px`;
        pill.style.width = `${width}px`;
      };

      requestAnimationFrame(() => movePill(tabs[0], true));
      new ResizeObserver(() => {
        const active = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
        movePill(active, true);
      }).observe(track);

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
          movePill(tab, false);
        });
      });
      break;
    }

    case 'R4.05': {
      wrap.innerHTML = `
        <div class="m-skel-wrap is-loaded" data-skel aria-busy="false">
          <div class="m-skel-row"><span class="m-skel-shimmer"></span><span class="m-skel-text"><strong>UI Craft Pack</strong> · 50 rules</span></div>
          <div class="m-skel-row"><span class="m-skel-shimmer"></span><span class="m-skel-text demo-muted">Verified across 320–1280px</span></div>
          <div class="demo-row" style="margin-top:4px;">
            <span class="demo-mono demo-muted">Zero-CLS handoff</span>
            <button type="button" class="demo-pill-btn" data-reload>Replay</button>
          </div>
        </div>`;
      const sk = wrap.querySelector('[data-skel]');
      wrap.querySelector('[data-reload]').addEventListener('click', () => {
        sk.classList.remove('is-loaded');
        sk.setAttribute('aria-busy', 'true');
        setTimeout(() => {
          sk.classList.add('is-loaded');
          sk.setAttribute('aria-busy', 'false');
        }, 900);
      });
      break;
    }

    case 'R4.06': {
      wrap.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
          <button type="button" class="m-btn-prog" data-up>
            <span class="m-btn-prog-bar"></span>
            <span class="m-btn-prog-label">Generate spec</span>
          </button>
          <span role="status" class="demo-mono demo-muted" data-stat>Button morphs in place</span>
        </div>`;
      const btn = wrap.querySelector('[data-up]');
      const lbl = wrap.querySelector('.m-btn-prog-label');
      const stat = wrap.querySelector('[data-stat]');
      let running = false;
      btn.addEventListener('click', () => {
        if (running) return;
        running = true;
        btn.classList.remove('is-done');
        btn.classList.add('is-running');
        btn.disabled = true;
        let p = 0;
        const iv = setInterval(() => {
          p = Math.min(1, p + (reducedMotion() ? 0.5 : 0.14));
          btn.style.setProperty('--prog', p.toFixed(2));
          lbl.textContent = `Generating ${Math.round(p * 100)}%`;
          stat.textContent = `Progress ${Math.round(p * 100)}%`;
          if (p >= 1) {
            clearInterval(iv);
            btn.classList.remove('is-running');
            btn.classList.add('is-done');
            btn.style.setProperty('--prog', '0');
            lbl.textContent = 'Done ✓';
            stat.textContent = 'Completed inside same frame';
            setTimeout(() => {
              btn.classList.remove('is-done');
              btn.disabled = false;
              lbl.textContent = 'Generate spec';
              running = false;
            }, 2200);
          }
        }, 120);
      });
      break;
    }

    case 'R4.07': {
      wrap.innerHTML = `
        <div class="m-origin-stage">
          <button type="button" class="demo-pill-btn" data-t="left" aria-expanded="false">Left ▾</button>
          <button type="button" class="demo-pill-btn" data-t="right" aria-expanded="false">Right ▾</button>
          <div class="m-origin-popover is-left" data-pop="left" role="menu">
            <button type="button" role="menuitem">Copy prompt</button>
            <button type="button" role="menuitem">Save to pack</button>
          </div>
          <div class="m-origin-popover is-right" data-pop="right" role="menu">
            <button type="button" role="menuitem">View snippet</button>
            <button type="button" role="menuitem">Mark verified</button>
          </div>
        </div>`;
      const closeAll = () => {
        wrap.querySelectorAll('.m-origin-popover').forEach((p) => p.classList.remove('is-open'));
        wrap.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      };
      wrap.querySelectorAll('[data-t]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const side = btn.dataset.t;
          const pop = wrap.querySelector(`[data-pop="${side}"]`);
          const wasOpen = pop.classList.contains('is-open');
          closeAll();
          if (!wasOpen) {
            pop.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });
      wrap.querySelectorAll('[role="menuitem"]').forEach((mi) => mi.addEventListener('click', closeAll));
      wrap.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
      break;
    }

    case 'R4.08': {
      const fid = k('sexp');
      wrap.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;">
          <div class="m-search-expand" data-box>
            <button type="button" class="m-search-expand-btn" aria-label="Open search" data-open>⌕</button>
            <label for="${fid}" class="sr-only">Search demo</label>
            <input id="${fid}" class="m-search-expand-input" placeholder="Search rules…" type="text">
            <button type="button" class="m-search-expand-close" aria-label="Close search" data-close>×</button>
          </div>
          <span class="demo-mono demo-muted">Click magnifier · Esc collapses</span>
        </div>`;
      const box = wrap.querySelector('[data-box]');
      const inp = wrap.querySelector('input');
      const openBtn = wrap.querySelector('[data-open]');
      openBtn.addEventListener('click', () => {
        box.classList.add('is-open');
        setTimeout(() => inp.focus(), 60);
      });
      const close = () => { box.classList.remove('is-open'); inp.value = ''; openBtn.focus(); };
      wrap.querySelector('[data-close]').addEventListener('click', close);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
      break;
    }

    case 'R4.09': {
      wrap.innerHTML = `
        <div class="m-tilt-track">
          <div class="m-tilt-bubble" data-bubble>⇄ Drag left / right</div>
        </div>
        <span class="demo-mono demo-muted" data-deg style="text-align:center;">Angle: 0°</span>`;
      const bubble = wrap.querySelector('[data-bubble]');
      const degOut = wrap.querySelector('[data-deg]');
      let dragging = false;
      let startX = 0;
      let lastX = 0;
      let lastT = 0;
      let offsetX = 0;

      bubble.addEventListener('pointerdown', (e) => {
        if (reducedMotion()) return;
        dragging = true;
        startX = e.clientX - offsetX;
        lastX = e.clientX;
        lastT = performance.now();
        bubble.setPointerCapture(e.pointerId);
        bubble.style.transition = 'none';
      });
      bubble.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const now = performance.now();
        const dt = Math.max(8, now - lastT);
        const vx = (e.clientX - lastX) / dt;
        const angle = Math.max(-12, Math.min(12, vx * 9.5));
        offsetX = Math.max(-68, Math.min(68, e.clientX - startX));
        lastX = e.clientX;
        lastT = now;
        bubble.style.transform = `translate3d(${offsetX}px, 0, 0) rotate(${angle.toFixed(1)}deg)`;
        degOut.textContent = `Angle: ${angle.toFixed(1)}°`;
      });
      const release = () => {
        if (!dragging) return;
        dragging = false;
        offsetX = 0;
        bubble.style.transition = 'transform 340ms var(--ease-spring)';
        bubble.style.transform = 'translate3d(0,0,0) rotate(0deg)';
        degOut.textContent = 'Angle: 0°';
      };
      bubble.addEventListener('pointerup', release);
      bubble.addEventListener('pointercancel', release);
      break;
    }

    case 'R4.10': {
      const clipId = k('hclip');
      let count = 128;
      wrap.innerHTML = `
        <div style="display:flex;justify-content:center;">
          <button type="button" class="m-heart-btn" aria-pressed="false" data-heart>
            <svg class="m-heart-svg" viewBox="0 0 24 24" aria-hidden="true">
              <defs>
                <clipPath id="${clipId}">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </clipPath>
              </defs>
              <circle class="m-heart-drop m-heart-drop-1" cx="6" cy="5" r="1.5" fill="#ff4fa3"/>
              <circle class="m-heart-drop m-heart-drop-2" cx="18" cy="5" r="1.4" fill="#ff4fa3"/>
              <g clip-path="url(#${clipId})">
                <rect class="m-heart-wave" x="-6" y="0" width="36" height="28" fill="#ff4fa3"/>
              </g>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.6"/>
            </svg>
            <span data-cnt>${count}</span>
          </button>
        </div>`;
      const btn = wrap.querySelector('[data-heart]');
      const cnt = wrap.querySelector('[data-cnt]');
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(next));
        count += next ? 1 : -1;
        cnt.textContent = String(count);
        navigator.vibrate?.(8);
      });
      break;
    }

    default: {
      wrap.innerHTML = `<div class="demo-box"><span class="demo-mono">${escapeHtml(rule.id)}</span> · ${escapeHtml(rule.title)}</div>`;
    }
  }

  return wrap;
}
