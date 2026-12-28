// Metadata, Operating Protocol, Activation & Follow-up Prompts, Stack Reference & Sources
// Compiled verbatim from UI Craft Prompt Pack v1.0 (24 Dec 2026)

export const PACK_META = {
  name: 'UI Craft Prompt Pack',
  shortName: 'craft',
  version: 'v1.0',
  compiled: '24 Dec 2026',
  totalRules: 50,
  email: 'hello@uicraft.build',
  tagline: 'Fifty interface rules distilled from four design reels — turned into copy-ready specs your coding agent can audit, implement and verify on any web project.',
};

export const PARTS = [
  {
    id: 1,
    code: '01',
    slug: 'part-1',
    title: 'Layout, forms & flow',
    shortTitle: 'Flow',
    count: 10,
    range: 'R1.01–R1.10',
    creator: '@theecommguy',
    date: '29 Nov 2026',
    dotClass: 'part-dot--1',
    color: '#39d5ff',
    description:
      'Ten layout and form rules from the reel — where the primary action lives, how inputs are labelled, how errors speak, and how a flow keeps its bearings.',
    tags: ['FORM LABELS', 'VALIDATION', 'EMPTY STATES', 'SCROLL', 'TYPOGRAPHY', 'STATES'],
  },
  {
    id: 2,
    code: '02',
    slug: 'part-2',
    title: 'Conversion & e-commerce UX',
    shortTitle: 'Conversion',
    count: 10,
    range: 'R2.01–R2.10',
    creator: '@theecommguy',
    date: '13 Dec 2026',
    dotClass: 'part-dot--2',
    color: '#ffb84d',
    description:
      'Ten conversion-focused rules for product, cart and checkout flows — keeping the purchase action within reach, removing surprise costs, and designing recovery paths.',
    tags: ['PRODUCT PAGE', 'CART', 'CHECKOUT', 'SEARCH', 'FORMS', 'MERCHANDISING'],
  },
  {
    id: 3,
    code: '03',
    slug: 'part-3',
    title: 'The 20-point pre-launch fixlist',
    shortTitle: 'Fixlist',
    count: 20,
    range: 'R3.01–R3.20',
    creator: '@krishanu.builds',
    date: '11 Oct 2026',
    dotClass: 'part-dot--3',
    color: '#ff4fa3',
    description:
      'A fixlist for any vibecoded or AI-built site: the unglamorous defects that make a working site feel unfinished — dead links, broken buttons, missing metadata, mobile overflow.',
    tags: ['LINKS', 'NAVIGATION', 'SEO', 'CONTENT', 'MOBILE', 'PERFORMANCE', 'ACCESSIBILITY'],
  },
  {
    id: 4,
    code: '04',
    slug: 'part-4',
    title: 'High-craft motion transitions',
    shortTitle: 'Motion',
    count: 10,
    range: 'R4.01–R4.10',
    creator: '@theecommguy',
    date: '15 Dec 2026',
    dotClass: 'part-dot--4',
    color: '#5cff8d',
    description:
      'Ten signature transitions from the reel. Follow the motion baseline: pick 2–4 per product, never all ten at once, and always respect prefers-reduced-motion.',
    tags: ['MICRO-INTERACTIONS', 'SPRINGS', 'REDUCED MOTION', 'TABS', 'OVERLAYS', 'DRAG'],
  },
];

export const ACTIVATION_PROMPT = `Read the attached UI Craft Prompt Pack in full — it is the spec for this task.
Audit this project against all 50 rules, implement every applicable rule in the
existing stack, verify each one in a real browser (mobile + desktop + keyboard
+ reduced motion), and finish with the completion report from the pack.
Rules marked N/A need a one-line reason. Start now: audit first, then ship.`;

export const WORKFLOW_STEPS = [
  {
    step: 'STEP 1',
    title: 'Audit',
    body: 'Identify the stack and map routes, templates and states. Check every rule (R1.01 → R4.10) and note current status with file paths. Do not edit yet.',
  },
  {
    step: 'STEP 2',
    title: 'Plan',
    body: 'Group findings into one change set per rule. Decide shared primitives: Field component, flow layout, sticky CTA, toast/live region, motion utilities. Flag any N/A rule with a reason.',
  },
  {
    step: 'STEP 3',
    title: 'Implement',
    body: 'Do all P0 rules, then P1, then P2. Use existing tokens and patterns. Batch edits cleanly. Do not stop at a plan or a list of suggested changes.',
  },
  {
    step: 'STEP 4',
    title: 'Verify',
    body: 'Run the app. Check 320px, 360×800, 390×844, 768×1024 and 1280×800. Tab through flows, test prefers-reduced-motion, run build, typecheck, lint and tests. Any failure is unfinished work.',
  },
  {
    step: 'STEP 5',
    title: 'Report',
    body: 'Return the completion report: every rule Applied or N/A, with file paths, a one-line description, and the verification summary. No silent omissions.',
  },
];

