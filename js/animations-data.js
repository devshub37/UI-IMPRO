// 43 Pure Website Animations
// 01–36: Button Micro-Interactions from @builtbyzeroth / @AWEG_IO reel (Dhe3LcHRSDH)
// 37–43: Unique Signature UI Transitions from @theecommguy reel (Dg_YniKNg2k)

export const SOURCE_REELS = [
  {
    label: '36 Ways to Press a Button',
    creator: '@builtbyzeroth / @AWEG_IO',
    url: 'https://www.instagram.com/reel/Dhe3LcHRSDH/',
    date: '28 Dec 2026',
  },
  {
    label: 'High-craft UI Transitions',
    creator: '@theecommguy',
    url: 'https://www.instagram.com/reel/Dg_YniKNg2k/',
    date: '15 Dec 2026',
  },
  {
    label: 'Landing Page & FX Patterns',
    creator: 'landing.love',
    url: 'https://www.landing.love/',
    date: '2026',
  },
];

export const ANIMATIONS = [
  // ── 36 BUTTON MICRO-INTERACTIONS ─────────────────────────────────────────
  {
    num: '01', id: 'press-down', group: 'button', name: 'Press Down', label: 'Press', variant: 'solid',
    spec: 'Solid pill button with a hard offset accent shadow (0 5px 0 #ef4423). On press/active, translateY(5px) and collapse shadow to 0 0 0 so the button physically clicks into the page.',
  },
  {
    num: '02', id: 'ripple', group: 'button', name: 'Ripple', label: 'Tap', variant: 'solid',
    spec: 'On click, spawn an expanding circular coral-orange (#ef4423) ripple centered at pointer (clientX, clientY) inside overflow:hidden pill; scale 0→3.5 and fade opacity over 550ms ease-out.',
  },
  {
    num: '03', id: 'jelly', group: 'button', name: 'Jelly', label: 'Boing', variant: 'solid',
    spec: 'Elastic squash-and-stretch click feedback using CSS keyframes: scale(1,1) → (1.18,0.82) → (0.88,1.12) → (1.06,0.95) → (1,1) over 520ms with a brief accent flash.',
  },
  {
    num: '04', id: 'magnetic', group: 'button', name: 'Magnetic', label: 'Pull', variant: 'solid',
    spec: 'Keep a dashed resting outline in place. On pointermove under @media (hover: hover) and (pointer: fine), pull button ±9px toward cursor and shift inner label 1.5× for tactile parallax; spring back on pointerleave.',
  },
  {
    num: '05', id: 'tilt-3d', group: 'button', name: '3D Tilt', label: 'Tilt', variant: 'solid',
    spec: 'Apply perspective(400px) rotateX/rotateY (±14°) tracking pointer position inside button, exposing a crisp coral-orange (#ef4423) side shadow edge; reset smoothly on pointerleave.',
  },
  {
    num: '06', id: 'echo-ring', group: 'button', name: 'Echo Ring', label: 'Ping', variant: 'solid',
    spec: 'On click, emit two concentric expanding coral-orange pill outlines radiating outward (scale 1→1.45, opacity 0.8→0) staggered by 120ms for crisp sonar confirmation.',
  },
  {
    num: '07', id: 'fill-sweep', group: 'button', name: 'Fill Sweep', label: 'Hover', variant: 'outline',
    spec: 'Outlined pill with pseudo-element fill layer sliding left-to-right (scaleX 0→1, transform-origin left) in coral-orange (#ef4423) on hover while label transitions cleanly to white.',
  },
  {
    num: '08', id: 'border-draw', group: 'button', name: 'Border Draw', label: 'Explore', variant: 'outline',
    spec: 'Trace a coral-orange (#ef4423) stroke progressively around the pill perimeter using an overlay SVG <rect> with stroke-dasharray / stroke-dashoffset animated to 0 over 500ms ease-out.',
  },
  {
    num: '09', id: 'shine', group: 'button', name: 'Shine', label: 'Go Pro', variant: 'outline',
    spec: 'Sweep a crisp diagonal white/gloss sheen across the pill on hover (translateX -120%→140% skewed -20deg) paired with two tiny 4-point coral-orange sparkles popping at opposite corners.',
  },
  {
    num: '10', id: 'pixel-fill', group: 'button', name: 'Pixel Fill', label: 'Start', variant: 'solid',
    spec: 'Overlay an 8×2 grid of tiny square cells inside overflow:hidden pill; stagger scale(0→1) opacity(0→1) across cells in coral-orange (#ef4423) to create a playful mosaic fill on click/hover.',
  },
  {
    num: '11', id: 'spotlight', group: 'button', name: 'Spotlight', label: 'Look', variant: 'solid',
    spec: 'Track cursor inside dark pill via CSS custom properties --mx/--my and render a soft radial-gradient(circle 48px at var(--mx) var(--my), #ef4423, transparent) glow behind the crisp label.',
  },
  {
    num: '12', id: 'liquid-fill', group: 'button', name: 'Liquid Fill', label: 'Fill up', variant: 'outline',
    spec: 'Rise a coral-orange (#ef4423) liquid layer with an undulating SVG wave top edge from bottom to top inside the outlined pill on hover/click while text flips to white.',
  },
  {
    num: '13', id: 'text-roll', group: 'button', name: 'Text Roll', label: "Let's go", variant: 'outline',
    spec: 'Stack two identical labels inside an overflow:hidden line-height container; on hover/click translateY(-100%) so the original text rolls upward out and coral-orange copy rolls cleanly in.',
  },
  {
    num: '14', id: 'arrow-slide', group: 'button', name: 'Arrow Slide', label: 'Next', variant: 'outline',
    spec: 'Shift the trailing → arrow +6px rightward and transition its color to coral-orange (#ef4423) on hover with cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '15', id: 'flip', group: 'button', name: 'Flip', label: 'Buy', variant: 'solid',
    spec: '3D card-flip button (transform-style: preserve-3d, backface-visibility: hidden) rotating rotateX(180deg) on click to reveal a coral-orange (#ef4423) back face reading “Thanks!”.',
  },
  {
    num: '16', id: 'peel', group: 'button', name: 'Peel', label: 'Peel', variant: 'solid',
    spec: 'Corner-peel flap effect inside the pill revealing a vibrant coral-orange underside with a white heart icon as the triangular corner lifts smoothly on hover or click.',
  },
  {
    num: '17', id: 'tooltip', group: 'button', name: 'Tooltip', label: 'Save', variant: 'outline',
    spec: 'Float a crisp coral-orange (#ef4423) shortcut pill (“Ctrl + S”) centered above the button on hover/focus with opacity 0→1 and translateY(6px→0) over 180ms ease-out.',
  },
  {
    num: '18', id: 'gooey-split', group: 'button', name: 'Gooey Split', label: 'New', variant: 'solid',
    spec: 'On click/hover, smoothly detach a circular coral-orange “+” button rightward from the primary pill using an organic SVG gooey/metaball bridge (or crisp elastic spring offset).',
  },
  {
    num: '19', id: 'load-to-check', group: 'button', name: 'Load to Check', label: 'Submit', variant: 'solid',
    spec: 'On click, morph the pill width smoothly into a circle, spin a coral-orange (#ef4423) loading ring for ~900ms, then resolve into a solid coral-orange circle with an animated checkmark stroke.',
  },
  {
    num: '20', id: 'download', group: 'button', name: 'Download', label: 'Get', variant: 'solid',
    spec: 'Show a coral-orange progress fill bar sweeping 0%→100% with live tabular percentage counter (“2%” → “52%” → “99%”), then resolve cleanly to “✓ Got it”.',
  },
  {
    num: '21', id: 'hold-confirm', group: 'button', name: 'Hold to Confirm', label: 'Hold', variant: 'solid',
    spec: 'Destructive/high-stakes press-and-hold (700ms): draws a coral-orange SVG progress ring around the pill border while held; releasing early smoothly drains back, full hold confirms with “✓”. Support Space/Enter.',
  },
  {
    num: '22', id: 'slide-unlock', group: 'button', name: 'Slide to Unlock', label: 'Slide', variant: 'solid',
    spec: 'Draggable circular knob sliding across a pill track while filling coral-orange behind it; reaching 85%+ unlocks cleanly to “Open”. Supports click/keyboard activation too.',
  },
  {
    num: '23', id: 'copied', group: 'button', name: 'Copied', label: 'Copy', variant: 'outline',
    spec: 'On click, swap copy icon & label cleanly into a crisp coral-orange (#ef4423) checkmark + “Copied” state, then reset back after 1.6s. Announce via role="status".',
  },
  {
    num: '24', id: 'error-shake', group: 'button', name: 'Error Shake', label: 'Log in', variant: 'solid',
    spec: 'Flash coral-orange (#ef4423), change label to “Nope”, and run a crisp horizontal shake keyframe (0 → -7px → 7px → -5px → 5px → 0) over 420ms; reset cleanly afterward.',
  },
  {
    num: '25', id: 'like-burst', group: 'button', name: 'Like Burst', label: '128', variant: 'outline',
    spec: 'Toggle heart fill to coral-orange (#ef4423), pop scale 1→1.3→1, emit 8 radial dot bursts outward, and increment counter optimistically with aria-pressed.',
  },
  {
    num: '26', id: 'add-to-cart', group: 'button', name: 'Add to Cart', label: 'Add', variant: 'outline',
    spec: 'Slide a compact cart icon smoothly across the pill left-to-right on click, cross-fading text to coral-orange “Added” with subtle checkmark bounce.',
  },
  {
    num: '27', id: 'send', group: 'button', name: 'Send', label: 'Send', variant: 'solid',
    spec: 'Turn the trailing paper-plane icon coral-orange (#ef4423) and launch it diagonally up-right (translate 24px,-20px + scale 0.6 + fade) while text updates cleanly to “Sent!”.',
  },
  {
    num: '28', id: 'delete-drop', group: 'button', name: 'Delete', label: 'Delete', variant: 'solid',
    spec: 'On click, animate each letter of “Delete” tumbling downward and fading into the trash icon while the lid pops slightly open in coral-orange (#ef4423).',
  },
  {
    num: '29', id: 'bell-ring', group: 'button', name: 'Bell Ring', label: 'Notify', variant: 'solid',
    spec: 'Swing the bell icon around transform-origin: top center (-18° → 16° → -10° → 6° → 0°) and pop a coral-orange notification count badge (“3”) at the top-right corner.',
  },
  {
    num: '30', id: 'confetti', group: 'button', name: 'Confetti', label: 'Claim', variant: 'solid',
    spec: 'On click, flip label to “Yay!” and burst 12 lightweight dark + coral-orange confetti particles upward along parabolic arcs fading smoothly over 700ms.',
  },
  {
    num: '31', id: 'day-night', group: 'button', name: 'Day / Night', label: 'Toggle', variant: 'outline',
    spec: 'Pill theme switch sliding knob cleanly between warm cream day state (coral-orange sun) and dark charcoal night state (crescent moon + twinkling dot stars).',
  },
  {
    num: '32', id: 'play-pause', group: 'button', name: 'Play / Pause', label: 'Play', variant: 'outline',
    spec: 'Toggle play triangle cleanly into pause bars beside 4 animated coral-orange audio equalizer bars bouncing smoothly while active.',
  },
  {
    num: '33', id: 'stepper', group: 'button', name: 'Stepper', label: 'Add', variant: 'solid',
    spec: 'Click “Add” to morph the pill seamlessly into a compact quantity stepper (“−  1  +”) with a coral-orange “+” button and popping count numbers; returns to “Add” at 0.',
  },
  {
    num: '34', id: 'share-split', group: 'button', name: 'Share Split', label: 'Share', variant: 'solid',
    spec: 'Click “Share” to smoothly split the pill into three circular icon buttons (link, email, message) fanning out evenly with coral-orange hover accents.',
  },
  {
    num: '35', id: 'search-expand', group: 'button', name: 'Search Expand', label: 'Search', variant: 'solid',
    spec: 'Expand a circular magnifier trigger horizontally into a pill input while typing placeholder/query with a blinking coral-orange caret; Escape or clear collapses cleanly.',
  },
  {
    num: '36', id: 'reactions', group: 'button', name: 'Reactions', label: 'React', variant: 'outline',
    spec: 'Click to pop a floating reaction picker pill (♥, smiley, ★) centered above the button; selecting one closes the picker and applies the chosen coral-orange badge.',
  },

  // ── 7 UNIQUE SIGNATURE UI TRANSITIONS (@theecommguy) ─────────────────────
  {
    num: '37', id: 'toggle-squash', group: 'transition', name: 'Toggle Squash', label: 'Switch', variant: 'solid',
    quote: 'The knob stretches as it slides, then lands round.',
    spec: 'Real <button role="switch" aria-checked>. Animate knob translate + scale together (280ms): stretch scaleX(1.26) scaleY(0.84) mid-travel, overshoot ≤ 5%, and land round at exactly 1×1.',
  },
  {
    num: '38', id: 'tab-pill-glide', group: 'transition', name: 'Tab Pill Glide', label: 'Tabs', variant: 'outline',
    quote: 'The front edge moves first, the back catches up.',
    spec: 'Single absolute sliding pill behind role="tablist". Measure active tab via getBoundingClientRect(). Give leading edge fast ease-out and lag trailing edge by ~75ms so the pill stretches as it glides.',
  },
  {
    num: '39', id: 'skeleton-handoff', group: 'transition', name: 'Skeleton Handoff', label: 'Reload', variant: 'outline',
    quote: 'The shimmer itself reveals the content. No hard swap.',
    spec: 'Mirror exact content geometry for zero CLS. On arrival, fade the final shimmer sweep directly into real text over 220ms with subtle stagger and aria-busy while loading.',
  },
  {
    num: '40', id: 'button-progress', group: 'transition', name: 'Button to Progress', label: 'Upload', variant: 'solid',
    quote: 'The button becomes the bar, then turns back.',
    spec: 'Constant-height button morphing in place into a live progress fill bar (transform: scaleX), resolving cleanly into “Done ✓” (or retry) with zero surrounding layout shift.',
  },
  {
    num: '41', id: 'origin-menu', group: 'transition', name: 'Origin-Aware Menu', label: 'Menu', variant: 'outline',
    quote: 'It grows from the button you clicked, not nowhere.',
    spec: 'Set transform-origin directly to the clicked trigger corner (top-left or top-right), scaling 0.86→1 + opacity 0→1 over 200ms ease-out. Close reverses cleanly back into the trigger.',
  },
  {
    num: '42', id: 'velocity-tilt', group: 'transition', name: 'Velocity Tilt', label: 'Drag me', variant: 'outline',
    quote: 'The bubble swings with how fast you drag.',
    spec: 'Track horizontal pointer velocity (px/ms) during drag via setPointerCapture and apply rotation clamped to ±12° proportional to speed; spring smoothly back to 0° when released.',
  },
  {
    num: '43', id: 'liquid-heart', group: 'transition', name: 'Liquid Heart', label: 'Like', variant: 'outline',
    quote: 'It fills like a glass, sloshes, then settles.',
    spec: 'Clipped SVG heart where coral-orange liquid rises from the bottom, sloshes with decaying tilt/skew over 560ms, and launches 2 tiny droplets; drains smoothly on unlike.',
  },

  // ── 15 LANDING PAGE, TRANSITION, SCROLL, TEXT & FX PATTERNS (landing.love) ──
  {
    num: '44', id: 'curtain-wipe', group: 'landing', tag: 'TRN', name: 'Curtain Wipe', label: 'Wipe',
    spec: 'Page transition: slide a full-viewport accent curtain panel across (translateX -100%→0→100%, 620ms cubic-bezier(0.77,0,0.175,1)); swap the underlying page content at the exact midpoint when fully covered.',
  },
  {
    num: '45', id: 'iris-reveal', group: 'landing', tag: 'TRN', name: 'Iris Reveal', label: 'Iris',
    spec: 'Page transition: expand clip-path: circle(0% at var(--cx) var(--cy)) → circle(150% at var(--cx) var(--cy)) from the clicked trigger over 560ms ease-out so the next view blooms directly from the cursor.',
  },
  {
    num: '46', id: 'panel-slide-up', group: 'landing', tag: 'TRN', name: 'Panel Slide Up', label: 'Sheet',
    spec: 'Page transition: scale the outgoing view subtly to 0.92 with reduced opacity while the incoming page panel slides crisply upward (translateY 100%→0) over 480ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '47', id: 'split-text-reveal', group: 'landing', tag: 'TXT', name: 'Split Text Reveal', label: 'Lines',
    spec: 'Hero headline reveal: wrap each line inside an overflow:hidden mask and animate translateY(105%→0) staggered by 70ms per line over 560ms cubic-bezier(0.22,1,0.36,1). Never fade whole blocks.',
  },
  {
    num: '48', id: 'letter-scramble', group: 'landing', tag: 'TXT', name: 'Letter Scramble', label: 'Decode',
    spec: 'On hover/click, scramble each character through uppercase glyphs and lock left-to-right onto the final label over ~450ms (~30ms step). Set aria-label to the final string so screen readers never hear gibberish.',
  },
  {
    num: '49', id: 'statement-scrub', group: 'landing', tag: 'TXT', name: 'Statement Scrub', label: 'Scrub',
    spec: 'Scroll-linked statement (inspired by Le:mma Studio): keep prose at low muted opacity (0.22) and illuminate words sequentially to full charcoal/accent as scroll progress advances from 0→1.',
  },
  {
    num: '50', id: 'preloader-counter', group: 'landing', tag: 'LDR', name: 'Preloader Counter', label: 'Load',
    spec: 'Intro sequence: tabular monospace counter counts 0%→100% synced with a 2px hairline progress bar; once complete, slide/fade the overlay smoothly upward to reveal the hero underneath.',
  },
  {
    num: '51', id: 'marquee-ticker', group: 'landing', tag: 'SCR', name: 'Horizontal Marquee', label: 'Marquee',
    spec: 'Seamless infinite ticker: duplicate content track side-by-side and animate translateX(0→-50%) linearly with zero jump; pause gracefully on hover/focus and under prefers-reduced-motion.',
  },
  {
    num: '52', id: 'scroll-progress', group: 'landing', tag: 'SCR', name: 'Scroll Progress Bar', label: 'Scroll',
    spec: 'Tie a fixed 2–3px hairline bar at the top edge to scroll depth (transform: scaleX(progress), transform-origin: left) for lightweight reading progress without layout thrashing.',
  },
  {
    num: '53', id: 'parallax-depth', group: 'landing', tag: 'SCR', name: 'Parallax Depth', label: 'Depth',
    spec: 'Move background, midground and foreground layers at distinct ratios (0.2×, 0.5×, 1×) via transform: translate3d during scroll or fine-pointer movement for calm dimensional depth.',
  },
  {
    num: '54', id: 'card-expand', group: 'landing', tag: 'IMG', name: 'Card Expand Morph', label: 'Expand',
    spec: 'Inspired by Nabil Bakour: click a compact card to expand it smoothly inside its frame (or via View Transitions / FLIP transform) into the full feature preview, collapsing cleanly on second click.',
  },
  {
    num: '55', id: 'hover-image-peek', group: 'landing', tag: 'CUR', name: 'Hover Image Peek', label: 'Peek',
    spec: 'Work/index list rows reveal a floating miniature preview card that cross-fades and shifts smoothly with slight tilt as you hover each row. Keep keyboard focus triggering the same preview.',
  },
  {
    num: '56', id: 'cursor-trail', group: 'landing', tag: 'CUR', name: 'Cursor Trail', label: 'Trail',
    spec: 'Inspired by Shah Studios: render 5–6 lightweight trailing dots that interpolate smoothly (lerp) toward the fine pointer position inside the stage; disable on touch and reduced motion.',
  },
  {
    num: '57', id: 'blur-to-sharp', group: 'landing', tag: 'IMG', name: 'Blur to Sharp', label: 'Focus',
    spec: 'Soft media entrance: start image/tile at filter: blur(9px) scale(1.06) opacity(0.6) and sharpen cleanly to blur(0) scale(1) opacity(1) over 520ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '58', id: 'stacked-deck', group: 'landing', tag: '3D', name: 'Stacked Card Deck', label: 'Stack',
    spec: 'Layered perspective card stack with slight offsets and rotations; on click, slide the front card cleanly away, shift remaining cards forward by one slot, and tuck the old card smoothly to the back.',
  },
];

export function buildAnimationPrompt(anim) {
  return [
    `Implement the "${anim.name}" UI animation in this project.`,
    ...(anim.quote ? [`Motion feel: "${anim.quote}"`] : []),
    '',
    'SPEC',
    anim.spec,
    '',
    'GUARDRAILS',
    '- Animate transform, opacity, or clip-path only (no layout thrashing).',
    '- Keep hover/pointer tracking inside @media (hover: hover) and (pointer: fine).',
    '- Respect prefers-reduced-motion: reduce (instant state change or <= 100ms fade).',
    '- Preserve accessible semantic HTML (<button>, ARIA states, visible :focus-visible ring).',
    '- Match the project’s existing colors, radius, and typography tokens.',
  ].join('\n');
}

export function buildAllAnimationsPrompt() {
  return [
    'Use this curated list of 58 website animations (buttons, UI transitions, landing page effects) as a motion reference.',
    'Pick ONLY the 2–5 animations that fit this product — never add all 58 at once.',
    'Follow prefers-reduced-motion, animate transform/opacity/clip-path only, and verify at 320px–1440px.',
    '',
    ...ANIMATIONS.map((a) => `${a.num}. ${a.name} — ${a.spec}`),
  ].join('\n');
}
