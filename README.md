# UI Craft Prompt Pack

An interactive showcase and prompt marketplace for **all 50 UI/UX rules** from the UI Craft Prompt Pack v1.0, styled in an obsidian, frosted-glass, prismatic 3D strand layout inspired by `forged.build`.

## Features

- **3D Vertical Strand Showcase (`#strand`)**: Cycle through all 50 UI designs (`↑ Prev` / `Next ↓`, mouse wheel inside the strand, scrubber slider, arrow keys, or `01 Flow` / `02 Conv` / `03 Fixlist` / `04 Motion` quick jumps).
- **Dual-Mode Animated & Interactable Demos**: Every single rule (`R1.01`–`R4.10`) includes:
  - **Animate mode** (default): continuous GPU-composited motion demonstration of the design.
  - **Try live mode**: real interactive HTML/CSS/JS component you can click, type, toggle, search, or drag directly — plus a master toggle to switch all 50 at once.
- **One-Click Copy Prompts**: Prominent **Copy Prompt** button right in front of every design, inline prompt viewer, and a native `<dialog>` **Custom Pack Builder** to combine multiple selected rules into a single Markdown/agent spec (with format and stack options).
- **All 50 Designs Editorial Gallery (`#gallery`)**: Numbered horizontal-hairline rows with forgiving fuzzy/synonym search (`R2.05`), elastic sliding tab pill filter (`R4.04`), priority filters (`P0` / `P1` / `P2`), and recently viewed history (`R2.10`).
- **Rule Detail Pages (`#rule/<ID>`)**: Split obsidian overview card, enlarged interactive playground, tabbed prompt/snippet/verify specs, Implement & Done-When checklists, next-rule link, and scroll restoration (`R1.04`).
- **Operating Protocol, Follow-up Prompts & 50-Rule Checklist**: Activation prompt, 5-step workflow, WCAG 2.2 AA & motion baselines, 6 follow-up prompts, stack quick-reference, and an interactive checklist persisted to `localStorage` with Markdown report export.
- **Pre-Launch Completeness**: Complete favicon & manifest icon kit, Open Graph share preview (`assets/og-image.png`), custom HTTP `404.html`, dynamic copyright year, `prefers-reduced-motion` support, and responsive layouts tested from `320px` to `1440px`.

## Run Locally

Zero build dependencies — plain HTML, CSS, and ES modules:

```bash
python3 server.py 4180
```

Then open [http://127.0.0.1:4180](http://127.0.0.1:4180).

## Credits

Source reel ideas belong to `@theecommguy` (Parts 1, 2, 4) and `@krishanu.builds` (Part 3). Links and dates are included inside the site's **Sources & Notes** section.