export const PRIORITIES = [
  {
    id: 'P0',
    label: 'Blocking & broken',
    rules: 'R3.01–R3.20 · R2.01 · R2.03',
    color: '#ff4fa3',
    body: 'Broken links and buttons, horizontal scroll, mobile overflow, missing mobile menu, favicon, page titles and meta, 404 page, copyright year, sticky action bar, total price upfront.',
  },
  {
    id: 'P1',
    label: 'Clarity & trust',
    rules: 'R1.01–R1.10 · R2.02 · R2.04–R2.10',
    color: '#39d5ff',
    body: 'Labels above inputs, error and success messages, inline validation, disabled reasons, empty states, destructive-action separation, one primary button, smart defaults, forgiving search, icon labels, scroll restoration, readable line length, live preview, recently viewed.',
  },
  {
    id: 'P2',
    label: 'Craft & delight',
    rules: 'R4.01–R4.10',
    color: '#5cff8d',
    body: 'The ten motion transitions in Part 4 — only after P0 and P1 are complete and verified. Pick the 2–4 that fit the product; never deploy all ten at once.',
  },
];

export const GUARDRAILS = [
  'Preserve working behaviour, routes, data contracts, analytics events and brand identity.',
  'No fake urgency, hidden fees, pre-checked marketing or consent, or confirmshaming.',
  'Replace placeholder copy with real copy or remove it; never add lorem ipsum.',
  'Accessibility is not optional: keyboard paths and visible focus for every interaction.',
  'Motion never blocks input or ignores prefers-reduced-motion; reserve space to avoid layout shift.',
  'If a rule conflicts with the design system or a legal requirement, follow the system and note the exception.',
  'Make the smallest coherent change set that fully satisfies each rule.',
];

export const A11Y_BASELINE = [
  'Semantic HTML first: <button> for actions, <a href> for navigation, landmarks, ordered headings.',
  'Every input has a visible label tied by for/id; errors linked via aria-describedby + aria-invalid.',
  'Icon-only buttons get aria-label + tooltip; decorative icons get aria-hidden="true".',
  'Visible focus ring on every interactive element; never remove the outline without a replacement.',
  'Contrast ≥ 4.5:1 for body text, ≥ 3:1 for large text and UI boundaries; never colour alone for state.',
  'Touch targets ≥ 44×44px; no hover-only functionality.',
  'role="status" / role="alert" live regions for async success and error; aria-busy while loading.',
];

export const MOTION_BASELINE = [
  'Trigger motion from a state change; it must clarify, never decorate for its own sake.',
  'Timing: micro 120–200ms · standard 200–320ms · signature 400–700ms; ease-out in, ease-in out; overshoot ≤ 8%.',
  'Animate transform, opacity, clip-path, filter — not layout properties.',
  'Pointer effects only under @media (hover: hover) and (pointer: fine); touch gets tap states.',
  'prefers-reduced-motion: reduce → instant state change or ≤ 100ms fade; every function still works.',
  '60fps on a mid-range phone; clean up listeners; never block clicks, typing or scroll.',
  'Choose 2–4 signature moments per product from Part 4.',
];

export const FOLLOW_UP_PROMPTS = [
  {
    id: 'full-pack',
    title: 'Full pack · default',
    prompt:
      'Apply the attached UI Craft Prompt Pack to this project. Audit first, then implement every applicable rule and finish with the completion report from the pack.',
  },
  {
    id: 'audit-only',
    title: 'Audit only · no edits',
    prompt:
      'Using the attached UI Craft Prompt Pack, audit this project against all 50 rules only. Return a table: rule, status (pass / fail / N/A), evidence with file paths, and a fix plan. Do not edit files yet.',
  },
  {
    id: 'part-1-only',
    title: 'One part only',
    prompt:
      'Apply only Part 1 of the attached UI Craft Prompt Pack (R1.01–R1.10). Ignore the other parts. Verify in the browser and report using the pack’s report format.',
  },
  {
    id: 'launch-fix',
    title: 'Launch-fix pass only',
    prompt:
      'Apply Part 3 of the attached UI Craft Prompt Pack (the 20-point pre-launch fixlist: R3.01–R3.20). Fix and verify every item, then report.',
  },
  {
    id: 'motion-pass',
    title: 'Motion pass only',
    prompt:
      'Apply Part 4 of the attached UI Craft Prompt Pack (R4.01–R4.10). Choose the 2–4 transitions that fit this product, follow the motion baseline, and respect prefers-reduced-motion.',
  },
  {
    id: 'review-diff',
    title: 'Review my diff',
    prompt:
      'Review my current changes against the attached UI Craft Prompt Pack. List every rule that is violated (with file and line), then patch them using the pack’s report format.',
  },
];

