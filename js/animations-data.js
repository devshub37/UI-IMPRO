// 74 Pure Website Animations with warm, human, jargon-free descriptions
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
    desc: 'Feels like pushing a real keyboard key. When you click it, the button physically drops into its shadow so every tap feels solid and sure.',
    spec: 'Solid pill button with a hard offset accent shadow (0 5px 0 #ef4423). On press/active, translateY(5px) and collapse shadow to 0 0 0 so the button physically clicks into the page.',
  },
  {
    num: '02', id: 'ripple', group: 'button', tag: 'BTN', name: 'Ripple',
    desc: 'A soft ring spreads out from the exact spot you tapped, just like dropping a pebble in water. It quietly confirms your click without getting in the way.',
    spec: 'On click, spawn an expanding circular coral-orange (#ef4423) ripple centered at pointer (clientX, clientY) inside overflow:hidden pill; scale 0→3.5 and fade opacity over 550ms ease-out.',
  },
  {
    num: '03', id: 'jelly', group: 'button', tag: 'BTN', name: 'Jelly',
    desc: 'Gives your button a friendly little squish and wobble when tapped, flashing warm color for a split second. Fun for playful brands and upbeat actions.',
    spec: 'Elastic squash-and-stretch click feedback using CSS keyframes: scale(1,1) → (1.18,0.82) → (0.88,1.12) → (1.06,0.95) → (1,1) over 520ms with a brief accent flash.',
  },
  {
    num: '04', id: 'magnetic', group: 'button', tag: 'BTN', name: 'Magnetic',
    desc: 'Move your mouse nearby and the button leans gently toward you, like a fridge magnet. When you leave, it floats right back inside its dotted outline.',
    spec: 'Keep a dashed resting outline in place. On pointermove under @media (hover: hover) and (pointer: fine), pull button ±9px toward cursor and shift inner label 1.5× for tactile parallax; spring back on pointerleave.',
  },
  {
    num: '05', id: 'tilt-3d', group: 'button', tag: 'BTN', name: '3D Tilt',
    desc: 'The button gently angles toward your mouse as if it were a real card held in your hand, showing a thin splash of color along its edge. Great for standout buttons.',
    spec: 'Apply perspective(400px) rotateX/rotateY (±14°) tracking pointer position inside button, exposing a crisp coral-orange (#ef4423) side shadow edge; reset smoothly on pointerleave.',
  },
  {
    num: '06', id: 'echo-ring', group: 'button', tag: 'BTN', name: 'Echo Ring',
    desc: 'Sends out two soft outlines like a quiet echo each time you click. It makes actions like Ping, Live, or Send feel heard without shaking the button.',
    spec: 'On click, emit two concentric expanding coral-orange pill outlines radiating outward (scale 1→1.45, opacity 0.8→0) staggered by 120ms for crisp sonar confirmation.',
  },
  {
    num: '07', id: 'fill-sweep', group: 'button', tag: 'BTN', name: 'Fill Sweep',
    desc: 'Color smoothly brushes across the button from left to right when you hover, turning a quiet outline into a bold call to action. Clean, quick, and timeless.',
    spec: 'Outlined pill with pseudo-element fill layer sliding left-to-right (scaleX 0→1, transform-origin left) in coral-orange (#ef4423) on hover while label transitions cleanly to white.',
  },
  {
    num: '08', id: 'border-draw', group: 'button', tag: 'BTN', name: 'Border Draw',
    desc: 'A neat colored pen line races all the way around the button’s edge on hover. Simple, calm, and thoughtful for links you want people to notice without shouting.',
    spec: 'Trace a coral-orange (#ef4423) stroke progressively around the pill perimeter using an overlay SVG <rect> with stroke-dasharray / stroke-dashoffset animated to 0 over 500ms ease-out.',
  },
  {
    num: '09', id: 'shine', group: 'button', tag: 'BTN', name: 'Shine',
    desc: 'A quick flash of light glides across the button while two tiny sparkles twinkle at the corners. Gives upgrade or launch buttons a small touch of polish.',
    spec: 'Sweep a crisp diagonal white/gloss sheen across the pill on hover (translateX -120%→140% skewed -20deg) paired with two tiny 4-point coral-orange sparkles popping at opposite corners.',
  },
  {
    num: '10', id: 'pixel-fill', group: 'button', tag: 'BTN', name: 'Pixel Fill',
    desc: 'Little square blocks light up across the button one after another like a retro arcade screen. Nice way to add personality to games and creative tools.',
    spec: 'Overlay an 8×2 grid of tiny square cells inside overflow:hidden pill; stagger scale(0→1) opacity(0→1) across cells in coral-orange (#ef4423) to create a playful mosaic fill on click/hover.',
  },
  {
    num: '11', id: 'spotlight', group: 'button', tag: 'BTN', name: 'Spotlight',
    desc: 'A warm flashlight glow follows your mouse inside the dark button right behind the text. Subtle enough to feel classy, responsive enough to feel alive.',
    spec: 'Track cursor inside dark pill via CSS custom properties --mx/--my and render a soft radial-gradient(circle 48px at var(--mx) var(--my), #ef4423, transparent) glow behind the crisp label.',
  },
  {
    num: '12', id: 'liquid-fill', group: 'button', tag: 'BTN', name: 'Liquid Fill',
    desc: 'Warm color gently pours up inside the button like filling a cup, turning the text crisp white as it rises. Feels soft, natural, and easy on the eyes.',
    spec: 'Rise a coral-orange (#ef4423) liquid layer with an undulating SVG wave top edge from bottom to top inside the outlined pill on hover/click while text flips to white.',
  },
  {
    num: '13', id: 'text-roll', group: 'button', tag: 'BTN', name: 'Text Roll',
    desc: 'The words smoothly roll upward out of view as a fresh colored copy spins right into place, like a vintage flip board. Crisp and neat on menus and buttons.',
    spec: 'Stack two identical labels inside an overflow:hidden line-height container; on hover/click translateY(-100%) so the original text rolls upward out and coral-orange copy rolls cleanly in.',
  },
  {
    num: '14', id: 'arrow-slide', group: 'button', tag: 'BTN', name: 'Arrow Slide',
    desc: 'The little arrow leans slightly forward and lights up in accent color when you hover. A tiny nudge that gently invites people to keep going.',
    spec: 'Shift the trailing → arrow +6px rightward and transition its color to coral-orange (#ef4423) on hover with cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '15', id: 'flip', group: 'button', tag: 'BTN', name: 'Flip',
    desc: 'Tap the button and it flips over like a playing card to say “Thanks!” on the back. Turns a routine click into a small, warm surprise.',
    spec: '3D card-flip button (transform-style: preserve-3d, backface-visibility: hidden) rotating rotateX(180deg) on click to reveal a coral-orange (#ef4423) back face reading “Thanks!”.',
  },
  {
    num: '16', id: 'peel', group: 'button', tag: 'BTN', name: 'Peel',
    desc: 'Slides back like peeling a sticker off a notebook to peek at a hidden heart underneath. Sweet little detail for rewards, promos, or reveal moments.',
    spec: 'Corner-peel flap effect inside the pill revealing a vibrant coral-orange underside with a white heart icon as the triangular corner lifts smoothly on hover or click.',
  },
  {
    num: '17', id: 'tooltip', group: 'button', tag: 'BTN', name: 'Tooltip',
    desc: 'A handy little shortcut tag (“Ctrl + S”) pops up softly above the button when you hover or tab to it. Teaches helpful shortcuts without crowding the screen.',
    spec: 'Float a crisp coral-orange (#ef4423) shortcut pill (“Ctrl + S”) centered above the button on hover/focus with opacity 0→1 and translateY(6px→0) over 180ms ease-out.',
  },
  {
    num: '18', id: 'gooey-split', group: 'button', tag: 'BTN', name: 'Gooey Split',
    desc: 'A handy round “+” button gently pops right out of the side of the main button when you click or hover. Keeps things tidy while keeping extra options close.',
    spec: 'On click/hover, smoothly detach a circular coral-orange “+” button rightward from the primary pill using an elastic spring offset.',
  },
  {
    num: '19', id: 'load-to-check', group: 'button', tag: 'BTN', name: 'Load to Check',
    desc: 'The button folds into a small spinning circle while working, then turns into a happy checkmark right when it finishes. You never have to wonder if your click worked.',
    spec: 'On click, morph the pill width smoothly into a circle, spin a coral-orange (#ef4423) loading ring for ~900ms, then resolve into a solid coral-orange circle with an animated checkmark stroke.',
  },
  {
    num: '20', id: 'download', group: 'button', tag: 'BTN', name: 'Download',
    desc: 'Fills up left to right with a live percentage while your file downloads, then smiles with “✓ Got it”. Much calmer than staring at a frozen button.',
    spec: 'Show a coral-orange progress fill bar sweeping 0%→100% with live tabular percentage counter, then resolve cleanly to “✓ Got it”.',
  },
  {
    num: '21', id: 'hold-confirm', group: 'button', tag: 'BTN', name: 'Hold to Confirm',
    desc: 'Press and hold for a moment to fill the outline around the button — let go early and it drains right back. Prevents accidental deletes and rushed clicks.',
    spec: 'Press-and-hold (700ms): draws a coral-orange SVG progress ring around the pill border while held; releasing early smoothly drains back, full hold confirms with “✓”. Support Space/Enter.',
  },
  {
    num: '22', id: 'slide-unlock', group: 'button', tag: 'BTN', name: 'Slide to Unlock',
    desc: 'Slide the little lock across the button and color follows right behind until it clicks open. A familiar, intentional step for important mobile actions.',
    spec: 'Draggable/clickable circular knob sliding across a pill track while filling coral-orange behind it; unlocks cleanly to “Open”. Supports click/keyboard activation too.',
  },
  {
    num: '23', id: 'copied', group: 'button', tag: 'BTN', name: 'Copied',
    desc: 'Right when you click Copy, the button flips cleanly to “✓ Copied” for a second so you immediately know the text is safely on your clipboard.',
    spec: 'On click, swap copy icon & label cleanly into a crisp coral-orange (#ef4423) checkmark + “Copied” state, then reset back after 1.6s. Announce via role="status".',
  },
  {
    num: '24', id: 'error-shake', group: 'button', tag: 'BTN', name: 'Error Shake',
    desc: 'Gives a quick little side-to-side head shake and turns red to say “Nope” when something isn’t quite right. Friendly feedback you notice instantly.',
    spec: 'Flash coral-orange (#ef4423), change label to “Nope”, and run a crisp horizontal shake keyframe (0 → -7px → 7px → -5px → 5px → 0) over 420ms; reset cleanly afterward.',
  },
  {
    num: '25', id: 'like-burst', group: 'button', tag: 'BTN', name: 'Like Burst',
    desc: 'Turns the heart bright coral, pops a quick ring of confetti dots, and ticks the count up by one. Makes liking something feel genuinely rewarding.',
    spec: 'Toggle heart fill to coral-orange (#ef4423), pop scale 1→1.3→1, emit 8 radial dot bursts outward, and increment counter optimistically with aria-pressed.',
  },
  {
    num: '26', id: 'add-to-cart', group: 'button', tag: 'BTN', name: 'Add to Cart',
    desc: 'Nudges the shopping cart icon forward and switches smoothly to “Added” right in place. Shoppers get instant reassurance without an annoying popup.',
    spec: 'Slide a compact cart icon smoothly across the pill left-to-right on click, cross-fading text to coral-orange “Added” with subtle checkmark bounce.',
  },
  {
    num: '27', id: 'send', group: 'button', tag: 'BTN', name: 'Send',
    desc: 'The tiny paper plane lights up and flies off into the corner while the button reads “Sent!”. Makes sending a message feel lighthearted and clear.',
    spec: 'Turn the trailing paper-plane icon coral-orange (#ef4423) and launch it diagonally up-right (translate 24px,-20px + scale 0.6 + fade) while text updates cleanly to “Sent!”.',
  },
  {
    num: '28', id: 'delete-drop', group: 'button', tag: 'BTN', name: 'Delete',
    desc: 'One by one, each letter tumbles gently down toward the trash icon and disappears. Gives a serious action a clear, unmistakable visual cue.',
    spec: 'On click, animate each letter of “Delete” tumbling downward and fading while rotating in coral-orange (#ef4423).',
  },
  {
    num: '29', id: 'bell-ring', group: 'button', tag: 'BTN', name: 'Bell Ring',
    desc: 'The little bell rocks back and forth like it’s really ringing and pops up a neat red “3” badge on the corner. Friendly way to catch your eye.',
    spec: 'Swing the bell icon around transform-origin: top center (-18° → 16° → -10° → 6° → 0°) and pop a coral-orange notification count badge (“3”) at the top-right corner.',
  },
  {
    num: '30', id: 'confetti', group: 'button', tag: 'BTN', name: 'Confetti',
    desc: 'Celebrates big moments by flipping to “Yay!” and popping a quick burst of colorful paper bits upward. Save this one for real wins like claiming a reward.',
    spec: 'On click, flip label to “Yay!” and burst 12 lightweight dark + coral-orange confetti particles upward along parabolic arcs fading smoothly over 700ms.',
  },
  {
    num: '31', id: 'day-night', group: 'button', tag: 'BTN', name: 'Day / Night',
    desc: 'Slides smoothly from a sunny warm cream switch to a cozy dark moon switch with a gentle tap. Anyone immediately understands it changes the theme.',
    spec: 'Pill theme switch sliding knob cleanly between warm cream day state (coral-orange sun) and dark charcoal night state (crescent moon).',
  },
  {
    num: '32', id: 'play-pause', group: 'button', tag: 'BTN', name: 'Play / Pause',
    desc: 'Flips from Play to Pause and wakes up four bouncing music bars right beside it. You can tell it’s playing even before you hear a sound.',
    spec: 'Toggle play triangle cleanly into pause bars beside 4 animated coral-orange audio equalizer bars bouncing smoothly while active.',
  },
  {
    num: '33', id: 'stepper', group: 'button', tag: 'BTN', name: 'Stepper',
    desc: 'Starts as a clean, simple “Add” button and opens into “− 1 +” the moment you tap it. Shrinks right back down if you go back to zero.',
    spec: 'Click “Add” to morph the pill seamlessly into a compact quantity stepper (“−  1  +”) with a coral-orange “+” button; returns to “Add” at 0.',
  },
  {
    num: '34', id: 'share-split', group: 'button', tag: 'BTN', name: 'Share Split',
    desc: 'Opens one simple “Share” button into three tiny round icons for link, email, and chat. Keeps your page uncluttered until someone wants to share.',
    spec: 'Click “Share” to smoothly split the pill into three circular icon buttons (link, email, message) fanning out evenly with coral-orange hover accents.',
  },
  {
    num: '35', id: 'search-expand', group: 'button', tag: 'BTN', name: 'Search Expand',
    desc: 'A tidy little magnifying glass stretches right out into a typing box when clicked, and folds neatly back when you press Escape. Saves tons of header space.',
    spec: 'Expand a circular magnifier trigger horizontally into a pill input with a blinking coral-orange caret; Escape or clear collapses cleanly.',
  },
  {
    num: '36', id: 'reactions', group: 'button', tag: 'BTN', name: 'Reactions',
    desc: 'Pops up a tiny row of moods right above the button so you can pick one in a tap. Familiar, cozy, and keeps your buttons compact.',
    spec: 'Click to pop a floating reaction picker pill (♥, smiley, ★) centered above the button; selecting one closes the picker and applies the chosen icon.',
  },

  // ── 37–43: SIGNATURE UI TRANSITIONS (@theecommguy) ───────────────────────
  {
    num: '37', id: 'toggle-squash', group: 'transition', tag: 'UI', name: 'Toggle Squash',
    quote: 'The knob stretches as it slides, then lands round.',
    desc: 'The round switch knob stretches a tiny bit as it hurries across, then pops cleanly back into a circle. Gives even a plain setting switch a joyful bounce.',
    spec: 'Real <button role="switch" aria-checked>. Animate knob translate + scale together (280ms): stretch scaleX(1.26) scaleY(0.84) mid-travel, overshoot ≤ 5%, and land round at exactly 1×1.',
  },
  {
    num: '38', id: 'tab-pill-glide', group: 'transition', tag: 'UI', name: 'Tab Pill Glide',
    quote: 'The front edge moves first, the back catches up.',
    desc: 'The highlight glides behind your tabs like a drop of water — the front rushes ahead while the back catches up softly a split second later.',
    spec: 'Single absolute sliding pill behind role="tablist". Measure active tab via getBoundingClientRect(). Give leading edge fast ease-out and lag trailing edge by ~75ms so the pill stretches as it glides.',
  },
  {
    num: '39', id: 'skeleton-handoff', group: 'transition', tag: 'UI', name: 'Skeleton Handoff',
    quote: 'The shimmer itself reveals the content. No hard swap.',
    desc: 'Soft glowing placeholder bars gently melt straight into the real words once loaded. No ugly flash, no page jumping, just one calm handoff.',
    spec: 'Mirror exact content geometry for zero CLS. On arrival, fade the final shimmer sweep directly into real text over 220ms with subtle stagger and aria-busy while loading.',
  },
  {
    num: '40', id: 'button-progress', group: 'transition', tag: 'UI', name: 'Button to Progress',
    quote: 'The button becomes the bar, then turns back.',
    desc: 'Instead of spawning a separate spinner elsewhere, the button itself smoothly fills from left to right and says “Done ✓”. Nothing around it even budges.',
    spec: 'Constant-height button morphing in place into a live progress fill bar (transform: scaleX), resolving cleanly into “Done ✓” (or retry) with zero surrounding layout shift.',
  },
  {
    num: '41', id: 'origin-menu', group: 'transition', tag: 'UI', name: 'Origin-Aware Menu',
    quote: 'It grows from the button you clicked, not nowhere.',
    desc: 'The menu unfolds directly out of the button you just tapped and tucks straight back inside when closed. Your eyes immediately know where it came from.',
    spec: 'Set transform-origin directly to the clicked trigger corner (top-left or top-right), scaling 0.86→1 + opacity 0→1 over 200ms ease-out. Close reverses cleanly back into the trigger.',
  },
  {
    num: '42', id: 'velocity-tilt', group: 'transition', tag: 'UI', name: 'Velocity Tilt',
    quote: 'The bubble swings with how fast you drag.',
    desc: 'Drag quickly and the bubble leans sideways with your speed; let go and it gently levels itself out. Makes dragging feel genuinely playful and physical.',
    spec: 'Track horizontal pointer velocity (px/ms) during drag via setPointerCapture and apply rotation clamped to ±12° proportional to speed; spring smoothly back to 0° when released.',
  },
  {
    num: '43', id: 'liquid-heart', group: 'transition', tag: 'UI', name: 'Liquid Heart',
    quote: 'It fills like a glass, sloshes, then settles.',
    desc: 'Like a tiny glass of water, color rises up inside the heart, sloshes playfully side to side, and settles full — then drains right back out if you tap again.',
    spec: 'Clipped SVG heart where coral-orange liquid rises from the bottom, sloshes with decaying tilt/skew over 560ms, and drains smoothly on unlike.',
  },

  // ── 44–58: LANDING PAGE, TRANSITION, SCROLL, TEXT & FX (landing.love) ────
  {
    num: '44', id: 'curtain-wipe', group: 'landing', tag: 'TRN', name: 'Curtain Wipe',
    desc: 'A warm solid curtain sweeps briskly across the screen and swaps the page behind it while covered. Feels just like turning a scene in a short film.',
    spec: 'Page transition: slide a full-viewport accent curtain panel across (translateX -100%→0→100%, 620ms cubic-bezier(0.77,0,0.175,1)); swap the underlying page content at the exact midpoint when fully covered.',
  },
  {
    num: '45', id: 'iris-reveal', group: 'landing', tag: 'TRN', name: 'Iris Reveal',
    desc: 'The next page opens up as a smooth growing circle starting right where you clicked. Feels effortless, natural, and connected to your tap.',
    spec: 'Page transition: expand clip-path: circle(0% at var(--cx) var(--cy)) → circle(150% at var(--cx) var(--cy)) from the clicked trigger over 560ms ease-out.',
  },
  {
    num: '46', id: 'panel-slide-up', group: 'landing', tag: 'TRN', name: 'Panel Slide Up',
    desc: 'The current page quietly steps back while the new one slides cleanly up in front like a fresh sheet of paper. Gives websites a calm, layered feel.',
    spec: 'Page transition: scale the outgoing view subtly to 0.92 with reduced opacity while the incoming page panel slides crisply upward (translateY 100%→0) over 480ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '47', id: 'split-text-reveal', group: 'landing', tag: 'TXT', name: 'Split Text Reveal',
    desc: 'Each line of your headline glides softly up from behind an invisible edge, one right after another. Makes a welcome message feel crisp and carefully crafted.',
    spec: 'Hero headline reveal: wrap each line inside an overflow:hidden mask and animate translateY(105%→0) staggered by 70ms per line over 560ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '48', id: 'letter-scramble', group: 'landing', tag: 'TXT', name: 'Letter Scramble',
    desc: 'Letters quickly flutter through random characters before clicking neatly into the real word. Brings a spark of fun energy to tech and studio titles.',
    spec: 'On hover/click, scramble each character through uppercase glyphs and lock left-to-right onto the final label over ~450ms (~30ms step). Set aria-label to the final string.',
  },
  {
    num: '49', id: 'statement-scrub', group: 'landing', tag: 'TXT', name: 'Statement Scrub',
    desc: 'Starts with soft faded words that light up darkly one by one as you read down or slide along. Helps big storytelling lines unfold at a calm pace.',
    spec: 'Scroll-linked statement (inspired by Le:mma Studio): keep prose at low muted opacity (0.22) and illuminate words sequentially to full charcoal/accent as scroll progress advances from 0→1.',
  },
  {
    num: '50', id: 'preloader-counter', group: 'landing', tag: 'LDR', name: 'Preloader Counter',
    desc: 'A simple counter ticks quickly to 100% beside a thin filling line, then lifts cleanly away to show the page. Sets an intentional tone in the first second.',
    spec: 'Intro sequence: tabular monospace counter counts 0%→100% synced with a 2px hairline progress bar; once complete, slide the overlay smoothly upward to reveal the hero.',
  },
  {
    num: '51', id: 'marquee-ticker', group: 'landing', tag: 'SCR', name: 'Horizontal Marquee',
    desc: 'Words drift steadily sideways in one endless smooth ribbon — and pause right away if you rest your mouse on them so they’re easy to read.',
    spec: 'Seamless infinite ticker: duplicate content track side-by-side and animate translateX(0→-50%) linearly with zero jump; pause gracefully on hover/focus and prefers-reduced-motion.',
  },
  {
    num: '52', id: 'scroll-progress', group: 'landing', tag: 'SCR', name: 'Scroll Progress Bar',
    desc: 'A thin colored line quietly stretches across the top as you read down the page. Gives readers an instant sense of how much story is left.',
    spec: 'Tie a fixed 2–3px hairline bar at the top edge to scroll depth (transform: scaleX(progress), transform-origin: left) without layout thrashing.',
  },
  {
    num: '53', id: 'parallax-depth', group: 'landing', tag: 'SCR', name: 'Parallax Depth',
    desc: 'Shapes in the back drift slowly while items up front move a bit faster, creating gentle layers of depth — just like looking out a train window.',
    spec: 'Move background, midground and foreground layers at distinct ratios (0.2×, 0.5×, 1×) via transform: translate3d during scroll or fine-pointer movement.',
  },
  {
    num: '54', id: 'card-expand', group: 'landing', tag: 'IMG', name: 'Card Expand Morph',
    desc: 'Click a small preview card and it gracefully opens up to fill the whole space right where it sits — click again and it folds calmly back down.',
    spec: 'Click a compact card to expand it smoothly inside its frame (or via View Transitions / FLIP transform) into the full feature preview, collapsing cleanly on second click.',
  },
  {
    num: '55', id: 'hover-image-peek', group: 'landing', tag: 'CUR', name: 'Hover Image Peek',
    desc: 'Rest your mouse on any project row and a cute tilted thumbnail card peeks out right beside it. Lets people preview work without clicking back and forth.',
    spec: 'Work/index list rows reveal a floating miniature preview card that cross-fades and tilts as you hover or focus each row.',
  },
  {
    num: '56', id: 'cursor-trail', group: 'landing', tag: 'CUR', name: 'Cursor Trail',
    desc: 'A delicate trail of shrinking dots chases your cursor softly across the box. A fun signature touch for playful portfolios and hero banners.',
    spec: 'Render 5–6 lightweight trailing dots that interpolate smoothly (lerp) toward the fine pointer position inside the stage; disable on touch and reduced motion.',
  },
  {
    num: '57', id: 'blur-to-sharp', group: 'landing', tag: 'IMG', name: 'Blur to Sharp',
    desc: 'Photos drift in softly blurred like a camera finding focus, then snap cleanly sharp. Much warmer and more cinematic than a plain pop-in.',
    spec: 'Start image/tile at filter: blur(9px) scale(1.06) opacity(0.6) and sharpen cleanly to blur(0) scale(1) opacity(1) over 520ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '58', id: 'stacked-deck', group: 'landing', tag: '3D', name: 'Stacked Card Deck',
    desc: 'Tap the front card to toss it neatly to the back of the pile while the next card steps forward. A tidy, fun way to flip through highlights.',
    spec: 'Layered perspective card stack with slight offsets and rotations; on click, shift each card slot forward smoothly and tuck the old front card to the back.',
  },

  // ── 59–74: LOCAL PROJECT PATTERNS ────────────────────────────────────────
  {
    num: '59', id: 'counter-rolls', group: 'landing', tag: 'TXT', name: 'Counter Rolls',
    desc: 'Numbers climb smoothly upward like an old car odometer before stopping at the final count. Gives real stats and milestones a quiet little drumroll.',
    spec: 'Vertical digit reel or smooth tabular count-up to target stat using cubic-bezier(0.22,1,0.36,1) and tabular-nums so widths never jump.',
  },
  {
    num: '60', id: 'word-rotate', group: 'landing', tag: 'TXT', name: 'Word Rotate',
    desc: 'Keeps your sentence steady while swapping just one colorful word inside it every click or beat. Shows multiple ideas without taking up extra lines.',
    spec: 'Inline overflow:hidden container cycling 3–4 words upward via translateY percentages on a calm 1.6s–2.4s interval; pause cleanly under prefers-reduced-motion.',
  },
  {
    num: '61', id: 'scribble-draw', group: 'landing', tag: 'SVG', name: 'Scribble Underline',
    desc: 'A hand-drawn marker line sketches itself under your favorite word, like circling it on notebook paper. Brings warmth and human personality to headings.',
    spec: 'SVG path beneath key inline word with stroke-dasharray equal to path length, animating stroke-dashoffset from full length to 0 over 650ms ease-out.',
  },
  {
    num: '62', id: 'check-stroke', group: 'transition', tag: 'UI', name: 'Checkmark Draw',
    desc: 'A bright circle pops gently into place while a crisp checkmark draws itself in one smooth brushstroke. A reassuring “all done!” moment after any save.',
    spec: 'Pop badge scale(0.7→1.06→1) and draw SVG checkmark stroke-dashoffset 28→0 over 380ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '63', id: 'dashed-path-flow', group: 'landing', tag: 'SVG', name: 'Dashed Path Flow',
    desc: 'Tiny dashes gently march forward along a line connecting two steps, showing right away that things are moving from start to finish.',
    spec: 'SVG <line> or <path> with stroke-dasharray: 6 6 and infinite linear keyframe animating stroke-dashoffset from 0 to -24.',
  },
  {
    num: '64', id: 'icon-crossfade-blur', group: 'transition', tag: 'UI', name: 'Icon Blur Swap',
    desc: 'One icon softly melts away while the new one gently sharpens into focus in the same spot. Feels way smoother than a sudden blink between icons.',
    spec: 'Stack two icons absolutely; animate exiting icon to opacity 0, scale 0.65, filter blur(3px) while entering icon resolves to opacity 1, scale 1, filter blur(0) over 220ms.',
  },
  {
    num: '65', id: 'typing-dots', group: 'transition', tag: 'UI', name: 'Typing Dots',
    desc: 'Three little dots gently hop up and down in a wave inside a chat bubble. Everyone knows straight away that a real reply is on its way.',
    spec: 'Three 6–7px circles animating translateY(0→-5px→0) + opacity(0.4→1→0.4) over 1s with 140ms stagger delays.',
  },
  {
    num: '66', id: 'live-pulse', group: 'transition', tag: 'UI', name: 'Live Pulse Beacon',
    desc: 'A calm little colored dot sends out a soft breathing ring to show something is happening live right now — without feeling noisy or distracting.',
    spec: 'Status dot with pseudo-element ring scaling 1→2.6 and fading opacity 0.6→0 over 1.8s ease-out infinite. Pause under prefers-reduced-motion.',
  },
  {
    num: '67', id: 'picture-develops', group: 'landing', tag: 'IMG', name: 'Picture Develops',
    desc: 'Starts like a quiet black-and-white print and gently blooms into full rich color, just like watching an instant photo develop in your hand.',
    spec: 'Animate filter from grayscale(1) contrast(0.75) brightness(0.85) to grayscale(0) contrast(1) brightness(1) over 700ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '68', id: 'mask-reveal-x', group: 'landing', tag: 'IMG', name: 'Mask Reveal Wipe',
    desc: 'Pulls back an invisible curtain straight across a banner from left to right. Clean, sharp, and confident — with zero wobble or fluff.',
    spec: 'Animate clip-path from inset(0 100% 0 0) to inset(0 0% 0 0) over 520ms cubic-bezier(0.22,1,0.36,1) on trigger or viewport entry.',
  },
  {
    num: '69', id: 'letters-assemble', group: 'landing', tag: 'TXT', name: 'Letters Assemble',
    desc: 'Scattered letters drift cheerfully into line from every angle and settle cleanly side by side. A fun, confident opening move for any big title.',
    spec: 'Wrap each glyph in a span with initial translate3d/rotate offsets; transition back to transform:none with 35ms stagger over 520ms cubic-bezier(0.22,1,0.36,1).',
  },
  {
    num: '70', id: 'giant-type-pass', group: 'landing', tag: 'SCR', name: 'Giant Type Pass',
    desc: 'Big soft lettering drifts slowly behind a bold front badge, adding calm depth and an editorial magazine feel without crowding the screen.',
    spec: 'Position oversized aria-hidden background text behind content and translateX slowly across a clipped wrapper via scroll progress or gentle linear loop.',
  },
  {
    num: '71', id: 'cursor-spotlight-card', group: 'landing', tag: 'CUR', name: 'Spotlight Card',
    desc: 'A soft warm glow glides over the card surface right under your mouse, bringing quiet dark sections to life the moment you explore them.',
    spec: 'Update --sx/--sy on pointermove inside @media (hover: hover) and (pointer: fine); overlay radial-gradient(circle 90px at var(--sx) var(--sy), rgba(239,68,35,0.28), transparent 72%).',
  },
  {
    num: '72', id: 'scroll-cue-bounce', group: 'landing', tag: 'SCR', name: 'Scroll Cue Bounce',
    desc: 'A friendly arrow dips gently down and back up to invite visitors to keep exploring below. Simple, helpful, and never annoying.',
    spec: 'Animate translateY(0→6px→0) with gentle ease-in-out over 1.8s infinite; hide or calm once user scrolls past the fold.',
  },
  {
    num: '73', id: 'floating-drift', group: 'landing', tag: 'FX', name: 'Floating Drift',
    desc: 'Two little paper notes bob gently up and down at opposite rhythms, like resting on a warm breeze. Gives still layouts subtle life.',
    spec: 'Apply alternating translateY(0→-6px→0) rotate(-1deg→1deg) keyframes over 3.8s–4.4s ease-in-out infinite with offset phase delays.',
  },
  {
    num: '74', id: 'modal-scale-reveal', group: 'landing', tag: 'TRN', name: 'Modal Scale Reveal',
    desc: 'The background softly dims as a tidy white card lifts gently into place right in front of you. Feels calm and grounded instead of popping in abruptly.',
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
