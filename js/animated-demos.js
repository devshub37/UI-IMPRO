// All 50 Live Auto-Playing Animated UI Demos (R1.01 – R4.10)
// Every design continuously animates its signature interaction AND yields gracefully to user clicks/pointer.

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const uid = (p) => `${p}-${Math.random().toString(36).slice(2, 7)}`;

export function renderAnimatedDemo(rule, { compact = false } = {}) {
  const id = rule.id;
  const root = document.createElement('div');
  root.className = `ad${compact ? ' ad--compact' : ''}`;
  root.dataset.animRule = id;

  switch (id) {
    // ── PART 1: LAYOUT, FORMS & FLOW ──────────────────────────────────────
    case 'R1.01':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Checkout flow</span><span style="color:var(--prism-cyan)">Pinned CTA</span></div>
          <div class="a101-scroll">
            <div class="a101-track">
              <div class="a101-step"><span>01 Cart</span><span>$84</span></div>
              <div class="a101-step"><span>02 Delivery</span><span>Free</span></div>
              <div class="a101-step"><span>03 Payment</span><span>Visa ••••</span></div>
              <div class="a101-step"><span>04 Review</span><span>Ready</span></div>
            </div>
          </div>
          <div class="a101-cta">
            <span class="ad-tag">Back</span>
            <span class="ad-pill ad-pill--white">Continue →</span>
          </div>
        </div>`;
      break;

    case 'R1.02':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Persistent label</span><span style="color:var(--prism-lime)">Above field</span></div>
          <div style="margin-bottom:8px;">
            <span class="ad-tag" style="display:block;margin-bottom:4px;color:var(--ink-soft);">Email</span>
            <div class="ad-input"><span class="a102-typing">sam@example.com</span><span class="ad-caret"></span></div>
          </div>
          <div>
            <span class="ad-tag" style="display:block;margin-bottom:4px;">Promo code (optional)</span>
            <div class="ad-input" style="color:var(--ink-dim);">CRAFT10</div>
          </div>
        </div>`;
      break;

    case 'R1.03':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Fix-first validation</span><span style="color:var(--prism-cyan)">Live</span></div>
          <span class="ad-tag" style="display:block;margin-bottom:4px;color:var(--ink-soft);">Work email</span>
          <div class="ad-input a103-inp" style="margin-bottom:8px;">
            <span class="ad-anim-swap-a">sam@invalid</span>
            <span class="ad-anim-swap-b" style="position:absolute;left:24px;color:var(--ink);">sam@example.com</span>
          </div>
          <div style="position:relative;min-height:18px;font-family:var(--font-mono);font-size:10px;">
            <span class="a103-msg-err" style="color:#ff8e99;display:block;">⚠ Enter like name@example.com</span>
            <span class="a103-msg-ok" style="color:var(--prism-lime);">✓ Looks good</span>
          </div>
        </div>`;
      break;

    case 'R1.04':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Scroll restoration</span><span style="color:var(--prism-cyan)">y = 56px</span></div>
          <div style="height:88px;overflow:hidden;border-radius:6px;border:1px solid var(--line-subtle);padding:6px;">
            <div class="a104-list">
              <div class="a104-item"><span>01 Vanilla</span><span>$44</span></div>
              <div class="a104-item"><span>02 Chocolate</span><span>$44</span></div>
              <div class="a104-item"><span>03 Strawberry</span><span>$46</span></div>
              <div class="a104-item is-hi"><span>04 Matcha ↩</span><span>Restored</span></div>
              <div class="a104-item"><span>05 Caramel</span><span>$48</span></div>
            </div>
          </div>
        </div>`;
      break;

    case 'R1.05':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Multi-step flow</span><span style="color:var(--prism-lime)">Step 1 → 3</span></div>
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-family:var(--font-mono);font-size:11px;">
            <span>Checkout</span>
            <span style="color:var(--prism-cyan);">Progress bar</span>
          </div>
          <div style="height:10px;border-radius:999px;background:rgba(255,255,255,0.1);overflow:hidden;margin-bottom:12px;">
            <div class="a105-fill"></div>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span class="ad-tag">1 Details</span>
            <span class="ad-tag">2 Shipping</span>
            <span class="ad-tag" style="color:var(--ink);">3 Last step</span>
          </div>
        </div>`;
      break;

    case 'R1.06':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Grayscale-safe state</span><span style="color:var(--prism-cyan)">✓ + Border</span></div>
          <div class="a106-cards">
            <div class="a106-card">Monthly<br><strong>$18</strong></div>
            <div class="a106-card">2 Weeks<br><strong>$15</strong></div>
            <div class="a106-card">Once<br><strong>$22</strong></div>
          </div>
          <div style="margin-top:10px;text-align:center;" class="ad-tag">Shape + check icon, never color alone</div>
        </div>`;
      break;

    case 'R1.07':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Destructive separation</span><span class="ad-pill ad-pill--pink" style="height:20px;font-size:9px;">Safe</span></div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-top:1px solid var(--line-subtle);border-bottom:1px solid var(--line-subtle);margin-bottom:10px;">
            <span class="ad-pill a107-del" style="color:var(--accent-danger);border-color:transparent;">Delete</span>
            <span class="ad-pill ad-pill--white">Save</span>
          </div>
          <div class="ad-toast a107-toast" style="display:flex;justify-content:space-between;"><span>Deleted item</span><span style="color:var(--prism-cyan);">UNDO</span></div>
        </div>`;
      break;

    case 'R1.08':
      root.innerHTML = `
        <div class="ad-frame" style="text-align:center;">
          <div class="ad-mini-top"><span>Empty state recovery</span><span style="color:var(--prism-cyan)">No dead end</span></div>
          <div style="font-size:13px;margin-bottom:4px;">No matches for “vegan cookies”</div>
          <div class="ad-tag" style="margin-bottom:12px;">Try a shorter search or browse:</div>
          <div style="display:flex;justify-content:center;gap:6px;flex-wrap:wrap;">
            <span class="ad-pill a108-chip">Protein</span>
            <span class="ad-pill a108-chip">Snacks</span>
            <span class="ad-pill a108-chip">Popular</span>
          </div>
        </div>`;
      break;

    case 'R1.09':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Explain disabled CTA</span><span style="color:var(--prism-lime)">Live</span></div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;font-size:12px;">
            <span class="a109-check" style="width:16px;height:16px;border-radius:4px;border:1.5px solid rgba(255,255,255,0.4);display:inline-grid;place-items:center;font-size:10px;font-weight:700;">✓</span>
            <span>I agree to the terms</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span class="ad-pill a109-btn">Continue</span>
            <span class="ad-tag" style="color:var(--ink-soft);">Accept terms first</span>
          </div>
        </div>`;
      break;

    case 'R1.10':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Readable measure</span><span style="color:var(--prism-lime)">45–75ch</span></div>
          <div class="a110-col" style="padding:10px;border-radius:6px;border:1px solid var(--line);background:#020305;">
            <div class="ad-line ad-line--full" style="margin-bottom:6px;"></div>
            <div class="ad-line ad-line--med" style="margin-bottom:6px;"></div>
            <div class="ad-line ad-line--full" style="margin-bottom:6px;"></div>
            <div class="ad-line ad-line--short"></div>
          </div>
          <div class="ad-tag" style="text-align:center;margin-top:8px;">Auto-clamped to ~65ch · 1.6 line-height</div>
        </div>`;
      break;

    // ── PART 2: CONVERSION & E-COMMERCE UX ────────────────────────────────
    case 'R2.01':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Sticky action bar</span><span style="color:var(--prism-amber)">Mobile</span></div>
          <div style="height:68px;overflow:hidden;margin-bottom:8px;">
            <div class="a201-feed">
              <div class="ad-line ad-line--full"></div>
              <div class="ad-line ad-line--med"></div>
              <div class="ad-line ad-line--full"></div>
              <div class="ad-line ad-line--short"></div>
              <div class="ad-line ad-line--full"></div>
              <div class="ad-line ad-line--med"></div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--line);">
            <strong style="font-family:var(--font-mono);font-size:12px;">$68.00</strong>
            <span class="ad-pill ad-pill--white ad-anim-ripple">Add to bag</span>
          </div>
        </div>`;
      break;

    case 'R2.02':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>One primary action</span><span style="color:var(--prism-cyan)">Squint test</span></div>
          <div style="display:flex;justify-content:center;gap:10px;padding-block:14px;">
            <span class="ad-pill a202-secondary">Buy now</span>
            <span class="ad-pill ad-pill--white">Add to cart</span>
          </div>
          <div class="ad-tag" style="text-align:center;">Secondary dims to quiet outline</div>
        </div>`;
      break;

    case 'R2.03':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>All-in total upfront</span><span style="color:var(--prism-lime)">$0 hidden</span></div>
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;margin-bottom:5px;"><span style="color:var(--ink-muted)">Subtotal</span><span>$48.00</span></div>
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;margin-bottom:5px;"><span style="color:var(--ink-muted)">Shipping</span><span class="ad-anim-swap-a">Free</span></div>
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;margin-bottom:8px;"><span style="color:var(--ink-muted)">Est. tax</span><span>$4.80</span></div>
          <div class="a203-row-glow" style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--line);font-family:var(--font-mono);font-size:13px;"><strong>Total</strong><strong>$52.80</strong></div>
        </div>`;
      break;

    case 'R2.04':
      root.innerHTML = `
        <div class="ad-frame" style="display:flex;align-items:center;gap:16px;">
          <div class="a204-tile"></div>
          <div style="flex:1;">
            <div class="ad-tag" style="margin-bottom:6px;color:var(--ink-soft);">Live finish preview</div>
            <div style="display:flex;gap:8px;margin-bottom:8px;">
              <i style="width:16px;height:16px;border-radius:50%;background:#39d5ff;display:block;"></i>
              <i style="width:16px;height:16px;border-radius:50%;background:#ff4fa3;display:block;"></i>
              <i style="width:16px;height:16px;border-radius:50%;background:#5cff8d;display:block;"></i>
              <i style="width:16px;height:16px;border-radius:50%;background:#ffb84d;display:block;"></i>
            </div>
            <div class="ad-tag">&lt; 100ms optimistic swap</div>
          </div>
        </div>`;
      break;

    case 'R2.05':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Forgiving fuzzy search</span><span style="color:var(--prism-amber)">Typo-safe</span></div>
          <div class="ad-input" style="margin-bottom:8px;"><span class="ad-anim-type-sm" style="max-width:9ch;">choclate</span><span class="ad-caret"></span></div>
          <div class="a205-hit" style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:6px;border:1px solid rgba(92,255,141,0.4);background:rgba(92,255,141,0.08);font-family:var(--font-mono);font-size:11px;">
            <span>Chocolate</span><span style="color:var(--prism-lime);">Matched ✓</span>
          </div>
        </div>`;
      break;

    case 'R2.06':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Labeled icons</span><span style="color:var(--prism-cyan)">Clarity</span></div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;">
            ${[['⌂', 'Home'], ['⌕', 'Search'], ['♡', 'Saved'], ['▢', 'Pack']].map(([ico, lbl]) => `
              <div style="padding:10px 4px;border-radius:6px;border:1px solid var(--line-subtle);background:rgba(255,255,255,0.03);">
                <div style="font-size:18px;margin-bottom:4px;">${ico}</div>
                <span class="ad-tag a206-lbl" style="font-size:9px;color:var(--ink-soft);">${lbl}</span>
              </div>`).join('')}
          </div>
        </div>`;
      break;

    case 'R2.07':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Inline blur validation</span><span style="color:var(--prism-lime)">Instant</span></div>
          <span class="ad-tag" style="display:block;margin-bottom:4px;color:var(--ink-soft);">Postcode</span>
          <div class="ad-input a103-inp" style="margin-bottom:8px;">
            <span class="ad-anim-swap-a">9410</span>
            <span class="ad-anim-swap-b" style="position:absolute;left:24px;color:var(--ink);">94107</span>
          </div>
          <div style="position:relative;min-height:18px;font-family:var(--font-mono);font-size:10px;">
            <span class="a103-msg-err" style="color:#ff8e99;display:block;">⚠ Enter 5 digits, like 94107</span>
            <span class="a103-msg-ok" style="color:var(--prism-lime);">✓ Valid postcode</span>
          </div>
        </div>`;
      break;

    case 'R2.08':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Address autocomplete</span><span style="color:var(--prism-cyan)">Combobox</span></div>
          <div class="ad-input" style="margin-bottom:6px;"><span class="ad-anim-type-sm" style="max-width:14ch;">548 Market St</span><span class="ad-caret"></span></div>
          <div class="a208-drop" style="padding:8px 10px;border-radius:6px;border:1px solid rgba(57,213,255,0.4);background:#020305;font-family:var(--font-mono);font-size:10px;display:flex;flex-direction:column;gap:4px;">
            <span style="color:var(--ink);">548 Market St · San Francisco, CA 94104</span>
            <span style="color:var(--ink-muted);">Enter address manually</span>
          </div>
        </div>`;
      break;

    case 'R2.09':
      root.innerHTML = `
        <div class="ad-frame ad-anim-pulse-cyan">
          <div class="ad-mini-top"><span>Smart defaults</span><span style="color:var(--prism-lime)">Ethical</span></div>
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;margin-bottom:6px;"><span>Currency</span><span class="ad-pill ad-pill--cyan" style="height:22px;font-size:9px;">USD (edit)</span></div>
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;margin-bottom:6px;"><span>Billing = Shipping</span><span style="color:var(--prism-lime);">✓</span></div>
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;color:var(--ink-muted);"><span>Marketing promos</span><span>☐ Off</span></div>
        </div>`;
      break;

    case 'R2.10':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Recently viewed rail</span><span style="color:var(--prism-cyan)">localStorage</span></div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
            <div class="a210-new" style="padding:10px 8px;border-radius:6px;border:1px solid var(--prism-cyan);background:rgba(57,213,255,0.1);font-family:var(--font-mono);font-size:10px;">R4.04<br><span style="color:var(--ink-muted)">New</span></div>
            <div style="padding:10px 8px;border-radius:6px;border:1px solid var(--line);font-family:var(--font-mono);font-size:10px;">R1.01<br><span style="color:var(--ink-muted)">CTA</span></div>
            <div style="padding:10px 8px;border-radius:6px;border:1px solid var(--line);font-family:var(--font-mono);font-size:10px;">R3.08<br><span style="color:var(--ink-muted)">404</span></div>
          </div>
        </div>`;
      break;

    // ── PART 3: 20-POINT PRE-LAUNCH FIXLIST ───────────────────────────────
    case 'R3.01':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>320px zero overflow</span><span style="color:var(--prism-lime)">Pass</span></div>
          <div class="a301-vp">
            <div class="ad-line ad-line--full" style="margin-bottom:6px;background:rgba(92,255,141,0.4);"></div>
            <div class="ad-line ad-line--med"></div>
          </div>
          <div class="ad-tag" style="text-align:center;margin-top:8px;">scrollWidth &lt;= clientWidth</div>
        </div>`;
      break;

    case 'R3.02':
      root.innerHTML = `
        <div class="ad-frame" style="position:relative;">
          <div class="a302-scan"></div>
          <div class="ad-mini-top"><span>Link crawler</span><span style="color:var(--prism-cyan)">Scanning</span></div>
          <div style="display:flex;flex-direction:column;gap:6px;font-family:var(--font-mono);font-size:10px;">
            <div style="display:flex;justify-content:space-between;"><span>/catalog</span><span style="color:var(--prism-lime);">200 OK</span></div>
            <div style="display:flex;justify-content:space-between;"><span>/protocol</span><span style="color:var(--prism-lime);">200 OK</span></div>
            <div style="display:flex;justify-content:space-between;"><span>external ↗</span><span style="color:var(--prism-cyan);">noopener</span></div>
          </div>
        </div>`;
      break;

    case 'R3.03':
      root.innerHTML = `
        <div class="ad-frame" style="width:200px;min-height:132px;position:relative;">
          <div class="ad-mini-top"><span>craft</span><span class="ad-pill" style="height:20px;font-size:9px;padding:0 8px;">Menu</span></div>
          <div class="ad-line ad-line--full" style="margin-bottom:6px;"></div>
          <div class="ad-line ad-line--med"></div>
          <div class="a303-drawer">
            <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10px;"><span>NAV</span><span style="color:var(--prism-pink);">ESC ×</span></div>
            <div style="font-size:13px;">Catalog</div>
            <div style="font-size:13px;color:var(--ink-muted);">Protocol</div>
            <div style="font-size:13px;color:var(--ink-muted);">Checklist</div>
          </div>
        </div>`;
      break;

    case 'R3.04':
      root.innerHTML = `
        <div class="ad-frame" style="text-align:center;">
          <div class="ad-mini-top"><span>Complete icon kit</span><span style="color:var(--prism-lime)">0 404s</span></div>
          <div style="display:flex;justify-content:center;align-items:flex-end;gap:14px;padding-block:6px;">
            <div class="a304-tile"><img src="/assets/favicon-32.png" width="18" height="18" alt="" style="margin-inline:auto;border-radius:4px;"><div class="ad-tag" style="margin-top:4px;">16</div></div>
            <div class="a304-tile"><img src="/assets/favicon-32.png" width="28" height="28" alt="" style="margin-inline:auto;border-radius:5px;"><div class="ad-tag" style="margin-top:4px;">32</div></div>
            <div class="a304-tile"><img src="/assets/apple-touch-icon.png" width="42" height="42" alt="" style="margin-inline:auto;border-radius:8px;border:1px solid var(--line);"><div class="ad-tag" style="margin-top:4px;">180</div></div>
            <div class="a304-tile"><img src="/favicon.svg" width="38" height="38" alt="" style="margin-inline:auto;border-radius:8px;"><div class="ad-tag" style="margin-top:4px;">SVG</div></div>
          </div>
        </div>`;
      break;

    case 'R3.05':
      root.innerHTML = `
        <div class="ad-frame ad-anim-pulse-cyan">
          <div class="ad-mini-top"><span>Unique route titles</span><span style="color:var(--prism-cyan)">54 chars</span></div>
          <div style="position:relative;min-height:24px;margin-bottom:6px;font-family:var(--font-mono);font-size:12px;">
            <span class="ad-anim-swap-a" style="color:var(--accent-danger);display:block;">Untitled — /rule/1</span>
            <span class="ad-anim-swap-b" style="position:absolute;inset:0;color:#8ee7ff;">Tab pill glide — UI Craft</span>
          </div>
          <div class="ad-tag">Distinct title in tab, search &amp; share card</div>
        </div>`;
      break;

    case 'R3.06':
      root.innerHTML = `
        <div class="ad-frame ad-anim-pulse-lime">
          <div class="ad-mini-top"><span>Open Graph preview</span><span style="color:var(--prism-lime)">1200×630</span></div>
          <div style="display:flex;gap:10px;align-items:center;">
            <div style="width:66px;height:46px;border-radius:6px;background:linear-gradient(135deg,#2a67ee,#7a3cf0);border:1px solid rgba(42,38,34,0.2);flex-shrink:0;"></div>
            <div>
              <div style="font-size:12px;color:#2a2622;font-weight:700;margin-bottom:2px;">UI Craft Prompt Pack</div>
              <div class="ad-tag" style="font-size:9px;">og:title · og:image · canonical</div>
            </div>
          </div>
        </div>`;
      break;

    case 'R3.07':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Footer link audit</span><span style="color:var(--prism-lime)">0 dead #</span></div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding-block:8px;">
            <span class="ad-pill ad-pill--lime ad-anim-slide-up">Catalog ✓</span>
            <span class="ad-pill ad-pill--lime ad-anim-slide-up" style="animation-delay:0.15s;">Protocol ✓</span>
            <span class="ad-pill ad-pill--lime ad-anim-slide-up" style="animation-delay:0.3s;">Checklist ✓</span>
          </div>
        </div>`;
      break;

    case 'R3.08':
      root.innerHTML = `
        <div class="ad-frame ad-anim-pulse-cyan" style="text-align:center;">
          <div class="ad-mini-top"><span>/missing-route</span><span style="color:var(--prism-pink);">HTTP 404</span></div>
          <div style="font-family:var(--font-mono);font-size:40px;line-height:1;color:transparent;-webkit-text-stroke:1.5px #2a2622;margin-bottom:6px;">404</div>
          <div class="ad-tag" style="margin-bottom:8px;">Search + recovery links included</div>
          <span class="ad-pill ad-pill--white" style="height:26px;">Browse all 50</span>
        </div>`;
      break;

    case 'R3.09':
      root.innerHTML = `
        <div class="ad-frame" style="text-align:center;">
          <div class="ad-mini-top"><span>Dynamic copyright</span><span style="color:var(--prism-cyan)">Auto-roll</span></div>
          <div class="ad-anim-flip" style="font-family:var(--font-mono);font-size:26px;color:var(--ink);padding-block:8px;">
            © ${new Date().getFullYear()}
          </div>
          <div class="ad-tag" style="color:var(--prism-lime);">new Date().getFullYear()</div>
        </div>`;
      break;

    case 'R3.10':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>AVIF / WebP weight</span><span style="color:var(--prism-lime)">-96% size</span></div>
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;margin-bottom:6px;">
            <span style="color:var(--ink-muted)">2.4 MB PNG</span>
            <span style="color:var(--prism-lime);">84 KB WebP</span>
          </div>
          <div style="height:10px;border-radius:999px;background:rgba(255,255,255,0.1);overflow:hidden;">
            <div class="a310-bar"></div>
          </div>
          <div class="ad-tag" style="margin-top:8px;">width/height reserved · CLS 0.00</div>
        </div>`;
      break;

    case 'R3.11':
      root.innerHTML = `
        <div class="ad-frame" style="text-align:center;">
          <div class="ad-mini-top"><span>Semantic buttons</span><span style="color:var(--prism-lime)">0 errors</span></div>
          <div style="display:flex;justify-content:center;gap:10px;padding-block:10px;">
            <span class="ad-pill ad-pill--white ad-anim-ripple">&lt;button&gt;</span>
            <span class="ad-pill ad-pill--cyan">&lt;a href&gt;</span>
          </div>
          <div class="ad-tag">Enter &amp; Space activate cleanly</div>
        </div>`;
      break;

    case 'R3.12':
      root.innerHTML = `
        <div class="ad-frame" style="text-align:center;">
          <div class="ad-mini-top"><span>Live success feedback</span><span style="color:var(--prism-lime)">role=status</span></div>
          <span class="ad-pill ad-pill--white" style="margin-bottom:10px;">Save rule</span>
          <div class="ad-toast a312-toast">✓ Added to custom prompt pack</div>
        </div>`;
      break;

    case 'R3.13':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Recoverable errors</span><span style="color:var(--prism-pink)">role=alert</span></div>
          <div style="position:relative;min-height:46px;">
            <div class="ad-anim-swap-a" style="font-family:var(--font-mono);font-size:10px;color:#ff8e99;text-decoration:line-through;">TypeError: Failed to fetch at line 42</div>
            <div class="ad-anim-swap-b" style="position:absolute;inset:0;display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:6px;border:1px solid rgba(255,107,122,0.4);background:rgba(255,107,122,0.08);font-size:11px;">
              <span>Draft saved. Offline.</span>
              <span class="ad-pill" style="height:24px;font-size:9px;">Retry</span>
            </div>
          </div>
        </div>`;
      break;

    case 'R3.14':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Placeholder scrub</span><span style="color:var(--prism-lime)">Real copy</span></div>
          <div style="position:relative;min-height:36px;font-size:13px;">
            <div class="ad-anim-swap-a" style="color:var(--accent-danger);text-decoration:line-through;">Lorem ipsum · Your Company</div>
            <div class="ad-anim-swap-b" style="position:absolute;inset:0;color:var(--ink);">UI Craft Prompt Pack · 50 verified rules</div>
          </div>
        </div>`;
      break;

    case 'R3.15':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>Nav parity</span><span style="color:var(--prism-cyan)">Desktop = Mobile</span></div>
          <div style="display:flex;justify-content:center;gap:8px;padding-block:8px;">
            <span class="ad-pill ad-pill--white" style="height:26px;">Strand</span>
            <span class="ad-pill" style="height:26px;">Gallery</span>
            <span class="ad-pill" style="height:26px;">Protocol</span>
          </div>
          <div class="ad-tag" style="text-align:center;">Duplicate &amp; unused links pruned</div>
        </div>`;
      break;

    case 'R3.16':
      root.innerHTML = `
        <div class="ad-frame" style="text-align:center;">
          <div class="ad-mini-top"><span>No iOS input zoom</span><span style="color:var(--prism-lime)">16px floor</span></div>
          <div class="ad-input ad-anim-zoom" style="justify-content:center;margin-bottom:8px;">font-size: 16px ✓</div>
          <div class="ad-tag">100dvw / 100dvh safe overlays</div>
        </div>`;
      break;

    case 'R3.17':
      root.innerHTML = `
        <div class="ad-frame" style="text-align:center;padding-block:22px;">
          <div class="a317-ring">
            <img src="/favicon.svg" width="22" height="22" alt="">
            <span style="font-size:16px;font-weight:500;">craft</span>
            <span class="ad-tag" style="color:var(--prism-cyan);">44px hit</span>
          </div>
        </div>`;
      break;

    case 'R3.18':
      root.innerHTML = `
        <div class="ad-frame" style="text-align:center;padding-block:18px;">
          <div class="ad-mini-top"><span>Clickable tel: link</span><span style="color:var(--prism-cyan)">E.164</span></div>
          <span class="ad-pill ad-pill--cyan ad-anim-ripple" style="height:34px;">tel:+1XXXXXXXXXX</span>
          <div class="ad-tag" style="margin-top:10px;">Opens mobile dialer · copyable</div>
        </div>`;
      break;

    case 'R3.19':
      root.innerHTML = `
        <div class="ad-frame" style="text-align:center;">
          <div class="ad-mini-top"><span>Clickable mailto: + copy</span><span style="color:var(--prism-lime)">Ready</span></div>
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;padding-block:10px;">
            <span style="font-family:var(--font-mono);font-size:12px;color:var(--prism-cyan);">hello@uicraft.build</span>
            <span class="ad-pill ad-pill--lime ad-anim-slide-up" style="height:24px;font-size:9px;">COPIED ✓</span>
          </div>
        </div>`;
      break;

    case 'R3.20':
      root.innerHTML = `
        <div class="ad-frame">
          <div class="ad-mini-top"><span>All viewports verified</span><span style="color:var(--prism-lime)">LH ≥ 90</span></div>
          <div style="display:flex;align-items:flex-end;justify-content:center;gap:10px;padding-top:6px;">
            <div class="a320-box" style="width:36px;height:58px;"><span>320</span><span style="color:var(--prism-lime);">✓</span></div>
            <div class="a320-box" style="width:44px;height:66px;"><span>390</span><span style="color:var(--prism-lime);">✓</span></div>
            <div class="a320-box" style="width:62px;height:74px;"><span>768</span><span style="color:var(--prism-lime);">✓</span></div>
            <div class="a320-box" style="width:88px;height:60px;"><span>1280</span><span style="color:var(--prism-lime);">✓</span></div>
          </div>
        </div>`;
      break;

    // ── PART 4: LIVE AUTO-PLAYING + INTERACTIVE MOTION SHOWCASE ────────────
    case 'R4.01': {
      root.innerHTML = `
        <button type="button" role="switch" aria-checked="false" aria-label="Toggle squash demo" class="a401-track is-auto">
          <span class="a401-knob"></span>
        </button>
        <span class="ad-tag" data-lbl>Auto-playing · click to toggle</span>`;
      const sw = root.querySelector('[role="switch"]');
      const lbl = root.querySelector('[data-lbl]');
      sw.addEventListener('click', () => {
        sw.classList.remove('is-auto');
        const on = sw.classList.toggle('is-on');
        sw.setAttribute('aria-checked', String(on));
        lbl.textContent = on ? 'ON · settled round' : 'OFF · settled round';
      });
      break;
    }

    case 'R4.02': {
      root.innerHTML = `
        <button type="button" class="a402-btn is-auto" data-h>
          <span class="a402-fill"></span>
          <span style="position:relative;z-index:1;" data-t>Hold to delete</span>
        </button>
        <span class="ad-tag">Release early → drains back</span>`;
      const btn = root.querySelector('[data-h]');
      const txt = root.querySelector('[data-t]');
      let holdTimer = null;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        btn.classList.remove('is-auto');
        btn.style.setProperty('--hp', '1');
        btn.querySelector('.a402-fill').style.transition = 'transform 700ms linear';
        txt.textContent = 'Holding…';
        holdTimer = setTimeout(() => { txt.textContent = 'Deleted ✓'; }, 700);
      });
      const cancel = () => {
        clearTimeout(holdTimer);
        btn.querySelector('.a402-fill').style.transition = 'transform 220ms ease-out';
        btn.style.setProperty('--hp', '0');
        setTimeout(() => { txt.textContent = 'Hold to delete'; }, 240);
      };
      btn.addEventListener('pointerup', cancel);
      btn.addEventListener('pointerleave', cancel);
      btn.addEventListener('pointercancel', cancel);
      break;
    }

    case 'R4.03': {
      root.innerHTML = `
        <div class="a403-zone is-auto" data-z>
          <span class="ad-cursor a403-cur"></span>
          <button type="button" class="a403-btn" data-b><span class="a403-lbl">Magnetic CTA</span></button>
        </div>
        <span class="ad-tag">Auto orbit · move cursor over zone</span>`;
      const zone = root.querySelector('[data-z]');
      const btn = root.querySelector('[data-b]');
      const lbl = root.querySelector('.a403-lbl');
      zone.addEventListener('pointermove', (e) => {
        if (reducedMotion()) return;
        zone.classList.remove('is-auto');
        const r = btn.getBoundingClientRect();
        const dx = Math.max(-10, Math.min(10, (e.clientX - (r.left + r.width / 2)) * 0.25));
        const dy = Math.max(-8, Math.min(8, (e.clientY - (r.top + r.height / 2)) * 0.25));
        btn.style.transform = `translate3d(${dx}px,${dy}px,0)`;
        lbl.style.transform = `translate3d(${dx * 0.7}px,${dy * 0.7}px,0) rotate(${dx * 0.2}deg)`;
      });
      zone.addEventListener('pointerleave', () => {
        btn.style.transform = '';
        lbl.style.transform = '';
        zone.classList.add('is-auto');
      });
      break;
    }

    case 'R4.04': {
      root.innerHTML = `
        <div class="a404-track" role="tablist" aria-label="Tab pill glide demo">
          <span class="a404-pill" aria-hidden="true"></span>
          <button type="button" role="tab" class="a404-tab" aria-selected="true">Day</button>
          <button type="button" role="tab" class="a404-tab" aria-selected="false">Week</button>
          <button type="button" role="tab" class="a404-tab" aria-selected="false">All year</button>
        </div>
        <span class="ad-tag">Front edge leads · back edge catches up</span>`;
      const track = root.querySelector('.a404-track');
      const pill = root.querySelector('.a404-pill');
      const tabs = [...root.querySelectorAll('.a404-tab')];
      let idx = 0;
      let curL = 0;
      let auto = true;

      const move = (target, instant = false) => {
        const tr = track.getBoundingClientRect();
        const r = target.getBoundingClientRect();
        if (!tr.width) return;
        const left = r.left - tr.left;
        const right = left >= curL;
        curL = left;
        pill.style.transition = instant || reducedMotion()
          ? 'none'
          : right
            ? 'left 300ms 80ms cubic-bezier(0.22,1,0.36,1), width 240ms cubic-bezier(0.22,1,0.36,1)'
            : 'left 230ms cubic-bezier(0.22,1,0.36,1), width 300ms 80ms cubic-bezier(0.22,1,0.36,1)';
        pill.style.left = `${left}px`;
        pill.style.width = `${r.width}px`;
      };
      requestAnimationFrame(() => move(tabs[0], true));
      const iv = setInterval(() => {
        if (!root.isConnected) { clearInterval(iv); return; }
        if (!auto || reducedMotion()) return;
        idx = (idx + 1) % tabs.length;
        tabs.forEach((t, i) => t.setAttribute('aria-selected', String(i === idx)));
        move(tabs[idx], false);
      }, 1500);
      tabs.forEach((t, i) => t.addEventListener('click', () => {
        auto = false;
        idx = i;
        tabs.forEach((x) => x.setAttribute('aria-selected', String(x === t)));
        move(t, false);
      }));
      break;
    }

    case 'R4.05':
      root.innerHTML = `
        <div class="a405-box">
          <div class="a405-row"><span class="a405-shim"></span><span class="a405-txt"><strong>UI Craft Pack</strong> · 50 designs</span></div>
          <div class="a405-row"><span class="a405-shim" style="animation-delay:0.08s"></span><span class="a405-txt" style="color:var(--ink-body);">Shimmer becomes the reveal</span></div>
          <div class="a405-row" style="width:72%;"><span class="a405-shim" style="animation-delay:0.16s"></span><span class="a405-txt" style="color:var(--prism-cyan);">Zero CLS · 180–260ms</span></div>
        </div>`;
      break;

    case 'R4.06':
      root.innerHTML = `
        <button type="button" class="a406-btn is-auto">
          <span class="a406-fill"></span>
          <span style="position:relative;z-index:1;">Generating spec…</span>
        </button>
        <span class="ad-tag">Button becomes the progress bar</span>`;
      break;

    case 'R4.07':
      root.innerHTML = `
        <div class="a407-stage">
          <span class="ad-pill">Left ▾</span>
          <span class="ad-pill">Right ▾</span>
          <div class="a407-pop a407-pop--l"><span>Copy prompt</span><span>Add to pack</span></div>
          <div class="a407-pop a407-pop--r"><span>View spec</span><span>Mark done</span></div>
        </div>
        <span class="ad-tag">Blooms from exact trigger corner</span>`;
      break;

    case 'R4.08':
      root.innerHTML = `
        <div class="a408-box">
          <span style="font-size:15px;flex-shrink:0;">⌕</span>
          <span class="a408-q">motion transitions…</span>
        </div>
        <span class="ad-tag">Icon unrolls into search input</span>`;
      break;

    case 'R4.09':
      root.innerHTML = `
        <div class="a409-bubble is-auto">⇄ Drag or watch swing</div>
        <span class="ad-tag">±12° velocity-proportional tilt</span>`;
      break;

    case 'R4.10': {
      const cid = uid('hclip');
      root.innerHTML = `
        <button type="button" class="a410-btn is-auto" aria-pressed="false">
          <svg class="a410-svg" viewBox="0 0 24 24" aria-hidden="true">
            <defs><clipPath id="${cid}"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></clipPath></defs>
            <circle class="a410-d1" cx="6" cy="5" r="1.5" fill="#ff4fa3"/>
            <circle class="a410-d2" cx="18" cy="5" r="1.5" fill="#ff4fa3"/>
            <g clip-path="url(#${cid})"><rect class="a410-wave" x="-6" y="0" width="36" height="28" fill="#ff4fa3"/></g>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="1.6"/>
          </svg>
          <span data-cnt>128</span>
        </button>
        <span class="ad-tag">Fills like glass, sloshes &amp; settles</span>`;
      const btn = root.querySelector('button');
      const cnt = root.querySelector('[data-cnt]');
      let n = 128;
      btn.addEventListener('click', () => {
        btn.classList.remove('is-auto');
        const on = btn.classList.toggle('is-liked');
        btn.setAttribute('aria-pressed', String(on));
        n += on ? 1 : -1;
        cnt.textContent = String(n);
      });
      break;
    }

    default:
      root.innerHTML = `<div class="ad-frame"><span class="ad-tag">${id}</span> · ${rule.title}</div>`;
  }

  return root;
}
