<p align="center">
  <a href="https://ui-impro.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/hero-dark.svg">
      <img src="./assets/readme/hero.svg" alt="UI IMPRO — Make Your UI Feel Alive. Website animations, live interactive demos, and copyable prompts." width="100%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://ui-impro.vercel.app"><strong>↗&nbsp;LIVE&nbsp;SITE</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#live-specimen-preview"><strong>PREVIEW</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#all-14-sections"><strong>14&nbsp;SECTIONS</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#design-system"><strong>DAY&nbsp;/&nbsp;NIGHT</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#run-locally"><strong>RUN&nbsp;LOCALLY</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#sources"><strong>SOURCES</strong></a>
</p>

<p align="center">
  An interactive single-page specimen of <strong>pure web animations</strong> across <strong>14 categories</strong> — switch seamlessly between <strong>Warm Paper Day</strong> and <strong>Obsidian Night</strong>, try live demos in place, bundle favorites in your cart, and copy implementation-ready prompts.
</p>

---

## Live Specimen Preview

<p align="center">
  <a href="https://ui-impro.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/live-showcase-dark.svg">
      <img src="./assets/readme/live-showcase.svg" alt="Four animated UI IMPRO specimen cards: Press Down, Wave Bars Loader, Slot Word Shuffle, and Day / Night Morph." width="100%">
    </picture>
  </a>
</p>

> Zero frameworks. Zero heavy bundles. Every motion runs natively in HTML, CSS, SVG, and vanilla JavaScript — with `prefers-reduced-motion` guardrails and fine-pointer hover checks baked in.

---

## How It Works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/workflow-strip-dark.svg">
    <img src="./assets/readme/workflow-strip.svg" alt="Three-step workflow: Try any live demo, Bundle with plus into your cart, Copy clean prompts." width="100%">
  </picture>
</p>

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

## All 14 Sections

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/catalog-poster-dark.svg">
    <img src="./assets/readme/catalog-poster.svg" alt="UI IMPRO Specimen Sheet Index — all 14 animation categories with their exact solid badge colors." width="100%">
  </picture>
</p>

<details>
<summary><strong>Open full searchable index (all 14 categories)</strong></summary>

<br>