export const STACK_REFERENCE = [
  {
    id: 'react-next',
    title: 'React / Next.js',
    body: 'Client components for interactive state; page metadata exports for titles and descriptions; next/link for the logo; usePathname for active nav and tabs; keep the shared CTA in one layout component.',
  },
  {
    id: 'tailwind',
    title: 'Tailwind / shadcn-style projects',
    body: 'Use existing spacing, colour and radius tokens instead of magic numbers; variants for hover, focus, selected and disabled; one filled primary per view; CSS or WAAPI motion before any motion library.',
  },
  {
    id: 'shopify',
    title: 'Shopify / Liquid',
    body: 'Shared snippets for the CTA bar and form fields; cart AJAX for the sticky bar and add-to-cart; page_title / page_description in the theme layout; upfront totals on cart and checkout steps.',
  },
  {
    id: 'plain',
    title: 'Plain HTML / CSS / JS',
    body: 'Progressive enhancement: native <dialog>, <progress>, the Popover API and View Transitions first; small modules for scroll restoration, validation and live regions; no framework needed.',
  },
];

export const SOURCES = [
  {
    part: 'Part 1',
    creator: 'theecommguy — 10 design tips for better UI/UX',
    url: 'https://www.instagram.com/reel/DgWIRkYtR2T/',
    date: '29 Nov 2026',
    type: 'Instagram reel',
    note: 'Ten on-screen cards read from the reel video: titles, before/after examples, and the reference CSS/HTML/JS snippets. Rendered into rule cards R1.01–R1.10.',
  },
  {
    part: 'Part 2',
    creator: 'theecommguy — 10 design tips for better UX and UI',
    url: 'https://www.instagram.com/reel/Dg5dwfkizu0/',
    date: '13 Dec 2026',
    type: 'Instagram reel',
    note: 'The numbered ten-item list is taken verbatim from the post caption. The rule explanations and implementation notes were written for this pack.',
  },
  {
    part: 'Part 3',
    creator: 'krishanu.builds — Your vibecoded site works. That doesn’t mean it’s finished.',
    url: 'https://www.instagram.com/reel/DeW9Oahg7Fl/',
    date: '11 Oct 2026',
    type: 'Instagram reel',
    note: 'The 20 fixes and their order are taken verbatim from the caption’s “Paste these into Claude” list. “What to do” and “Verify” notes were written for this pack.',
  },
  {
    part: 'Part 4',
    creator: 'theecommguy — 10 high-craft transitions AI won’t give you unless you ask for them',
    url: 'https://www.instagram.com/reel/Dg_YniKNg2k/',
    date: '15 Dec 2026',
    type: 'Instagram reel',
    note: 'The ten transition names and quotes are taken verbatim from the caption. Build notes and quality bars were written for this pack, with motion guardrails added.',
  },
];

// Forgiving search synonym / alias dictionary (R2.05)
export const SEARCH_SYNONYMS = {
  button: ['cta', 'primary', 'submit', 'disabled', 'progress', 'magnetic'],
  cta: ['button', 'sticky', 'primary', 'action', 'buy'],
  form: ['input', 'label', 'error', 'validation', 'address', 'autofill'],
  input: ['label', 'form', 'field', 'placeholder', 'email', 'zoom'],
  mobile: ['responsive', 'overflow', 'scroll', 'menu', '320px', 'ios', 'touch'],
  animation: ['motion', 'transition', 'spring', 'squash', 'glide', 'tilt', 'heart', 'shimmer'],
  motion: ['animation', 'transition', 'reduced', 'spring', 'hover'],
  error: ['validation', 'alert', 'failure', 'message', 'offline', 'retry'],
  toast: ['success', 'feedback', 'status', 'notification', 'live region'],
  seo: ['title', 'meta', 'og', 'description', 'favicon', '404'],
  price: ['total', 'cost', 'shipping', 'tax', 'checkout', 'cart', 'fee'],
  delete: ['destructive', 'remove', 'cancel', 'undo', 'hold', 'confirm'],
  chocolate: ['forgiving', 'search', 'fuzzy', 'typo'],
  loading: ['skeleton', 'shimmer', 'progress', 'pending', 'aria-busy'],
  menu: ['nav', 'navigation', 'mobile', 'popover', 'origin', 'drawer'],
  heart: ['like', 'liquid', 'favourite', 'favorite', 'bookmark'],
  a11y: ['accessibility', 'aria', 'screen reader', 'keyboard', 'focus', 'contrast', 'wcag'],
  grayscale: ['greyscale', 'selected', 'colour', 'color'],
  email: ['mailto', 'contact', 'validation'],
  phone: ['tel', 'call', 'dialer', 'e164'],
};
