// Part 2: Conversion & e-commerce UX (R2.01–R2.10) — Reel @theecommguy · 13 Dec 2026
export const PART2_RULES = [
  {
    id: 'R2.01',
    part: 2,
    priority: 'P0',
    category: 'REACH',
    title: 'Sticky action bar',
    summary:
      'Keep the main purchase action and current price visible in a sticky bar while scrolling, especially on mobile.',
    rule: 'Keep the main purchase action and its price visible in a sticky bar while the user scrolls product, cart and landing pages — especially on mobile.',
    implement: [
      'Mobile: sticky bottom bar with the current price/total and the primary CTA. Desktop: a sticky buy-box in the product layout or a persistent cart action in the header.',
      'Add env(safe-area-inset-bottom) padding and equal page padding so the bar never covers fields, consent text or the footer.',
      'Show one bar at a time; hide it when it duplicates a CTA already on screen or when the on-screen keyboard is open.',
    ],
    verify: [
      'The purchase CTA is reachable at any scroll depth on product and cart pages.',
      'The bar never covers content; the price in it updates with the current selection.',
      'Touch targets are ≥ 44px and the bar works with keyboard and screen readers.',
    ],
    tags: ['sticky', 'bar', 'mobile', 'price', 'cart', 'cta', 'ecommerce'],
  },
  {
    id: 'R2.02',
    part: 2,
    priority: 'P1',
    category: 'HIERARCHY',
    title: 'One primary button',
    summary:
      'Give each screen exactly one visually dominant primary action; make everything else secondary or tertiary.',
    rule: 'Each screen has exactly one visually dominant primary action. Everything else is secondary (outline/text) or tertiary (link).',
    implement: [
      'Audit every view for filled buttons: keep only the conversion action filled in the brand colour.',
      '“Add to cart” vs “Buy now”: pick one primary, style the other as secondary. Never two equally bright filled buttons side by side.',
      'DOM order follows visual order; secondary actions never get the primary colour on hover/focus.',
    ],
    verify: [
      'The squint test shows one clear action per view.',
      'Secondary actions are visibly quieter; focus order is logical and follows the layout.',
    ],
    tags: ['primary', 'button', 'hierarchy', 'cta', 'squint test', 'conversion'],
  },
  {
    id: 'R2.03',
    part: 2,
    priority: 'P0',
    category: 'TRUST',
    title: 'Total price upfront',
    summary:
      'Show the true all-in total (item + shipping + tax + fees) early, with zero surprise fees at the final step.',
    rule: 'Show the true total (item + shipping + tax + fees) as early as possible, and never introduce new fees at the final step.',
    implement: [
      'Show “Total” with a breakdown (subtotal, delivery, tax) on the product page, in the cart and on every checkout step — before payment details.',
      'Estimate by location where needed; show free-shipping thresholds and progress; disclose recurring charges for subscriptions.',
      'The number shown early must equal the final charge exactly.',
    ],
    verify: [
      'The all-in total is visible before the payment step; line items explain it.',
      'The final page adds no new fees; changing shipping updates the total immediately.',
    ],
    tags: ['price', 'total', 'shipping', 'tax', 'checkout', 'trust', 'transparent'],
  },
  {
    id: 'R2.04',
    part: 2,
    priority: 'P1',
    category: 'CONFIDENCE',
    title: 'Live preview',
    summary:
      'Whenever an option changes the outcome, update the visual result immediately next to the controls.',
    rule: 'Whenever a choice changes the outcome (colour, size, engraving, plan, template, upload), show the result immediately next to the controls — before checkout.',
    implement: [
      'Update the preview optimistically on every change; use a lightweight image/thumbnail or canvas, and reserve its dimensions so nothing jumps.',
      'Show a small placeholder/spinner while the preview renders; persist the preview state across steps and on Back.',
      'The preview must match the final product or selection exactly.',
    ],
    verify: [
      'Changing an option updates the preview in under ~100ms with no layout shift.',
      'The preview is accurate and persists through the flow; controls are keyboard-operable.',
    ],
    tags: ['preview', 'swatch', 'live', 'product', 'customizer', 'optimistic'],
  },
  {
    id: 'R2.05',
    part: 2,
    priority: 'P1',
    category: 'RECOVERY',
    title: 'Forgiving search',
    summary:
      'Handle typos, plurals, partial words and synonyms — and always return helpful results or recovery suggestions.',
    rule: 'Search should assume typos, plurals, partial words and synonyms — and still return something useful.',
    implement: [
      'Use fuzzy/trigram matching, stemming, synonyms/aliases and prefix matching; debounce input ~150–200ms.',
      'As-you-type suggestions with keyboard navigation; offer “Did you mean…?”; keep the query visible with a clear button.',
      'Zero results must never dead-end: show popular products, categories and spelling tips (see R1.08).',
    ],
    verify: [
      '“choclate” finds “Chocolate”; “choc” shows suggestions; partial words return results.',
      'No query produces a dead end; result counts are announced to assistive tech.',
    ],
    tags: ['search', 'fuzzy', 'typo', 'trigram', 'synonym', 'autocomplete'],
  },
  {
    id: 'R2.06',
    part: 2,
    priority: 'P1',
    category: 'CLARITY',
    title: 'Icons need labels',
    summary:
      'Pair meaningful icons with visible text labels; give icon-only controls both an accessible name and tooltip.',
    rule: 'Any icon that carries meaning gets a visible text label. Icon-only buttons get an accessible name plus a tooltip.',
    implement: [
      'Label navigation items (icon + text), payment and trust badges, social links and footer links.',
      'Icon-only controls (menu, close, cart count, search) get aria-label and a tooltip; decorative icons get aria-hidden="true".',
      'Never put essential information only in a hover tooltip.',
    ],
    verify: [
      'Primary navigation is fully labeled; every icon-only button has an accessible name.',
      'No meaning is carried by an unlabeled icon; tooltips add convenience, not information.',
    ],
    tags: ['icons', 'labels', 'aria-label', 'tooltip', 'clarity', 'accessibility'],
  },
  {
    id: 'R2.07',
    part: 2,
    priority: 'P1',
    category: 'VALIDATION',
    title: 'Inline validation',
    summary:
      'Validate each field next to itself on blur (and live once invalid), never dumping a wall of errors on submit.',
    rule: 'Validate each field next to the field itself, before submit, at the right moment — not as a wall of errors after submission.',
    implement: [
      'Validate on blur; once a field has an error, re-validate as the user fixes it. On submit, show all errors and focus the first invalid field.',
      'Messages are specific (“Enter a valid email, like name@example.com”) and never clear what the user typed.',
      'Don’t show errors before the user has finished typing; optional success cues for tricky formats.',
    ],
    verify: [
      'A typo is flagged when leaving the field, with the message attached to that field.',
      'Errors clear as they are fixed; submit is only blocked by real errors; announcements are polite.',
    ],
    tags: ['inline', 'validation', 'blur', 'form', 'email', 'error'],
  },
  {
    id: 'R2.08',
    part: 2,
    priority: 'P1',
    category: 'FRICTION',
    title: 'Address autocomplete',
    summary:
      'Offer structured address autocomplete filling city, state, postcode and country — with manual entry always open.',
    rule: 'Address entry offers autocomplete suggestions and fills city, state, postcode and country — with manual entry always available.',
    implement: [
      'Use a places/address service (Google Places, Mapbox, Loqate) or a country postal lookup; trigger after 3+ characters.',
      'Keyboard-navigable listbox (role="combobox"); selecting a suggestion fills structured fields; keep a visible “Enter address manually” path.',
      'Separate apartment/suite/unit into its own field; validate postcode format per country; don’t block PO boxes, rural routes or new builds.',
    ],
    verify: [
      'Suggestions appear after 3 characters, fill the fields, and work with keyboard and touch.',
      'Manual entry always works; uncommon addresses are accepted; errors are specific.',
    ],
    tags: ['address', 'autocomplete', 'combobox', 'checkout', 'postcode', 'shipping'],
  },
  {
    id: 'R2.09',
    part: 2,
    priority: 'P1',
    category: 'FRICTION',
    title: 'Smart defaults',
    summary:
      'Pre-fill inferable fields visibly and editably — never pre-checking marketing consent or paid extras.',
    rule: 'Pre-fill what you can reasonably infer — country, currency, shipping, billing = shipping, saved address/payment, quantity 1 — and make every default visible and editable.',
    implement: [
      'Detect country/locale for currency, tax and shipping; remember a returning user’s address and preferred delivery option.',
      'Default billing to shipping; pre-select the recommended shipping option but keep all options visible.',
      'No pre-checked marketing consent, paid extras or donations; stored preferences always win over guesses.',
    ],
    verify: [
      'A typical buyer can finish without changing a default; every default is labeled and editable.',
      'Nothing that costs money or opts into marketing is selected without an explicit choice.',
    ],
    tags: ['defaults', 'checkout', 'friction', 'locale', 'billing', 'consent'],
  },
  {
    id: 'R2.10',
    part: 2,
    priority: 'P1',
    category: 'CONTINUITY',
    title: 'Recently viewed',
    summary:
      'Show a deduped “Recently viewed” row on home, product, cart and empty-search pages (never on checkout).',
    rule: 'Show a “Recently viewed” row on home, product, cart and empty-search pages so people can pick up where they left off.',
    implement: [
      'Store product IDs in localStorage (or server-side when logged in); most recent first, deduped, capped at 4–8 items.',
      'Reserve the row’s height (or render server-side) to avoid CLS; exclude the current product; include a clear/opt-out.',
      'Don’t show it on checkout or where it distracts from the task; hide the section when empty.',
    ],
    verify: [
      'Viewed items appear after browsing and persist across sessions; links work and are accurate.',
      'No layout shift, no empty row, and it stays off checkout.',
    ],
    tags: ['recently viewed', 'localStorage', 'continuity', 'merchandising', 'history'],
  },
];