| # | Tag | Section | Animations |
| :---: | :---: | :--- | :--- |
| `01` | `BTN` | **Buttons & Micro-Interactions** | Press Down, Ripple, Jelly, Magnetic, 3D Tilt, Echo Ring, Fill Sweep, Border Draw, Shine, Pixel Fill, Liquid Fill, Text Roll, Arrow Slide, Peel, Tooltip, Gooey Split, Load to Check, Download, Hold to Confirm, Slide to Unlock, Copied, Error Shake, Like Burst, Add to Cart, Send, Delete, Bell Ring, Confetti, Day / Night, Play / Pause, Stepper, Share Split, Search Expand, Reactions, Tear Ticket Button, Undo Countdown Button, M3 Shape Morph Press, Wet Paint Drip, Split Corner Bracket, Double Layer Offset, Ink Rubber Stamp, Expand Label Button, Snooze Moon Pill, Split Pill Action, Mute Slash Strike, Sheet Stack Copy, Double Chevron Nudge, Record Dot to Square, Shredder Strip Button, Fingerprint Scan Pill, Thumbtack Pin Pill, Wax Seal Press, Zipper Pull Button, Snap Plug Button |
| `02` | `UI` | **UI Controls & Menus** | Toggle Squash, Tab Pill Glide, Skeleton Handoff, Button to Progress, Origin-Aware Menu, Velocity Tilt, Liquid Heart, Checkmark Draw, Icon Blur Swap, Typing Dots, Live Pulse Beacon, Underline Tab Slide, Chevron Mega Menu, Device Frame Morph, Card Hover Action, Row Info Peek, Avatar Stack Fan, Star Rating Pop, Swipe Tabs Track, Wheel Drum Picker, Color Swatch Ring, Breadcrumb Expand, Bookmark Ribbon Drop, Volume Bar Steps, Calendar Day Flip, Pill Radio Bounce, Status Availability Dot, Radial Pie Menu, Speed Dial Stack, Avatar Story Ring, Sort Chevron Flip, Removable Filter Pill, Step Tour Bubble, Font Size Stepped, Sheet Handle Nudge, Shortcut Key Sequence, Geode Crack Toggle, Tortoise Walk Toggle, Satin Twist Toggle, Arcade Claw Toggle, Cassette Rewind Toggle, Drawbridge Span Toggle, Slinky Coil Toggle, Sewn Button Toggle, Balloon Lap Toggle, Three Cups Toggle, Anchor Flip Popover, Rotary Dial Knob, Metronome Tick Toggle, Tape Measure Picker, Abacus Bead Toggle |
| `03` | `TXT` | **Text & Typography** | Split Text Reveal, Letter Scramble, Statement Scrub, Counter Rolls, Word Rotate, Letters Assemble, Typing Prompt, Blur Verb Swap, Text Blur Reveal, Glitch Text, Circular Text Spin, Sliding Digit Roll, Gradual Spacing Expand, Wavy Baseline Text, Split Line Curtains, Variable Weight Breathe, Separate Away Split, Highlight Marker Wipe, Flip Flap Board, Strike Through Cancel, Rainbow Gradient Shift, Hollow Outline Fill, Perspective Lean Text, Mirror Reflection Text, Slot Word Shuffle, Kinetic Quote Pull, Drop Cap Settle, Footnote Anchor Jump, Redacted Text Reveal, Letter Hinge Tip, Karaoke Line Fill, Badge Word Stamp, Case Toggle Morph, Horizon Slice Text, Text Selection Highlight, Blend Invert Sweep, Spoiler Dust Reveal, Elastic Letter Pop, Gooey Word Morph, Squeeze Word Fold, Dot Matrix Headline, Fisheye Word Focus |
| `04` | `SCR` | **Scroll & Parallax** | Horizontal Marquee, Scroll Progress Bar, Parallax Depth, Giant Type Pass, Scroll Cue Bounce, Scroll Journey Line, Stacking Cards, Bottom Fade Scrim, Horizontal Scroll Strip, Shrinking Sticky Header, Sticky Section Index, Hero Zoom Parallax, Split Curtain Scroll, Opposing Marquee Rows, Scroll Skew Ribbon, Chapter Bar Fill, Floating Footer Reveal, Vertical Ticker Rail, Sticky Table Header, Scroll-Linked Rotation, Rubber-Band Overscroll, Scroll Blur Backstack, Horizon Tilt Scroll, Scroll Theme Band, Margin Note Slide, Scroll Depth Gauge, Scroll Polygon Morph, Frame-by-Frame Scrub, Scroll Mask Zoom, Scroll Arc Headline, Scroll Diagonal Blinds, Scroll Map Pan, Opposing Scroll Columns |
| `05` | `TRN` | **Page & Overlay Transitions** | Curtain Wipe, Iris Reveal, Panel Slide Up, Modal Scale Reveal, Frosted Glass Focus, Drawer Slide-Over, Morphing Popover, Bottom Drag Sheet, Genie Minimize, Diamond Clip Reveal, Checkerboard Dissolve, Horizontal Split Doors, Blurred Zoom Swap, Crossfade Slide Deck, Circular Fan Sweep, Origami Corner Unfold, Push Slide Carousel, Sheet Toss Swap, Staircase Step Wipe, Wave Ripple Swap, Twin Wave Curtain, Squash Fold Swap, Shared Element Morph, Skewed Velocity Wipe, Orbital Arc Swap, Starburst Iris Reveal, Light Leak Flash, Interlacing Ribbon Wipe, Twin Triangle Split, 3D Face Swap |
| `06` | `CUR` | **Cursor & Pointer FX** | Hover Image Peek, Cursor Trail, Spotlight Card, Neon Tubes Cursor, Force Field Grid, Custom Cursor Morph, Glare Foil Card, Dock Magnification, Magnetic Text Repel, Crosshair Reticle, Text Invert Lens, Ripple Wake Grid, Directional Hover Card, Elastic Line Tether, Tilt Stack Shadows, Pointer Velocity Pill, Hover Corner Glow, Color Picker Pipette, Cursor Gravity Well, Dual Eye Follow, Nearest Dot Snap, Cursor Pill Tag, Brush Fade Canvas, Shy Dodge Button, Pointer Click Fireworks, X-Ray Blueprint Lens, Pointer Drag Marquee, Line Field Compass, Thermal Heat Trail, Cursor String Wave, Multi-Plane Frame Peek, Protractor Arc Track, Pointer Wipe Divider |
| `07` | `IMG` | **Image & Media Reveals** | Card Expand Morph, Blur to Sharp, Picture Develops, Mask Reveal Wipe, Before / After Slider, Ken Burns Slow Zoom, Shutter Slats Reveal, Photo Tilt Stack, Film Strip Scrub, Pixelated Unblur, Paper Corner Fold, Vignette Focus Ring, Stamp Photo Frame, Polaroid Print Out, Color Channel Split, Split Ribbon Unroll, Crop Handle Frame, Halftone Dot Fade, Duotone Tint Wash, Gallery Mat Expand, Magnifier Loupe Pop, Arch Frame Morph, Panorama Horizon Pan, Mosaic Tile Assemble, Slit Scan Reveal, Washi Tape Mount, Aspect Ratio Morph, Scratch-Off Foil Card, Film Negative Invert, Camera Iris Blades, Letterbox Cinema Bars, Wireframe Photo Fill, Contact Sheet Zoom |
| `08` | `LDR` | **Loaders & Progress** | Preloader Counter, Orbit Ring Spinner, Pulse Skeleton Card, Step Progress Tracker, Circular Progress Ring, Wave Bars Loader, Morphing Gooey Dots, Shimmer Text Sweep, Segmented Upload Bar, Wandering Cubes, Folding Cube Grid, Double Bounce Pulse, Newton Cradle Dots, Helix Twist Dots, Hourglass Flip, Radar Sweep Scanner, Cube Grid Wave, Bouncing Loader Dot, Infinity Path Trace, Clock Hand Tick, Flipping Tile Pair, Pendulum Swing Dot, Chomp Dot Track, Expanding Square Pulse, Hopping Crate Loader, Comet Tail Spinner, Triangular Dot Swap, Pencil Stroke Wait, Indeterminate Pill Rail, Matrix Blob Loader, Block Row Clear, Spiral Dot Bloom, Conveyor Belt Boxes, Hexagon Pulse Spinner, Drop & Splash Loader, Tilting Bar Dominoes |
| `09` | `SVG` | **SVG & Path Drawing** | Scribble Underline, Dashed Path Flow, Hamburger to X, Hand-Drawn Circle, Route Pin Draw, Logo Signature Draw, Animated Connection Beam, Orbiting Circles, Voice Waveform, Lock Shackle Snap, Battery Charge Fill, Wifi Signal Ripple, Compass Needle Seek, Heartbeat ECG Trace, Folder Tab Line Draw, Gear Tooth Sync, Paper Plane Loop, Envelope Seal Open, Thermometer Rise, Scissor Cut Line, Plus to Minus Rotate, Cloud Rain Loop, Shield Guard Draw, Chain Link Couple, Bolt Charge Flash, Pennant Flag Wave, Award Seal Spin, Sprout Leaf Sway, Code Bracket Spread, Map Pin Bounce, Rocket Thruster SVG, Umbrella Canopy Open, Key Turn Cylinder, Sand Drain SVG, Branching Tree Draw, Bezier Handle Flex |
| `10` | `3D` | **3D & Perspective** | Stacked Card Deck, 3D Info Flip Card, Isometric Layer Lift, Rotating 3D Cube, Coverflow Tilt Strip, Perspective Door Open, Wireframe Globe Spin, Folder Float Fan, Accordion Fold Card, Vinyl Record Sleeve, Coin Spin Flip, Ferris Ring Carousel, Accordion Drawer Stack, Mailbox Flag Flip, Isometric Switch Tile, Domino Chain Fall, Cylinder Drum Rotate, Shadow Sun Dial, Book Page Flip, Pop-Up Greeting Card, Laptop Lid Unfold, Turnstile Cross Spin, Tilting Louver Wall, Cabinet Tray Pull, 3D Gimbal Rings, Boarding Pass Fold, Pocket Map Unfold, Matchbox Slide Out, Seesaw Plank Tilt, Perspective Fan Blades, Photo Frame Kickstand, Arcade Lever Pull, Turntable Tonearm |
| `11` | `FX` | **Ambient & Background FX** | Floating Drift, Aurora Mesh Glow, Liquid Ether Blob, Border Beam Orbit, Floating Particles, Meteor Shower, Lamp Light Header, Twinkling Sparkles, Dot Grid Breathe, Diagonal Stripe Scroll, Concentric Sonar Ripples, Firefly Glow Drift, Caustic Light Shimmer, Scanline CRT Beam, Starfield Warp Lines, Blueprint Grid Scroll, Rising Bubble Fizzy, Matrix Rain Dots, Checkered Drift BG, Soft Lava Rise, Warm Glow Flicker, Sine Horizon Drift, Gentle Snow Drift, Light Beam Sweep, Lotus Ring Bloom, Retro Floor Grid, Steam Curl Rise, Topographic Contour Drift, Rainy Glass Streaks, Chromatic Prism Halo, Moire Ring Interference, Breathe Lattice Grid, Orbiting Bokeh Discs |
| `12` | `DATA` | **Charts & Data Viz** | Bar Chart Grow, Donut Ring Sweep, Sparkline Draw, KPI Delta Tick, Progress Meter Gauge, Heatmap Wave, Stacked Segment Bar, Funnel Drop-Off, Radial Multi-Ring, Bullet Target Meter, Waffle Grid Fill, Range Band Whisker, Battery Health Bars, Radial Bar Clock, Step Area Chart, Comparing Bar Pair, Split Donut Switch, Countdown Arc Ring, Mini Candle Pulse, Dot Plot Shift, Lollipop Stem Chart, Scatter Bubble Pop, Stacked Area Trend, Diverging Bar Chart, Unit Icon Meter, Waterfall Delta Bars, Radar Web Expand, Treemap Box Scale, Slope Crossing Chart, Bell Distribution Rise, Uptime Tick Strip, Flow Stream Bands, Venn Overlap Shift, Bump Rank Lines, Dumbbell Gap Chart, Sunburst Sector Ring |
| `13` | `FRM` | **Forms & Inputs** | Floating Label Input, Password Peek Toggle, OTP Code Advance, Tag Chip Pop, Range Value Bubble, Validation Check, Char Limit Ring, Segmented Pill Toggle, Strength Meter Bars, Inline Edit Morph, Clear Input Sweep, Checkbox Draw Fill, Slider Dual Handle, Radio Card Tilt, File Drop Bounce, Emoji Mood Slider, Mention Autocomplete, Star Pill Feedback, Currency Prefix Shift, Date Pill Flipper, Hex Swatch Input, Auto-Expand Note Box, Prefix Code Switch, Focus Keycap Fade, Live Slug Sync, PIN Code Dots, Prompt Chip Insert, Email Suffix Snap, Auto-Format Card Date, Inline Number Scrub, Unit Suffix Convert, Human Puzzle Slider, Dictation Input Pulse |
| `14` | `LYT` | **Layout, Lists & Feedback** | Smooth Accordion, Toast Slide Stack, List Item Slide-In, Grid Filter Reflow, Swipe to Dismiss, Notification Banner, Dynamic Island Pill, Flowing Menu Marquee, Bento Slot Swap, Command Palette Pop, Kanban Card Hop, Pinned Note Lift, Chip Scroll Snap, Empty State Float, Undo Snackbar Pop, Stacked Alert Fan, Split Pane Resize, Timeline Node Expand, Masonry Height Shuffle, Focus Trap Spotlight, Pull-to-Refresh Band, Grid / List Toggle, Sidebar Rail Fold, Bottom Dock Rise, Two-Step Confirm Bar, Closable Browser Tabs, Chat Bubble Reply, Corner Beta Sash, Row Reorder Swap, Thread Branch Line, AI Thinking Accordion, Drill-Down Submenu, Inline Citation Stack, Code Diff Toggle, Mini Player Corner Snap, Batch Action Bar, Spatial Comment Pin, File Tree Fold, Presence Cursor Pill |

