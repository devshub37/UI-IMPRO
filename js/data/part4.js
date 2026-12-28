// Part 4: High-craft motion transitions (R4.01–R4.10) — Reel @theecommguy · 15 Dec 2026
export const PART4_RULES = [
  {
    id: 'R4.01',
    part: 4,
    priority: 'P2',
    category: 'TOGGLE',
    title: 'Toggle squash',
    reelQuote: 'The knob stretches as it slides, then lands round.',
    summary:
      'Real <button role="switch"> whose knob stretches scaleX(1.25) scaleY(0.85) mid-travel and settles perfectly round.',
    rule: 'Animate a toggle switch knob so it stretches gently mid-travel and settles back to 1×1 with ≤ 5% spring overshoot.',
    implement: [
      'Markup: a real switch — <button role="switch" aria-checked="true|false"> with a track and a knob.',
      'Animate the knob’s translate and scale together (~240–320ms): stretch to about scaleX(1.25) scaleY(0.85) mid-travel, then settle with a small spring overshoot (≤ 5%) and land at exactly 1×1.',
      'Track stays fixed; knob transform-origin centre; reduced motion → knob simply changes position.',
    ],
    verify: [
      'The knob stretches only while travelling and is perfectly round at rest.',
      'Space/Enter toggles, ARIA state updates, no layout shift, and the switch still reads clearly in greyscale.',
    ],
    tags: ['toggle', 'switch', 'squash', 'stretch', 'spring', 'motion', 'micro-interaction'],
  },
  {
    id: 'R4.02',
    part: 4,
    priority: 'P2',
    category: 'DESTRUCTIVE',
    title: 'Hold to confirm',
    reelQuote: 'Let go early and it drains back. Safer deletes.',
    summary:
      'Destructive button requiring a 600–800ms hold; early release drains back, keyboard and reduced-motion stay accessible.',
    rule: 'Replace accidental one-click deletes with a tactile press-and-hold fill bar/ring that drains back if released early.',
    implement: [
      'Use for destructive actions only: a button labelled “Hold to delete” (600–800ms hold). Fill a ring or bar in real time; releasing early reverses (“drains back”) quickly.',
      'Cancel on pointercancel / blur; fire the action once on completion, then disable and show success. Add touch-action: none; user-select: none on the control; a light navigator.vibrate?.(10) is optional.',
      'Keyboard and reduced-motion path: holding Space/Enter completes, or show a standard confirm dialog — never make the action unreachable without a pointer.',
    ],
    verify: [
      'A short click or tap never triggers the action; early release visibly drains back.',
      'A full hold fires exactly once; keyboard users have an equivalent path; reduced-motion users get a plain confirm step.',
    ],
    tags: ['hold', 'confirm', 'destructive', 'delete', 'press and hold', 'motion', 'safety'],
  },
  {
    id: 'R4.03',
    part: 4,
    priority: 'P2',
    category: 'POINTER',
    title: 'Magnetic button',
    reelQuote: 'It leans toward your cursor, the label leans further.',
    summary:
      'Desktop fine-pointer button pulls ~6–10px toward the cursor while its inner label shifts 1.5–2× with subtle parallax.',
    rule: 'Pull a primary button gently toward a nearby fine pointer with label parallax, returning cleanly on pointerleave.',
    implement: [
      'Listen to pointermove on a padded area around the button; compute the vector from the button’s centre and clamp the button’s pull to ~6–10px.',
      'Move the button by that offset and its inner label by 1.5–2× (parallax) with a lerp/rAF or spring; let the label tilt 1–2° at most. On pointerleave, spring both back to zero.',
      'Enable only under @media (hover: hover) and (pointer: fine); keep the hit area stable; never move on touch or keyboard focus; reduced motion → no pull.',
    ],
    verify: [
      'Movement is smooth, follows proximity, and settles softly back to rest.',
      'Click target stays predictable, label stays legible, and touch/keyboard/reduced-motion users see a static button.',
    ],
    tags: ['magnetic', 'button', 'cursor', 'parallax', 'pointer', 'hover', 'motion'],
  },
  {
    id: 'R4.04',
    part: 4,
    priority: 'P2',
    category: 'TABS',
    title: 'Tab pill glide',
    reelQuote: 'The front edge moves first, the back catches up.',
    summary:
      'Shared sliding tab pill where the leading edge races ahead and the trailing edge lags 60–100ms to stretch and catch up.',
    rule: 'Slide one shared background pill behind active tabs so its leading edge leads and its trailing edge catches up smoothly.',
    implement: [
      'Keep one absolutely positioned pill behind the tabs. Measure the active tab with getBoundingClientRect() (re-measure with ResizeObserver and after fonts load).',
      'On tab change animate left/width (or transform + clip-path): the leading edge uses a fast ease-out, the trailing edge lags 60–100ms so the pill seems to stretch and catch up. Framer Motion layoutId or View Transitions can provide the shared-element base.',
      'Real tabs: role="tablist", arrow-key navigation, aria-selected; reduced motion → instant snap.',
    ],
    verify: [
      'The pill lands exactly on every tab at any width, with no drift after resize.',
      'Active state is clear without the animation; keyboard arrows switch tabs; reduced motion snaps.',
    ],
    tags: ['tab', 'pill', 'glide', 'elastic', 'segmented', 'tablist', 'motion'],
  },
  {
    id: 'R4.05',
    part: 4,
    priority: 'P2',
    category: 'LOADING',
    title: 'Skeleton handoff',
    reelQuote: 'The shimmer itself reveals the content. No hard swap.',
    summary:
      'Zero-CLS mirrored skeleton that only appears after 250–300ms and dissolves via its final shimmer sweep into content.',
    rule: 'Transition smoothly from shimmer skeleton to loaded content with zero layout jump and an accessible aria-busy container.',
    implement: [
      'Skeletons mirror the final layout (same sizes, radii, line count) so there is zero CLS. Show only if loading exceeds ~250–300ms to avoid a flash on fast responses.',
      'On arrival, make the shimmer the transition: the last shimmer sweep masks/fades real content in (180–260ms, optional 20–40ms stagger per row) with matching corner radii. No hard cut, no flash of blank space.',
      'Container gets aria-busy="true" while loading; on failure the skeleton becomes an error state with retry.',
    ],
    verify: [
      'No layout jump when content appears; the eye sees one continuous handoff, not a swap.',
      'Fast/cached loads skip the skeleton; errors replace it cleanly.',
    ],
    tags: ['skeleton', 'shimmer', 'loading', 'handoff', 'cls', 'aria-busy', 'motion'],
  },
  {
    id: 'R4.06',
    part: 4,
    priority: 'P2',
    category: 'PROGRESS',
    title: 'Button to progress',
    reelQuote: 'The button becomes the bar, then turns back.',
    summary:
      'Morph the clicked CTA in place into a real progress bar, then resolve to “Done ✓” or recoverable retry inside the same frame.',
    rule: 'Keep height and layout stationary while a button transforms into a progress fill bar and resolves cleanly on completion or failure.',
    implement: [
      'One shared control: on click the CTA itself transforms into a progress bar (bar fills inside the same frame, height constant, surrounding content does not move) driven by real progress — upload, generate, submit.',
      'On completion it resolves back into a “Done ✓” button (or the original state); on failure the same control becomes a retry state with an error message.',
      'Disable repeat activation; announce milestones through a live region (“Uploading… 40%”); reduced motion → simple spinner/text progress.',
    ],
    verify: [
      'Progress reflects real work; completion and error states live inside the same control and are recoverable.',
      'Keyboard-triggered, screen-reader announced, and nothing around the button shifts.',
    ],
    tags: ['button', 'progress', 'morph', 'upload', 'submit', 'motion'],
  },
  {
    id: 'R4.07',
    part: 4,
    priority: 'P2',
    category: 'OVERLAY',
    title: 'Origin-aware menu',
    reelQuote: 'It grows from the button you clicked, not nowhere.',
    summary:
      'Measure the trigger to set transform-origin so menus bloom directly from the clicked button via top layer / Popover API.',
    rule: 'Anchor popover menus to the clicked trigger button’s coordinates using dynamic transform-origin with full keyboard and Escape support.',
    implement: [
      'Measure the trigger and set the popover’s transform-origin to it; start from scale(0.92) + a small translate toward the trigger, animating transform + opacity 160–240ms ease-out. Closing reverses to the trigger.',
      'Prefer the Popover API / top layer so overflow-hidden ancestors don’t clip it; flip and shift alignment at viewport edges.',
      'Move focus into the menu; Escape and outside-click close; return focus to the trigger; set aria-expanded + aria-controls.',
    ],
    verify: [
      'The menu visibly grows out of the exact button wherever it sits on screen and closes back into it.',
      'Never clipped by a container; fully keyboard and screen-reader operable.',
    ],
    tags: ['menu', 'popover', 'origin', 'transform-origin', 'overlay', 'dropdown', 'motion'],
  },
  {
    id: 'R4.08',
    part: 4,
    priority: 'P2',
    category: 'SEARCH',
    title: 'Search expand',
    reelQuote: 'The icon unrolls into the field and slides aside.',
    summary:
      'Square magnifier button expands into a full inline search input while sliding the icon left, with zero nav jump.',
    rule: 'Expand a compact search icon trigger smoothly into a focused input field while preserving header layout stability.',
    implement: [
      'Collapsed: a square magnifier button. On click the container expands into the field (e.g., 40px → 280–360px) while the icon slides left inside and the placeholder + close icon fade in.',
      'Autofocus the input once open; Escape collapses and returns focus to the button; Enter submits. Keep the header from shifting by animating an inner/absolute layer.',
      'On mobile, expand into an overlay or sheet. Reduced motion → open/close instantly.',
    ],
    verify: [
      'Enter/Space opens, typing works, Enter submits, Esc closes, focus returns to the trigger.',
      'The nav never overlaps or jumps; works at every breakpoint.',
    ],
    tags: ['search', 'expand', 'unroll', 'header', 'input', 'escape', 'motion'],
  },
  {
    id: 'R4.09',
    part: 4,
    priority: 'P2',
    category: 'DRAG',
    title: 'Velocity tilt',
    reelQuote: 'The bubble swings with how fast you drag.',
    summary:
      'Track horizontal drag velocity in px/ms to tilt a dragged element up to ±10–12° and spring smoothly back to level.',
    rule: 'Apply velocity-proportional rotation during pointer drag gestures and damp smoothly back to 0° when movement slows or ends.',
    implement: [
      'During a drag (chat bubble, swipe card, carousel), track pointer velocity in px/ms and apply a rotation (clamped to about ±10–12°) proportional to horizontal velocity.',
      'Decay back to 0° with a spring (200–300ms) when the drag slows or ends. Use setPointerCapture and touch-action: none on the drag handle only.',
      'A plain click must not tilt. Disable under reduced motion and for keyboard-only use.',
    ],
    verify: [
      'Fast drags swing visibly, slow drags barely tilt, and everything rests level.',
      'Clicks/taps are unaffected; works with mouse and touch; no jitter or stuck rotation.',
    ],
    tags: ['velocity', 'tilt', 'drag', 'physics', 'spring', 'swipe', 'motion'],
  },
  {
    id: 'R4.10',
    part: 4,
    priority: 'P2',
    category: 'DELIGHT',
    title: 'Liquid heart',
    reelQuote: 'It fills like a glass, sloshes, then settles.',
    summary:
      'Clipped SVG heart where liquid rises, sloshes with decaying wave amplitude and emits 1–2 droplets on like.',
    rule: 'Create a playful optimistic SVG fill transition for likes/favourites that rolls back cleanly if persistence fails.',
    implement: [
      'SVG heart with a clip/mask. On like, liquid rises from the bottom: a wave layer sloshes (rotate/skew with decaying amplitude) and settles full over 450–700ms; unlike drains out. One or two droplets at most.',
      'Update aria-pressed and the count optimistically; roll back both if the save fails. Light haptic on mobile.',
      'Reduced motion → instant colour swap with a tiny scale; still fully keyboard-operable.',
    ],
    verify: [
      'Liked/unliked is obvious at rest without animation; rapid toggling never breaks state.',
      'Smooth on a mid-range phone; failed saves roll back visibly; keyboard and screen readers supported.',
    ],
    tags: ['liquid', 'heart', 'like', 'svg', 'wave', 'optimistic', 'delight', 'motion'],
  },
];
