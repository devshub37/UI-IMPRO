// 74 Pure Website Animations with crisp 2–3 line descriptions
// 01–36: Button Micro-Interactions (@builtbyzeroth / @AWEG_IO reel Dhe3LcHRSDH)
// 37–43: Unique Signature UI Transitions (@theecommguy reel Dg_YniKNg2k)
// 44–58: Landing Page, Transition, Scroll, Text, Cursor & Image FX (landing.love)
// 59–74: Patterns curated from local projects (taste-skill, digital-suvidha, no borders, SmartLoneZone, bingeit-store)

export const SOURCE_REELS = [
  {
    label: '36 Ways to Press a Button',
    creator: '@builtbyzeroth / @AWEG_IO',
    url: 'https://www.instagram.com/reel/Dhe3LcHRSDH/',
  },
  {
    label: 'High-craft UI Transitions',
    creator: '@theecommguy',
    url: 'https://www.instagram.com/reel/Dg_YniKNg2k/',
  },
  {
    label: 'Landing Page & FX Patterns',
    creator: 'landing.love',
    url: 'https://www.landing.love/',
  },
];

export const ANIMATIONS = [
  // ── 01–36: BUTTON MICRO-INTERACTIONS ─────────────────────────────────────
  {
    num: '01', id: 'press-down', group: 'button', tag: 'BTN', name: 'Press Down',
    desc: 'A tactile 3D button with a solid offset bottom shadow. Pressing pushes it physically down into the shadow so clicks feel unmistakable and crisp. Great for primary CTAs and retro-editorial buttons.',
    spec: 'Solid pill button with a hard offset accent shadow (0 5px 0 #ef4423). On press/active, translateY(5px) and collapse shadow to 0 0 0 so the button physically clicks into the page.',
  },
  {
    num: '02', id: 'ripple', group: 'button', tag: 'BTN', name: 'Ripple',
    desc: 'Clicking spawns a smooth circular wave directly from your exact pointer position. It expands outward and fades cleanly inside the button frame, confirming exactly where you tapped on touch or desktop.',
    spec: 'On click, spawn an expanding circular coral-orange (#ef4423) ripple centered at pointer (clientX, clientY) inside overflow:hidden pill; scale 0→3.5 and fade opacity over 550ms ease-out.',
  },
  {
    num: '03', id: 'jelly', group: 'button', tag: 'BTN', name: 'Jelly',
    desc: 'A playful elastic squash-and-stretch spring bounce with a quick coral flash. It compresses wide, rebounds tall, and settles smoothly back to rest without shifting nearby layout elements.',
    spec: 'Elastic squash-and-stretch click feedback using CSS keyframes: scale(1,1) → (1.18,0.82) → (0.88,1.12) → (1.06,0.95) → (1,1) over 520ms with a brief accent flash.',
  },
  {
    num: '04', id: 'magnetic', group: 'button', tag: 'BTN', name: 'Magnetic',
    desc: 'A dashed outline marks the button’s home while the pill gently pulls toward your cursor on desktop. Inner text shifts slightly further for subtle parallax depth before springing softly back.',
    spec: 'Keep a dashed resting outline in place. On pointermove under @media (hover: hover) and (pointer: fine), pull button ±9px toward cursor and shift inner label 1.5× for tactile parallax; spring back on pointerleave.',
  },
  {
    num: '05', id: 'tilt-3d', group: 'button', tag: 'BTN', name: '3D Tilt',
    desc: 'Tracks the pointer inside the pill to tilt it smoothly in 3D perspective, exposing a crisp accent side edge. Works best sparingly on featured hero or upgrade buttons.',
    spec: 'Apply perspective(400px) rotateX/rotateY (±14°) tracking pointer position inside button, exposing a crisp coral-orange (#ef4423) side shadow edge; reset smoothly on pointerleave.',
  },
  {
    num: '06', id: 'echo-ring', group: 'button', tag: 'BTN', name: 'Echo Ring',
    desc: 'Emits two staggered expanding pill outlines radiating outward like a gentle sonar ping. Clearly signals activation for actions like Ping, Live, or Send without changing button size.',
    spec: 'On click, emit two concentric expanding coral-orange pill outlines radiating outward (scale 1→1.45, opacity 0.8→0) staggered by 120ms for crisp sonar confirmation.',
  },
  {
    num: '07', id: 'fill-sweep', group: 'button', tag: 'BTN', name: 'Fill Sweep',
    desc: 'An outlined pill fills smoothly from left to right with a crisp solid sweep on hover while the label switches to white. Clean, fast, and classic for secondary-to-primary CTAs.',
    spec: 'Outlined pill with pseudo-element fill layer sliding left-to-right (scaleX 0→1, transform-origin left) in coral-orange (#ef4423) on hover while label transitions cleanly to white.',
  },
  {
    num: '08', id: 'border-draw', group: 'button', tag: 'BTN', name: 'Border Draw',
    desc: 'Traces a crisp accent stroke progressively around the entire pill perimeter on hover using an SVG stroke dash animation. Minimalist and refined for exploration or link buttons.',
    spec: 'Trace a coral-orange (#ef4423) stroke progressively around the pill perimeter using an overlay SVG <rect> with stroke-dasharray / stroke-dashoffset animated to 0 over 500ms ease-out.',
  },
  {
    num: '09', id: 'shine', group: 'button', tag: 'BTN', name: 'Shine',
    desc: 'Sweeps a diagonal glossy sheen across the button face while two tiny corner sparkles pop briefly. Ideal for subtle emphasis on Pro, Upgrade, or launch CTAs.',
    spec: 'Sweep a crisp diagonal white/gloss sheen across the pill on hover (translateX -120%→140% skewed -20deg) paired with two tiny 4-point coral-orange sparkles popping at opposite corners.',
  },
  {
    num: '10', id: 'pixel-fill', group: 'button', tag: 'BTN', name: 'Pixel Fill',
    desc: 'Breaks the hover fill into a quick staggered grid of tiny coral squares lighting up left-to-right. Adds crisp retro-digital personality to gaming, developer, or creative-tool buttons.',
    spec: 'Overlay an 8×2 grid of tiny square cells inside overflow:hidden pill; stagger scale(0→1) opacity(0→1) across cells in coral-orange (#ef4423) to create a playful mosaic fill on click/hover.',
  },
  {
    num: '11', id: 'spotlight', group: 'button', tag: 'BTN', name: 'Spotlight',
    desc: 'A soft radial glow follows your cursor directly beneath the crisp label inside the dark button. Feels tactile and responsive on dark cards, headers, and developer tools.',
    spec: 'Track cursor inside dark pill via CSS custom properties --mx/--my and render a soft radial-gradient(circle 48px at var(--mx) var(--my), #ef4423, transparent) glow behind the crisp label.',
  },
  {
    num: '12', id: 'liquid-fill', group: 'button', tag: 'BTN', name: 'Liquid Fill',
    desc: 'A rounded wavy liquid layer rises smoothly from the bottom edge of the outlined pill until full while text flips cleanly to white. Soft and memorable for organic brand sites.',
    spec: 'Rise a coral-orange (#ef4423) liquid layer with an undulating SVG wave top edge from bottom to top inside the outlined pill on hover/click while text flips to white.',
  },
  {
    num: '13', id: 'text-roll', group: 'button', tag: 'BTN', name: 'Text Roll',
    desc: 'Two stacked copies of the label sit inside a clipped line-height window; hovering rolls the first up and out as the accent copy rolls cleanly in. Crisp for editorial navigation and buttons.',
    spec: 'Stack two identical labels inside an overflow:hidden line-height container; on hover/click translateY(-100%) so the original text rolls upward out and coral-orange copy rolls cleanly in.',
  },
  {
    num: '14', id: 'arrow-slide', group: 'button', tag: 'BTN', name: 'Arrow Slide',
    desc: 'The trailing arrow nudges rightward and shifts to the accent color on hover, reinforcing forward motion. Effortless, quiet micro-feedback for Next, Read more, and Continue links.',
    spec: 'Shift the trailing → arrow +6px rightward and transition its color to coral-orange (#ef4423) on hover with cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '15', id: 'flip', group: 'button', tag: 'BTN', name: 'Flip',
    desc: 'A 3D horizontal-axis card flip rotates the button face smoothly to reveal a bold confirmation back side (“Thanks!”). Turns a mundane click into a rewarding moment.',
    spec: '3D card-flip button (transform-style: preserve-3d, backface-visibility: hidden) rotating rotateX(180deg) on click to reveal a coral-orange (#ef4423) back face reading “Thanks!”.',
  },
  {
    num: '16', id: 'peel', group: 'button', tag: 'BTN', name: 'Peel',
    desc: 'Clips and slides back the right side of the pill like peeling a sticker corner to expose a hidden accent heart underneath. Playful surprise for rewards, promos, or reveal actions.',
    spec: 'Corner-peel flap effect inside the pill revealing a vibrant coral-orange underside with a white heart icon as the triangular corner lifts smoothly on hover or click.',
  },
  {
    num: '17', id: 'tooltip', group: 'button', tag: 'BTN', name: 'Tooltip',
    desc: 'Floats a crisp keyboard shortcut badge (“Ctrl + S”) directly above the button on hover or keyboard focus. Great for teaching power-user shortcuts without cluttering the control.',
    spec: 'Float a crisp coral-orange (#ef4423) shortcut pill (“Ctrl + S”) centered above the button on hover/focus with opacity 0→1 and translateY(6px→0) over 180ms ease-out.',
  },
  {
    num: '18', id: 'gooey-split', group: 'button', tag: 'BTN', name: 'Gooey Split',
    desc: 'Splits a secondary circular “+” action smoothly out of the right side of the main pill with a springy bounce. Keeps toolbars compact while revealing quick-add options cleanly.',
    spec: 'On click/hover, smoothly detach a circular coral-orange “+” button rightward from the primary pill using an elastic spring offset.',
  },
  {
    num: '19', id: 'load-to-check', group: 'button', tag: 'BTN', name: 'Load to Check',
    desc: 'Morphs the button cleanly into a circular spinner while work runs, then resolves directly into an accent checkmark circle. Keeps feedback right where the user’s eyes already are.',
    spec: 'On click, morph the pill width smoothly into a circle, spin a coral-orange (#ef4423) loading ring for ~900ms, then resolve into a solid coral-orange circle with an animated checkmark stroke.',
  },
  {
    num: '20', id: 'download', group: 'button', tag: 'BTN', name: 'Download',
    desc: 'Turns the download button into a live left-to-right progress bar with a tabular percentage counter (“↓ 52%”), resolving to “✓ Got it”. Eliminates guesswork during file fetches.',
    spec: 'Show a coral-orange progress fill bar sweeping 0%→100% with live tabular percentage counter, then resolve cleanly to “✓ Got it”.',
  },
  {
    num: '21', id: 'hold-confirm', group: 'button', tag: 'BTN', name: 'Hold to Confirm',
    desc: 'Draws a coral progress border around the button while pressed and held; releasing early smoothly drains it back. Safer than accidental one-click deletes or irreversible confirmations.',
    spec: 'Press-and-hold (700ms): draws a coral-orange SVG progress ring around the pill border while held; releasing early smoothly drains back, full hold confirms with “✓”. Support Space/Enter.',
  },
  {
    num: '22', id: 'slide-unlock', group: 'button', tag: 'BTN', name: 'Slide to Unlock',
    desc: 'Moves a tactile circular lock knob across a pill track while filling coral behind it, flipping cleanly from “Slide” to “Open”. Ideal for high-intent mobile confirms and unlocks.',
    spec: 'Draggable/clickable circular knob sliding across a pill track while filling coral-orange behind it; unlocks cleanly to “Open”. Supports click/keyboard activation too.',
  },
  {
    num: '23', id: 'copied', group: 'button', tag: 'BTN', name: 'Copied',
    desc: 'Swaps cleanly from “Copy” to a high-contrast “✓ Copied” confirmation right inside the button before resetting. Pairs well with a screen-reader status announcement.',
    spec: 'On click, swap copy icon & label cleanly into a crisp coral-orange (#ef4423) checkmark + “Copied” state, then reset back after 1.6s. Announce via role="status".',
  },
  {
    num: '24', id: 'error-shake', group: 'button', tag: 'BTN', name: 'Error Shake',
    desc: 'Flashes coral, updates label to “Nope”, and shakes horizontally for ~420ms to mimic a gentle head-shake. Immediately communicates invalid submissions without shifting layout.',
    spec: 'Flash coral-orange (#ef4423), change label to “Nope”, and run a crisp horizontal shake keyframe (0 → -7px → 7px → -5px → 5px → 0) over 420ms; reset cleanly afterward.',
  },
  {
    num: '25', id: 'like-burst', group: 'button', tag: 'BTN', name: 'Like Burst',
    desc: 'Fills the heart coral, pops with a subtle scale bounce, fires 8 tiny radial dots outward, and increments the live counter. Makes social saves and upvotes feel effortless and joyful.',
    spec: 'Toggle heart fill to coral-orange (#ef4423), pop scale 1→1.3→1, emit 8 radial dot bursts outward, and increment counter optimistically with aria-pressed.',
  },
  {
    num: '26', id: 'add-to-cart', group: 'button', tag: 'BTN', name: 'Add to Cart',
    desc: 'Nudges the shopping cart icon smoothly forward and flips the button label to “Added” with an accent border. Gives shoppers immediate confirmation without opening a jarring modal.',
    spec: 'Slide a compact cart icon smoothly across the pill left-to-right on click, cross-fading text to coral-orange “Added” with subtle checkmark bounce.',
  },
  {
    num: '27', id: 'send', group: 'button', tag: 'BTN', name: 'Send',
    desc: 'Turns the paper-plane icon coral and launches it diagonally up-right while fading smoothly as the label switches to “Sent!”. Clear, charming feedback for chat and contact forms.',
    spec: 'Turn the trailing paper-plane icon coral-orange (#ef4423) and launch it diagonally up-right (translate 24px,-20px + scale 0.6 + fade) while text updates cleanly to “Sent!”.',
  },
  {
    num: '28', id: 'delete-drop', group: 'button', tag: 'BTN', name: 'Delete',
    desc: 'Staggers every individual letter of “Delete” tumbling downward and shrinking away toward the trash icon. Communicates destructive removal playfully while staying clear.',
    spec: 'On click, animate each letter of “Delete” tumbling downward and fading while rotating in coral-orange (#ef4423).',
  },
  {
    num: '29', id: 'bell-ring', group: 'button', tag: 'BTN', name: 'Bell Ring',
    desc: 'Swings the bell icon naturally from its top pivot and pops a coral notification count badge (“3”) on the corner. Draws subtle attention to alerts without distracting blinking.',
    spec: 'Swing the bell icon around transform-origin: top center (-18° → 16° → -10° → 6° → 0°) and pop a coral-orange notification count badge (“3”) at the top-right corner.',
  },
  {
    num: '30', id: 'confetti', group: 'button', tag: 'BTN', name: 'Confetti',
    desc: 'Flips the label to “Yay!” and pops 12 crisp charcoal and coral confetti bits upward along parabolic arcs that fade away. Perfect for rare celebratory wins like Claim or Publish.',
    spec: 'On click, flip label to “Yay!” and burst 12 lightweight dark + coral-orange confetti particles upward along parabolic arcs fading smoothly over 700ms.',
  },
  {
    num: '31', id: 'day-night', group: 'button', tag: 'BTN', name: 'Day / Night',
    desc: 'Slides a circular sun/moon knob smoothly across a pill toggle while inverting the track between warm cream day and crisp charcoal night. Simple, intuitive theme-switch affordance.',
    spec: 'Pill theme switch sliding knob cleanly between warm cream day state (coral-orange sun) and dark charcoal night state (crescent moon).',
  },
  {
    num: '32', id: 'play-pause', group: 'button', tag: 'BTN', name: 'Play / Pause',
    desc: 'Swaps the play icon to pause alongside 4 live bouncing coral equalizer bars so playback state reads instantaneously at a glance. Great for audio, demos, and video controls.',
    spec: 'Toggle play triangle cleanly into pause bars beside 4 animated coral-orange audio equalizer bars bouncing smoothly while active.',
  },
  {
    num: '33', id: 'stepper', group: 'button', tag: 'BTN', name: 'Stepper',
    desc: 'Starts compact as a simple “Add” button and morphs cleanly into a “− 1 +” quantity pill on first tap, collapsing back at zero. Saves card space across e-commerce listings.',
    spec: 'Click “Add” to morph the pill seamlessly into a compact quantity stepper (“−  1  +”) with a coral-orange “+” button; returns to “Add” at 0.',
  },
  {
    num: '34', id: 'share-split', group: 'button', tag: 'BTN', name: 'Share Split',
    desc: 'Replaces a single “Share” pill with three circular icon buttons (link, email, message) fanning out in place. Keeps sharing accessible without crowding the layout.',
    spec: 'Click “Share” to smoothly split the pill into three circular icon buttons (link, email, message) fanning out evenly with coral-orange hover accents.',
  },
  {
    num: '35', id: 'search-expand', group: 'button', tag: 'BTN', name: 'Search Expand',
    desc: 'Unrolls a compact circular magnifier button horizontally into an inline pill input with a coral caret. Escape collapses it cleanly back to save header space.',
    spec: 'Expand a circular magnifier trigger horizontally into a pill input with a blinking coral-orange caret; Escape or clear collapses cleanly.',
  },
  {
    num: '36', id: 'reactions', group: 'button', tag: 'BTN', name: 'Reactions',
    desc: 'Pops a crisp floating emoji/symbol picker pill directly above the button on click and applies your chosen icon back onto the trigger. Familiar, lightweight social feedback.',
    spec: 'Click to pop a floating reaction picker pill (♥, smiley, ★) centered above the button; selecting one closes the picker and applies the chosen icon.',
  },

  // ── 37–43: SIGNATURE UI TRANSITIONS (@theecommguy) ───────────────────────
  {
    num: '37', id: 'toggle-squash', group: 'transition', tag: 'UI', name: 'Toggle Squash',
    quote: 'The knob stretches as it slides, then lands round.',
    desc: 'An organic switch whose knob stretches horizontally mid-travel and settles back to a crisp circle with subtle overshoot. Gives basic on/off toggles genuine physical weight.',
    spec: 'Real <button role="switch" aria-checked>. Animate knob translate + scale together (280ms): stretch scaleX(1.26) scaleY(0.84) mid-travel, overshoot ≤ 5%, and land round at exactly 1×1.',
  },
  {
    num: '38', id: 'tab-pill-glide', group: 'transition', tag: 'UI', name: 'Tab Pill Glide',
    quote: 'The front edge moves first, the back catches up.',
    desc: 'A single shared active pill slides behind segmented tabs with the leading edge racing ahead and the trailing edge lagging 75ms behind, stretching fluidly across clicks.',
    spec: 'Single absolute sliding pill behind role="tablist". Measure active tab via getBoundingClientRect(). Give leading edge fast ease-out and lag trailing edge by ~75ms so the pill stretches as it glides.',
  },
  {
    num: '39', id: 'skeleton-handoff', group: 'transition', tag: 'UI', name: 'Skeleton Handoff',
    quote: 'The shimmer itself reveals the content. No hard swap.',
    desc: 'Matches exact final text geometry to prevent layout shift, then dissolves the final shimmer sweep directly into real content. Smooth loading with zero jarring blink.',
    spec: 'Mirror exact content geometry for zero CLS. On arrival, fade the final shimmer sweep directly into real text over 220ms with subtle stagger and aria-busy while loading.',
  },
  {
    num: '40', id: 'button-progress', group: 'transition', tag: 'UI', name: 'Button to Progress',
    quote: 'The button becomes the bar, then turns back.',
    desc: 'Keeps height and width locked so nothing jumps while the CTA itself fills smoothly from left to right and turns into “Done ✓”. Ideal for uploads and form submissions.',
    spec: 'Constant-height button morphing in place into a live progress fill bar (transform: scaleX), resolving cleanly into “Done ✓” (or retry) with zero surrounding layout shift.',
  },
  {
    num: '41', id: 'origin-menu', group: 'transition', tag: 'UI', name: 'Origin-Aware Menu',
    quote: 'It grows from the button you clicked, not nowhere.',
    desc: 'Anchors transform-origin directly to whichever trigger button you clicked so the menu blooms naturally outward from that corner and folds right back into it on close.',
    spec: 'Set transform-origin directly to the clicked trigger corner (top-left or top-right), scaling 0.86→1 + opacity 0→1 over 200ms ease-out. Close reverses cleanly back into the trigger.',
  },
  {
    num: '42', id: 'velocity-tilt', group: 'transition', tag: 'UI', name: 'Velocity Tilt',
    quote: 'The bubble swings with how fast you drag.',
    desc: 'Measures horizontal drag speed in pixels per millisecond and tilts the element up to ±12° proportionally before springing smoothly level on release. Makes drag feel alive.',
    spec: 'Track horizontal pointer velocity (px/ms) during drag via setPointerCapture and apply rotation clamped to ±12° proportional to speed; spring smoothly back to 0° when released.',
  },
  {
    num: '43', id: 'liquid-heart', group: 'transition', tag: 'UI', name: 'Liquid Heart',
    quote: 'It fills like a glass, sloshes, then settles.',
    desc: 'Clips an animated coral wave inside an SVG heart silhouette so liking makes liquid rise, tilt with decaying slosh, and settle full; unliking drains it smoothly back down.',
    spec: 'Clipped SVG heart where coral-orange liquid rises from the bottom, sloshes with decaying tilt/skew over 560ms, and drains smoothly on unlike.',
  },

  // ── 44–58: LANDING PAGE, TRANSITION, SCROLL, TEXT & FX (landing.love) ────
  {
    num: '44', id: 'curtain-wipe', group: 'landing', tag: 'TRN', name: 'Curtain Wipe',
    desc: 'A bold coral panel sweeps horizontally across the viewport, silently swapping the page underneath at full coverage. Classic editorial page transition featured across portfolio sites.',
    spec: 'Page transition: slide a full-viewport accent curtain panel across (translateX -100%→0→100%, 620ms cubic-bezier(0.77,0,0.175,1)); swap the underlying page content at the exact midpoint when fully covered.',
  },
  {
    num: '45', id: 'iris-reveal', group: 'landing', tag: 'TRN', name: 'Iris Reveal',
    desc: 'Expands a circular clip-path wipe outward directly from the exact spot you clicked to reveal the next view. Seamless, spatial, and cinematic without heavy WebGL.',
    spec: 'Page transition: expand clip-path: circle(0% at var(--cx) var(--cy)) → circle(150% at var(--cx) var(--cy)) from the clicked trigger over 560ms ease-out.',
  },
  {
    num: '46', id: 'panel-slide-up', group: 'landing', tag: 'TRN', name: 'Panel Slide Up',
    desc: 'Scales and dims the current page slightly backward as the incoming case-study sheet slides crisply upward into view. Gives flat web routes app-like depth.',
    spec: 'Page transition: scale the outgoing view subtly to 0.92 with reduced opacity while the incoming page panel slides crisply upward (translateY 100%→0) over 480ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '47', id: 'split-text-reveal', group: 'landing', tag: 'TXT', name: 'Split Text Reveal',
    desc: 'Each headline line hides inside an invisible baseline mask and glides cleanly upward with a tight 70ms stagger. Instantly upgrades hero sections over plain fade-ins.',
    spec: 'Hero headline reveal: wrap each line inside an overflow:hidden mask and animate translateY(105%→0) staggered by 70ms per line over 560ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '48', id: 'letter-scramble', group: 'landing', tag: 'TXT', name: 'Letter Scramble',
    desc: 'Cycles uppercase glyphs rapidly on hover or click before locking characters left-to-right onto the real word. High-energy kinetic cue for tech, studio, and interactive headers.',
    spec: 'On hover/click, scramble each character through uppercase glyphs and lock left-to-right onto the final label over ~450ms (~30ms step). Set aria-label to the final string.',
  },
  {
    num: '49', id: 'statement-scrub', group: 'landing', tag: 'TXT', name: 'Statement Scrub',
    desc: 'Keeps statement prose dim at rest and lights up each word sequentially as you scrub or scroll through the section. Guides reading rhythm on story-driven landing pages.',
    spec: 'Scroll-linked statement (inspired by Le:mma Studio): keep prose at low muted opacity (0.22) and illuminate words sequentially to full charcoal/accent as scroll progress advances from 0→1.',
  },
  {
    num: '50', id: 'preloader-counter', group: 'landing', tag: 'LDR', name: 'Preloader Counter',
    desc: 'Counts crisply from 0% to 100% in tabular monospace along a thin progress hairline, then lifts the dark curtain cleanly away to reveal the hero underneath.',
    spec: 'Intro sequence: tabular monospace counter counts 0%→100% synced with a 2px hairline progress bar; once complete, slide the overlay smoothly upward to reveal the hero.',
  },
  {
    num: '51', id: 'marquee-ticker', group: 'landing', tag: 'SCR', name: 'Horizontal Marquee',
    desc: 'A seamless looping typographic strip gliding steadily sideways across the frame with zero seam jump. Hovering pauses it instantly so visitors can read comfortably.',
    spec: 'Seamless infinite ticker: duplicate content track side-by-side and animate translateX(0→-50%) linearly with zero jump; pause gracefully on hover/focus and prefers-reduced-motion.',
  },
  {
    num: '52', id: 'scroll-progress', group: 'landing', tag: 'SCR', name: 'Scroll Progress Bar',
    desc: 'A razor-thin accent bar along the top edge grows proportionally as you scroll down the mini feed. Quiet, functional orientation for long essays and case studies.',
    spec: 'Tie a fixed 2–3px hairline bar at the top edge to scroll depth (transform: scaleX(progress), transform-origin: left) without layout thrashing.',
  },
  {
    num: '53', id: 'parallax-depth', group: 'landing', tag: 'SCR', name: 'Parallax Depth',
    desc: 'Background, middle shape, and foreground label glide at three distinct speeds as the pointer or scroll moves. Adds calm dimensional space using pure GPU transforms.',
    spec: 'Move background, midground and foreground layers at distinct ratios (0.2×, 0.5×, 1×) via transform: translate3d during scroll or fine-pointer movement.',
  },
  {
    num: '54', id: 'card-expand', group: 'landing', tag: 'IMG', name: 'Card Expand Morph',
    desc: 'Clicking a compact preview card expands it seamlessly inside its frame into a full featured state and collapses cleanly back. Eliminates abrupt modal cuts.',
    spec: 'Click a compact card to expand it smoothly inside its frame (or via View Transitions / FLIP transform) into the full feature preview, collapsing cleanly on second click.',
  },
  {
    num: '55', id: 'hover-image-peek', group: 'landing', tag: 'CUR', name: 'Hover Image Peek',
    desc: 'Hovering or focusing rows in a minimal project index pops out a tilted color-coded preview card next to the row. Staple pattern across design-studio portfolios.',
    spec: 'Work/index list rows reveal a floating miniature preview card that cross-fades and tilts as you hover or focus each row.',
  },
  {
    num: '56', id: 'cursor-trail', group: 'landing', tag: 'CUR', name: 'Cursor Trail',
    desc: 'A smooth chain of trailing accent dots glides behind your pointer using lightweight spring interpolation. Gives creative canvases and hero areas a tactile signature feel.',
    spec: 'Render 5–6 lightweight trailing dots that interpolate smoothly (lerp) toward the fine pointer position inside the stage; disable on touch and reduced motion.',
  },
  {
    num: '57', id: 'blur-to-sharp', group: 'landing', tag: 'IMG', name: 'Blur to Sharp',
    desc: 'Media tiles enter slightly enlarged and softly blurred before snapping cleanly into razor-sharp focus. Softer and more photographic than a harsh opacity fade.',
    spec: 'Start image/tile at filter: blur(9px) scale(1.06) opacity(0.6) and sharpen cleanly to blur(0) scale(1) opacity(1) over 520ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '58', id: 'stacked-deck', group: 'landing', tag: '3D', name: 'Stacked Card Deck',
    desc: 'A tilted 3-card stack cycles the front card smoothly off to the back on click while advancing the remaining cards forward. Compact way to browse highlights without carousels.',
    spec: 'Layered perspective card stack with slight offsets and rotations; on click, shift each card slot forward smoothly and tuck the old front card to the back.',
  },

  // ── 59–74: LOCAL PROJECT PATTERNS (taste-skill, digital-suvidha, no borders, SmartLoneZone, bingeit-store) ──
  {
    num: '59', id: 'counter-rolls', group: 'landing', tag: 'TXT', name: 'Counter Rolls',
    desc: 'Digits spin cleanly upward inside clipped vertical odometer strips until locking on the target stat. Great for metrics, proof counters, and milestone reveals.',
    spec: 'Vertical digit reel (overflow:hidden single line-height) translating 0..N smoothly with cubic-bezier(0.22,1,0.36,1) and tabular-nums so widths never jump.',
  },
  {
    num: '60', id: 'word-rotate', group: 'landing', tag: 'TXT', name: 'Word Rotate',
    desc: 'Cycles one highlighted keyword inside a static headline (“Build faster / cleaner / bolder”) through a clipped slot. Adds life to hero copy without shaking the sentence.',
    spec: 'Inline overflow:hidden container cycling 3–4 words upward via translateY percentages on a calm 1.6s–2.4s interval; pause cleanly under prefers-reduced-motion.',
  },
  {
    num: '61', id: 'scribble-draw', group: 'landing', tag: 'SVG', name: 'Scribble Underline',
    desc: 'Draws a hand-sketched coral SVG marker stroke beneath a key word once the headline arrives. Warm human accent spotted in editorial landing pages like Digital Suvidha.',
    spec: 'SVG path beneath key inline word with stroke-dasharray equal to path length, animating stroke-dashoffset from full length to 0 over 650ms ease-out.',
  },
  {
    num: '62', id: 'check-stroke', group: 'transition', tag: 'UI', name: 'Checkmark Draw',
    desc: 'Pairs a gentle circular pop scale with a crisp SVG checkmark path drawing itself from left to right. Unmistakable completion cue after saves, bookings, or payments.',
    spec: 'Pop badge scale(0.7→1.06→1) and draw SVG checkmark stroke-dashoffset 28→0 over 380ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '63', id: 'dashed-path-flow', group: 'landing', tag: 'SVG', name: 'Dashed Path Flow',
    desc: 'Animated dashes march steadily along a thin connector line between two nodes. Instantly visualizes data pipelines, sync states, and step-by-step architecture diagrams.',
    spec: 'SVG <line> or <path> with stroke-dasharray: 6 6 and infinite linear keyframe animating stroke-dashoffset from 0 to -24 (or +24 for reverse flow).',
  },
  {
    num: '64', id: 'icon-crossfade-blur', group: 'transition', tag: 'UI', name: 'Icon Blur Swap',
    desc: 'Exchanges two stateful icons using a subtle blur, scale, and opacity crossfade so switching feels fluid instead of a harsh frame cut. Clean on toggles and action buttons.',
    spec: 'Stack two icons absolutely; animate exiting icon to opacity 0, scale 0.65, filter blur(3px) while entering icon resolves to opacity 1, scale 1, filter blur(0) over 220ms.',
  },
  {
    num: '65', id: 'typing-dots', group: 'transition', tag: 'UI', name: 'Typing Dots',
    desc: 'Three compact dots bounce in a calm staggered sine wave inside a chat bubble to indicate live activity. Universally understood wait state for AI replies and support chats.',
    spec: 'Three 6–7px circles animating translateY(0→-5px→0) + opacity(0.4→1→0.4) over 1s with 140ms stagger delays between dot 1, 2, and 3.',
  },
  {
    num: '66', id: 'live-pulse', group: 'transition', tag: 'UI', name: 'Live Pulse Beacon',
    desc: 'A solid status dot sends a quiet expanding halo ring outward to signal real-time streaming or online status. Draws just enough eye focus without flashing harshly.',
    spec: 'Status dot with pseudo-element ring scaling 1→2.6 and fading opacity 0.6→0 over 1.8s ease-out infinite. Pause under prefers-reduced-motion.',
  },
  {
    num: '67', id: 'picture-develops', group: 'landing', tag: 'IMG', name: 'Picture Develops',
    desc: 'Shifts a card image from muted, desaturated, low-contrast film tone into rich vivid color like a print developing in a darkroom. Subtle and atmospheric on scroll reveals.',
    spec: 'Animate filter from grayscale(1) contrast(0.75) brightness(0.85) to grayscale(0) contrast(1) brightness(1) over 700ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '68', id: 'mask-reveal-x', group: 'landing', tag: 'IMG', name: 'Mask Reveal Wipe',
    desc: 'Unveils a clean banner or featured block from left to right using a sharp rectangular clip-path wipe. Zero blur, zero bounce — crisp architectural entrance.',
    spec: 'Animate clip-path from inset(0 100% 0 0) to inset(0 0% 0 0) over 520ms cubic-bezier(0.22,1,0.36,1) on trigger or viewport entry.',
  },
  {
    num: '69', id: 'letters-assemble', group: 'landing', tag: 'TXT', name: 'Letters Assemble',
    desc: 'Individual letters begin gently scattered in X, Y, and slight rotation before snapping accurately onto a clean headline baseline. Bold opening signature for studio heroes.',
    spec: 'Wrap each glyph in a span with initial translate3d/rotate offsets; transition back to transform:none with 35ms stagger over 520ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '70', id: 'giant-type-pass', group: 'landing', tag: 'SCR', name: 'Giant Type Pass',
    desc: 'Oversized low-contrast display typography glides smoothly behind a crisp foreground pill card. Creates effortless depth and editorial scale without adding clutter.',
    spec: 'Position oversized aria-hidden background text behind content and translateX slowly across a clipped wrapper via scroll progress or gentle linear loop.',
  },
  {
    num: '71', id: 'cursor-spotlight-card', group: 'landing', tag: 'CUR', name: 'Spotlight Card',
    desc: 'A subtle radial light cone tracks your pointer across a matte card surface and illuminates the underlying hairline border. Signature interaction on modern dev-tool grids.',
    spec: 'Update --sx/--sy on pointermove inside @media (hover: hover) and (pointer: fine); overlay radial-gradient(circle 90px at var(--sx) var(--sy), rgba(239,68,35,0.28), transparent 72%).',
  },
  {
    num: '72', id: 'scroll-cue-bounce', group: 'landing', tag: 'SCR', name: 'Scroll Cue Bounce',
    desc: 'A calm downward arrow dips gently every two seconds to invite scrolling below the hero fold. Clear affordance that stops immediately once scrolled or clicked.',
    spec: 'Animate translateY(0→6px→0) with gentle ease-in-out over 1.8s infinite; hide or calm once user scrolls past the fold.',
  },
  {
    num: '73', id: 'floating-drift', group: 'landing', tag: 'FX', name: 'Floating Drift',
    desc: 'Paired miniature UI tags bob slowly in opposite vertical phases with a tiny hint of rotation. Adds quiet life to hero compositions and stationery-style layouts.',
    spec: 'Apply alternating translateY(0→-6px→0) rotate(-1deg→1deg) keyframes over 3.8s–4.4s ease-in-out infinite with offset phase delays.',
  },
  {
    num: '74', id: 'modal-scale-reveal', group: 'landing', tag: 'TRN', name: 'Modal Scale Reveal',
    desc: 'A dimmed backdrop fades gently in while a crisp centered panel lifts slightly and scales from 0.92 to 1. Feels grounded and responsive compared to an instant pop-in.',
    spec: 'Backdrop opacity 0→1 over 180ms; modal panel transform translateY(10px) scale(0.92)→translateY(0) scale(1) + opacity 0→1 over 240ms cubic-bezier(0.22,1,0.36,1).',
  },
];

export function buildAnimationPrompt(anim) {
  return [
    `Implement the "${anim.name}" UI animation in this project.`,
    ...(anim.quote ? [`Motion feel: "${anim.quote}"`] : []),
    '',
    'WHAT IT DOES',
    anim.desc,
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
    'Use this curated list of 74 website animations (buttons, UI transitions, landing page effects, and local project patterns) as a motion reference.',
    'Pick ONLY the 2–5 animations that fit this product — never add all 74 at once.',
    'Follow prefers-reduced-motion, animate transform/opacity/clip-path only, and verify at 320px–1440px.',
    '',
    ...ANIMATIONS.map((a) => `${a.num}. ${a.name} — ${a.spec}`),
  ].join('\n');
}