</details>

---

## Site Chrome Effects

The page itself runs on curated effects from its own catalog:

| Area | Effect |
| :--- | :--- |
| **Header** | **Magnetic (`#04`)** brand mark · **Press Down (`#01`) + Shine (`#09`)** on **Your cart** · **Day / Night (`#31`)** sun↔moon morph switch with circular iris reveal · **Scroll Progress Bar (`#52`)** |
| **Hero & Navigation** | **Split Text Reveal (`#47`)** headline · **Search Expand (`#35`)** pill · **Tab Pill Glide (`#38`)** single-row filter bar with **`More`** mega menu (`#86`, `#41`, `#71`, `#14`) |
| **Floating & Drawers** | Compact bottom-left **`Auto`** pill (**Jelly `#03` + Live Pulse Beacon `#66`**) · **Drawer Slide-Over (`#94`)** cart · **Toast Slide Stack (`#127`)** notifications |
| **Sheets & Accessibility** | **List Item Slide-In (`#128`)** card sheets · **Text Roll (`#13`)** `↑ Top` links · full `prefers-reduced-motion` guard |

---

## Design System

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/theme-strip-dark.svg">
    <img src="./assets/readme/theme-strip.svg" alt="UI IMPRO Day (Warm Paper Stationery) and Night (Warm Obsidian) palette and typography tokens." width="100%">
  </picture>
