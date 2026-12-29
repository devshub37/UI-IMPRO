<p align="center">
  <a href="https://ui-impro.vercel.app">
    <img src="./assets/readme/hero.svg" alt="UI IMPRO — Make Your UI Feel Alive. 132 website animations, live demos, and one-click copyable prompts." width="100%">
  </a>
</p>

<p align="center">
  <a href="https://ui-impro.vercel.app"><strong>LIVE DEMO</strong></a>
  &nbsp;·&nbsp;
  <a href="#all-14-sections"><strong>14 SECTIONS</strong></a>
  &nbsp;·&nbsp;
  <a href="#how-it-works"><strong>HOW IT WORKS</strong></a>
  &nbsp;·&nbsp;
  <a href="#site-chrome-effects"><strong>SITE CHROME</strong></a>
  &nbsp;·&nbsp;
  <a href="#run-locally"><strong>RUN LOCALLY</strong></a>
  &nbsp;·&nbsp;
  <a href="#sources"><strong>SOURCES</strong></a>
</p>

<p align="center">
  A single-page interactive specimen showcasing <strong>132 pure website animations</strong> across <strong>14 categories</strong> — dressed in warm ruled stationery, cream specimen sheets, charcoal ink, and coral accents. Try any live demo, bundle favorites in your cart, and copy implementation-ready prompts in one click.
</p>

---

## Highlights

| Live specimen grid | One-click prompts | Multi-select cart | Instant browse |
| :--- | :--- | :--- | :--- |
| Hover, click, drag, or let **Auto wave** ripple asynchronously across visible demos every `1.15s`. | Every card copies a structured prompt with plain-English notes, exact CSS/motion specs, and accessibility guardrails. | Tap **`+`** on any cards to save them in **Your cart** (`localStorage`) and copy the whole bundle from the slide-over drawer. | Slide smoothly between categories with the **Tab Pill Glide** bar, **`More +7`** mega menu, or expanding search pill. |

---

## All 14 Sections

<p align="center">
  <img src="./assets/readme/catalog-poster.svg" alt="UI IMPRO Specimen Sheet Index — all 14 animation categories with their exact solid badge colors and demo counts." width="100%">
</p>