</p>

> Toggle Day / Night live in the top-right header. In **Night mode**, interactive demo stages sit inside crisp cream (`#f5f1ea`) specimen trays so every demo preserves its original contrast. This README switches automatically with your GitHub light/dark theme too.

---

## Run Locally

Plain HTML, CSS, and ES modules — **no build step or dependencies**:

```bash
python3 server.py 4180
```

Open [http://127.0.0.1:4180](http://127.0.0.1:4180) (defaults to port `4173` if omitted). `server.py` disables browser caching for rapid edits and serves `404.html` with a real HTTP `404`.

<details>
<summary><strong>Project file map</strong></summary>

```text
.
├── index.html              # Single-page specimen shell, theme toggle & cart drawer
├── 404.html                # Branded HTTP 404 fallback page
├── server.py               # Zero-dependency local Python HTTP server
├── css/
│   ├── specimen.css        # Warm paper tokens, poster grid & core demos
│   ├── specimen-extra.css  # Chrome FX, Day/Night theme, cart drawer & extended demos
│   ├── specimen-pack2.css  # Curated web pack demos
│   ├── specimen-pack3a.css # Buttons, UI, Text & Scroll extended demos
│   ├── specimen-pack3b.css # Transitions, Cursor, Media & Loaders extended demos
│   ├── specimen-pack3c.css # SVG, 3D & Ambient FX extended demos
│   ├── specimen-pack3d.css # Charts, Forms & Layout extended demos
│   ├── specimen-pack4.css  # Fresh deduplicated Pack 4 demos
│   ├── specimen-pack5.css  # Simple unique Pack 5 demos
│   ├── specimen-pack6.css  # 24 unique reel & web Pack 6 demos
│   ├── specimen-pack7.css  # 33 unique Pack 7 demos
│   └── specimen-pack8.css  # 57 unique Pack 8 demos (522 total)
├── js/
│   ├── animations-data.js  # Sections, specs, deduplication & prompt builders
│   ├── animations-pack3.js # Extended animation catalog specs
│   ├── animations-pack4.js # Fresh Pack 4 animation catalog specs
│   ├── animations-pack5.js # Simple unique Pack 5 catalog specs
│   ├── animations-pack6.js # 24 unique reel & web Pack 6 specs
│   ├── animations-pack7.js # 32 unique web & micro-interaction Pack 7 specs
│   ├── animations-pack8.js # 57 unique Pack 8 specs (522 total)
│   ├── specimen.js         # Core interactive demos
│   ├── specimen-extra.js   # Extended interactive demos
│   ├── specimen-pack2.js   # Curated web pack + ID-based Pack 3/4/5/6/7 dispatcher
│   ├── specimen-pack3a.js  # Buttons, UI, Text & Scroll extended demos
│   ├── specimen-pack3b.js  # Transitions, Cursor, Media & Loaders extended demos
│   ├── specimen-pack3c.js  # SVG, 3D & Ambient FX extended demos
│   ├── specimen-pack3d.js  # Charts, Forms & Layout extended demos
│   ├── specimen-pack4.js   # Fresh Pack 4 interactive demos
│   ├── specimen-pack5a.js  # Pack 5A interactive demos (BTN–IMG)
│   ├── specimen-pack5b.js  # Pack 5B interactive demos (LDR–LYT)
│   ├── specimen-pack6.js   # Pack 6 unique reel & web demos
│   ├── specimen-pack7.js   # Pack 7 unique web & micro-interaction demos
│   ├── specimen-pack8.js   # Pack 8 unique interactive demos
│   └── app.js              # Single-row tab bar, search, Auto wave, theme & cart
└── assets/readme/          # Animated Day & Night SVG banners and specimen strips
```

</details>

---

## Sources

- **Buttons & micro-interactions:** `@builtbyzeroth` / `@AWEG_IO` — [36 Ways to Press a Button](https://www.instagram.com/reel/Dhe3LcHRSDH/)
- **UI transitions:** `@theecommguy` — [High-craft UI Transitions](https://www.instagram.com/reel/Dg_YniKNg2k/)
- **Web animation libraries & inspiration:** [landing.love](https://www.landing.love/), [superdesign.dev](https://superdesign.dev/), [Magic UI](https://magicui.design/docs/components), [Aceternity UI](https://ui.aceternity.com/components), [React Bits](https://reactbits.dev/), [Motion Primitives](https://motion-primitives.com/docs), [emilkowal.ski](https://emilkowal.ski/), [UI Layouts](https://www.ui-layouts.com/), [KokonutUI](https://kokonutui.com/), [Cult UI](https://www.cult-ui.com/), [Eldora UI](https://www.eldoraui.site/), [Hover.dev](https://www.hover.dev/), [21st.dev](https://21st.dev/), [CSS Loaders](https://css-loaders.com/), [Loading.io](https://loading.io/), [SpinKit](https://tobiasahlin.com/spinkit/), [Animate.css](https://animate.style/), [Material 3 Expressive](https://m3.material.io/), and Codrops-inspired CSS/SVG patterns
- **Workspace patterns:** Curated from local projects (`taste-skill`, `digital-suvidha`, `no borders`, `SmartLoneZone`, `bingeit-store`)

---

<p align="center">
  <strong>UI IMPRO</strong> &nbsp;·&nbsp; <a href="https://ui-impro.vercel.app">ui-impro.vercel.app</a> &nbsp;·&nbsp; <a href="https://github.com/devshub37/UI-IMPRO">GitHub</a> &nbsp;·&nbsp; <a href="#top">↑ Top</a>
</p>