| # | Tag | Section | Count | Animations |
| :---: | :---: | :--- | :---: | :--- |
| `01` | `BTN` | **Buttons & Micro-Interactions** | `36` | Press Down, Ripple, Jelly, Magnetic, 3D Tilt, Echo Ring, Fill Sweep, Border Draw, Shine, Pixel Fill, Spotlight, Liquid Fill, Text Roll, Arrow Slide, Flip, Peel, Tooltip, Gooey Split, Load to Check, Download, Hold to Confirm, Slide to Unlock, Copied, Error Shake, Like Burst, Add to Cart, Send, Delete, Bell Ring, Confetti, Day / Night, Play / Pause, Stepper, Share Split, Search Expand, Reactions |
| `02` | `UI` | **UI Controls & Menus** | `18` | Toggle Squash, Tab Pill Glide, Skeleton Handoff, Button to Progress, Origin-Aware Menu, Velocity Tilt, Liquid Heart, Checkmark Draw, Icon Blur Swap, Typing Dots, Live Pulse Beacon, Underline Tab Slide, Chevron Mega Menu, Device Frame Morph, Card Hover Action, Row Info Peek, Avatar Stack Fan, Star Rating Pop |
| `03` | `TXT` | **Text & Typography** | `9` | Split Text Reveal, Letter Scramble, Statement Scrub, Counter Rolls, Word Rotate, Letters Assemble, Typing Prompt, Blur Verb Swap, Text Blur Reveal |
| `04` | `SCR` | **Scroll & Parallax** | `9` | Horizontal Marquee, Scroll Progress Bar, Parallax Depth, Giant Type Pass, Scroll Cue Bounce, Scroll Journey Line, Stacking Cards, Bottom Fade Scrim, Horizontal Scroll Strip |
| `05` | `TRN` | **Page & Overlay Transitions** | `6` | Curtain Wipe, Iris Reveal, Panel Slide Up, Modal Scale Reveal, Frosted Glass Focus, Drawer Slide-Over |
| `06` | `CUR` | **Cursor & Pointer FX** | `6` | Hover Image Peek, Cursor Trail, Spotlight Card, Neon Tubes Cursor, Force Field Grid, Custom Cursor Morph |
| `07` | `IMG` | **Image & Media Reveals** | `6` | Card Expand Morph, Blur to Sharp, Picture Develops, Mask Reveal Wipe, Before / After Slider, Ken Burns Slow Zoom |
| `08` | `LDR` | **Loaders & Progress** | `6` | Preloader Counter, Orbit Ring Spinner, Pulse Skeleton Card, Step Progress Tracker, Circular Progress Ring, Wave Bars Loader |
| `09` | `SVG` | **SVG & Path Drawing** | `6` | Scribble Underline, Dashed Path Flow, Hamburger to X, Hand-Drawn Circle, Route Pin Draw, Logo Signature Draw |
| `10` | `3D` | **3D & Perspective** | `6` | Stacked Card Deck, 3D Info Flip Card, Isometric Layer Lift, Rotating 3D Cube, Coverflow Tilt Strip, Perspective Door Open |
| `11` | `FX` | **Ambient & Background FX** | `6` | Floating Drift, Aurora Mesh Glow, Liquid Ether Blob, Border Beam Orbit, Gradient Mesh Drift, Floating Particles |
| `12` | `DATA` | **Charts & Data Viz** | `6` | Bar Chart Grow, Donut Ring Sweep, Sparkline Draw, KPI Delta Tick, Progress Meter Gauge, Heatmap Wave |
| `13` | `FRM` | **Forms & Inputs** | `6` | Floating Label Input, Password Peek Toggle, OTP Code Advance, Tag Chip Pop, Range Value Bubble, Validation Check |
| `14` | `LYT` | **Layout, Lists & Feedback** | `6` | Smooth Accordion, Toast Slide Stack, List Item Slide-In, Grid Filter Reflow, Swipe to Dismiss, Notification Banner |

---

## How It Works

Each specimen card supports three copy modes powered by `js/animations-data.js`:

- **Single card (`Copy`)** — copies `WHAT IT DOES`, `SPEC`, and `GUARDRAILS` for that animation.
- **Selected bundle (`+` → `Your cart`)** — collects multiple animations across sections (persisted under `ui-impro-cart-v1`) and copies them together via **Copy selected prompts**.
- **Entire section (`Copy N prompts`)** — copies a section reference sheet from its footer.

Every generated prompt includes these guardrails:
- Animate `transform`, `opacity`, or `clip-path` only (no layout thrashing).
- Scope hover and pointer tracking to `@media (hover: hover) and (pointer: fine)`.
- Respect `prefers-reduced-motion: reduce` (instant state change or `<= 100ms` fade).
- Preserve accessible semantic HTML (`<button>`, ARIA states, visible `:focus-visible` ring).
- Match the target project's existing colors, radius, and typography tokens.

<details>
<summary><strong>Preview a copied prompt (<code>01 · Press Down</code>)</strong></summary>

```text
Implement the "Press Down" UI animation in this project.

WHAT IT DOES
Feels like pushing a real keyboard key. When you click it, the button physically drops into its shadow so every tap feels solid and sure.

SPEC
Solid pill button with a hard offset accent shadow (0 5px 0 #ef4423). On press/active, translateY(5px) and collapse shadow to 0 0 0 so the button physically clicks into the page.

GUARDRAILS
- Animate transform, opacity, or clip-path only (no layout thrashing).
- Keep hover/pointer tracking inside @media (hover: hover) and (pointer: fine).
- Respect prefers-reduced-motion: reduce (instant state change or <= 100ms fade).
- Preserve accessible semantic HTML (<button>, ARIA states, visible :focus-visible ring).
- Match the project’s existing colors, radius, and typography tokens.
```

</details>

---

## Site Chrome Effects

The specimen page dogfoods curated animations from its own catalog:

- **Magnetic (`#04`)** on the `UI` brand mark
- **Press Down (`#01`) + Shine (`#09`)** on **Your cart**, paired with a slide-over **Drawer Slide-Over (`#94`)** and spring-bumped count badge
- **Scroll Progress Bar (`#52`)** pinned beneath the sticky cream header
- **Split Text Reveal (`#47`)** in the pink ruled-paper hero
- **Jelly (`#03`) + Live Pulse Beacon (`#66`)** on the left-aligned blue **Auto wave** button
- **Search Expand (`#35`)** on the right-aligned expanding charcoal search pill
- **Tab Pill Glide (`#38`), Chevron Mega Menu (`#86`), Origin-Aware Menu (`#41`), Spotlight Card (`#71`) & Arrow Slide (`#14`)** on the compact filter bar and `More +7` dropdown
- **List Item Slide-In (`#129`)** on section sheets, **Text Roll (`#13`)** on `↑ Top` links, and **Toast Slide Stack (`#128`)** on notifications
- **Reduced motion guard** — `prefers-reduced-motion: reduce` turns off Auto wave by default and collapses chrome/demo transitions

---

## Design System

<p align="center">
  <img src="./assets/readme/theme-strip.svg" alt="UI IMPRO Warm Paper Stationery tokens — Paper #f0f1e6, Specimen #f5f1ea, Card #fffdf6, Ink #141414, Hero Pink #c2316b, Coral #ef4423, Wave Blue #2a67ee, Cart Green #1b7847." width="100%">
</p>

Ruled warm paper background (`#f0f1e6`), cream specimen poster sheets (`#f5f1ea`) separated by `1px` hairlines, crisp `#fffdf6` card surfaces, `#c2316b` ruled hero banner, `#ef4423` coral press shadows & progress accents, and WCAG AA solid category badges — set in **Bricolage Grotesque**, **Plus Jakarta Sans**, and **JetBrains Mono**.

---

## Run Locally

Plain HTML, CSS, and ES modules — **no build step or dependencies required**:

```bash
python3 server.py 4180
```

Then open [http://127.0.0.1:4180](http://127.0.0.1:4180). Omitting the port defaults to `4173`. `server.py` disables browser caching for quick edits and serves `404.html` with a real HTTP `404` status.

```text
.
├── index.html             # Single-page specimen shell & cart drawer
├── 404.html               # Branded HTTP 404 fallback page
├── server.py              # Zero-dependency local Python HTTP server
├── css/
│   ├── specimen.css       # Warm paper tokens, poster grid & demos 01–90
│   └── specimen-extra.css # Site chrome FX, cart drawer, badges & demos 91–132
├── js/
│   ├── animations-data.js # 14 sections, 132 specs & prompt builders
│   ├── specimen.js        # Core interactive demos 01–90
│   ├── specimen-extra.js  # Extended interactive demos 91–132
│   └── app.js             # Filter bar, search expand, Auto wave & cart state
└── assets/                # Icons, OG image & README specimen SVGs
```

---

## Sources

- **`01–36`:** `@builtbyzeroth` / `@AWEG_IO` — [36 Ways to Press a Button](https://www.instagram.com/reel/Dhe3LcHRSDH/)
- **`37–43`:** `@theecommguy` — [High-craft UI Transitions](https://www.instagram.com/reel/Dg_YniKNg2k/)
- **`44–58`:** Inspired by [landing.love](https://www.landing.love/)
- **`59–74`:** Curated from local workspace projects (`taste-skill`, `digital-suvidha`, `no borders`, `SmartLoneZone`, `bingeit-store`)
- **`75–90`:** Hero, composer, gallery & animation library patterns inspired by [superdesign.dev](https://superdesign.dev/)
- **`91–132`:** Expanded categories authored directly for this specimen

---

<p align="center">
  <strong>UI IMPRO</strong> &nbsp;·&nbsp; <a href="https://ui-impro.vercel.app">ui-impro.vercel.app</a> &nbsp;·&nbsp; <a href="https://github.com/devshub37/UI-IMPRO">GitHub</a> &nbsp;·&nbsp; <a href="#top">↑ Top</a>
</p>
