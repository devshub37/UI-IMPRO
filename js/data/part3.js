// Part 3: The 20-point pre-launch fixlist (R3.01–R3.20) — Reel @krishanu.builds · 11 Oct 2026
export const PART3_RULES = [
  {
    id: 'R3.01',
    part: 3,
    priority: 'P0',
    category: 'LAYOUT',
    title: 'Remove horizontal scrolling',
    summary:
      'Find and fix the root cause of horizontal overflow at 320px — never mask real content with overflow-x: hidden.',
    rule: 'Eliminate horizontal scrolling on every route down to 320px wide by fixing the root layout cause at its source.',
    implement: [
      'Find the root cause — fixed pixel widths, 100vw elements, negative margins, wide tables/pre, unwrapped long words or URLs, transforms, off-canvas menus.',
      'Fix it at the source; never hide real content with overflow-x: hidden.',
    ],
    verify: [
      'At 320px wide, document.documentElement.scrollWidth <= clientWidth on every route, and nothing is cut off.',
    ],
    tags: ['horizontal scroll', 'overflow', '320px', 'responsive', 'mobile', 'layout'],
  },
  {
    id: 'R3.02',
    part: 3,
    priority: 'P0',
    category: 'LINKS',
    title: 'Find broken links',
    summary:
      'Crawl every anchor and route; fix 404s, href="#", empty hrefs, typos and redirect chains.',
    rule: 'Ensure every internal and external <a href> resolves cleanly with no dead anchors, typos or missing security rel attributes.',
    implement: [
      'Crawl every <a href> and route: nav, footer, in-content, social, email and phone links. Fix 404s, href="#", empty hrefs, typos and redirect chains.',
      'External links that open a new tab get rel="noopener noreferrer"; remove links to pages that don’t exist.',
    ],
    verify: [
      'A link checker reports zero broken internal links; every nav and footer link resolves; no dead anchors.',
    ],
    tags: ['broken links', '404', 'href', 'noopener', 'crawler', 'links'],
  },
  {
    id: 'R3.03',
    part: 3,
    priority: 'P0',
    category: 'NAVIGATION',
    title: 'Add a mobile menu',
    summary:
      'Hide desktop nav behind an accessible menu toggle with Escape close, focus return, scroll lock and 44px+ targets.',
    rule: 'Provide a keyboard- and touch-accessible mobile menu drawer below the navigation breakpoint.',
    implement: [
      'Below the nav breakpoint, hide desktop links behind a menu button with aria-expanded and aria-controls.',
      'Move focus into the panel; Escape closes it and returns focus to the trigger; lock body scroll; mark the current page; 44px+ targets; close on navigation and when resizing to desktop.',
    ],
    verify: [
      'Keyboard-only users can open, navigate and close the menu; it works from 320–768px and never causes horizontal overflow.',
    ],
    tags: ['mobile menu', 'drawer', 'hamburger', 'navigation', 'aria-expanded', 'escape'],
  },
  {
    id: 'R3.04',
    part: 3,
    priority: 'P0',
    category: 'BRANDING',
    title: 'Add a favicon',
    summary:
      'Ship ICO, 32px PNG, SVG icon, 180px apple-touch-icon and 192/512px manifest icons with zero 404s.',
    rule: 'Ship complete favicon and home-screen icon assets linked properly in <head> and site.webmanifest.',
    implement: [
      'Ship /favicon.ico (32×32), a 32px PNG, an SVG icon, a 180px apple-touch-icon and 192/512px icons in site.webmanifest; link them in <head>.',
      'Make sure no request to /favicon.ico 404s.',
    ],
    verify: [
      'Tab, bookmark and iOS home-screen icons show the brand mark; the network tab shows no favicon 404.',
    ],
    tags: ['favicon', 'icon', 'manifest', 'apple-touch-icon', 'branding', 'head'],
  },
  {
    id: 'R3.05',
    part: 3,
    priority: 'P0',
    category: 'SEO',
    title: 'Fix page titles',
    summary:
      'Give every route a unique ~50–60 character <title> formatted “Page name — Brand”, with no duplicates.',
    rule: 'Give every route a unique, descriptive document <title> suitable for tabs, search results and share previews.',
    implement: [
      'Give every route a unique, descriptive <title> (~50–60 characters): “Page name — Brand”. Product and article pages use the item name; home includes the brand plus what you sell.',
      'No duplicates, no “Untitled”, no raw route paths.',
    ],
    verify: [
      'Every route has a distinct title that makes sense in a tab, a search result and a share preview.',
    ],
    tags: ['title', 'seo', 'document title', 'tab', 'branding'],
  },
  {
    id: 'R3.06',
    part: 3,
    priority: 'P0',
    category: 'SEO',
    title: 'Add meta descriptions',
    summary:
      'Write unique 140–160 char meta descriptions plus OG, Twitter card, canonical URL and <html lang>.',
    rule: 'Include unique value-driven meta descriptions and complete social share metadata on every route.',
    implement: [
      'Write a unique 140–160 character description per page that sells that page’s value.',
      'Add og:title, og:description, og:image, twitter:card, a canonical URL and <html lang>.',
    ],
    verify: [
      'No missing or duplicate descriptions; link share previews render correctly; check the source of three key pages.',
    ],
    tags: ['meta', 'description', 'seo', 'open graph', 'og:image', 'twitter card', 'canonical'],
  },
  {
    id: 'R3.07',
    part: 3,
    priority: 'P0',
    category: 'LINKS',
    title: 'Fix footer links',
    summary:
      'Verify every footer link resolves to a real page or anchor — remove or replace dead “#” placeholders.',
    rule: 'Ensure every footer link resolves cleanly with consistent labels and essential legal/navigation destinations.',
    implement: [
      'Every footer link must resolve to a real page or anchor: About, Contact, Privacy, Terms, Shipping, Returns, and actual social profiles.',
      'Remove or replace dead links; keep each label consistent with its destination; include the essentials on every page.',
    ],
    verify: [
      'Click every footer link on desktop and mobile — all resolve, with no 404s and no “#” placeholders.',
    ],
    tags: ['footer', 'links', 'dead links', 'privacy', 'terms', 'navigation'],
  },
  {
    id: 'R3.08',
    part: 3,
    priority: 'P0',
    category: 'RESILIENCE',
    title: 'Add a custom 404 page',
    summary:
      'Build an on-brand 404 serving a real 404 status, plain message, search field and helpful recovery links.',
    rule: 'Serve an on-brand custom 404 page with a real 404 HTTP status and clear recovery links instead of auto-redirecting.',
    implement: [
      'Build an on-brand 404: short plain-language message, a search field, and links home, to the shop and to popular items.',
      'Serve a real 404 status (or the framework’s not-found route); don’t auto-redirect or blame the user.',
    ],
    verify: [
      'A nonsense URL shows the designed page with a 404 status; every recovery link works.',
    ],
    tags: ['404', 'not found', 'error page', 'resilience', 'recovery', 'search'],
  },
  {
    id: 'R3.09',
    part: 3,
    priority: 'P0',
    category: 'CONTENT',
    title: 'Fix the copyright year',
    summary:
      'Render the copyright year dynamically with new Date().getFullYear() in every footer and legal page.',
    rule: 'Replace hardcoded copyright years everywhere with a dynamic current-year expression.',
    implement: [
      'Render the year dynamically: new Date().getFullYear() in every footer and legal page, formatted “© 2026 Brand. All rights reserved.”',
      'Search the whole codebase for hardcoded years.',
    ],
    verify: [
      'The current year appears everywhere and will roll over automatically; no stale year strings remain.',
    ],
    tags: ['copyright', 'year', 'footer', 'dynamic', 'legal'],
  },
  {
    id: 'R3.10',
    part: 3,
    priority: 'P0',
    category: 'PERFORMANCE',
    title: 'Compress images',
    summary:
      'Serve responsive AVIF/WebP with intrinsic dimensions, eager hero preload and lazy loading below the fold.',
    rule: 'Optimize image weight, format and sizing to hit near-zero CLS and keep typical photos under ~200KB.',
    implement: [
      'Convert photos to AVIF/WebP with fallbacks; serve responsive srcset/sizes; set intrinsic width/height or aspect-ratio so nothing shifts.',
      'Hero image eager + preload; everything below the fold gets loading="lazy" decoding="async"; aim for under ~200KB for typical photos.',
    ],
    verify: [
      'Lighthouse CLS ≈ 0; no multi-MB image requests; images stay sharp on retina; network sizes are reasonable.',
    ],
    tags: ['images', 'webp', 'avif', 'compression', 'cls', 'lazy loading', 'performance'],
  },
  {
    id: 'R3.11',
    part: 3,
    priority: 'P0',
    category: 'RELIABILITY',
    title: 'Fix broken buttons',
    summary:
      'Every button executes a real action, uses semantic <button> vs <a href>, prevents double-submit and clears console errors.',
    rule: 'Ensure every clickable button performs its labeled action reliably with proper pending/disabled state and zero console errors.',
    implement: [
      'Every button must do what its label says. Navigation uses <a href> styled as a button; actions use <button> with type="button" unless they submit.',
      'Add pending/disabled state, prevent double submits, handle failures, and clear every console error.',
    ],
    verify: [
      'Click every button on every page — none do nothing; no console errors; Enter/Space both work.',
    ],
    tags: ['buttons', 'broken', 'semantic', 'type=button', 'double submit', 'console'],
  },
  {
    id: 'R3.12',
    part: 3,
    priority: 'P0',
    category: 'FEEDBACK',
    title: 'Add success messages',
    summary:
      'Confirm every meaningful action via inline message or toast using role="status" and update dependent UI immediately.',
    rule: 'Never let a submit, save, subscribe, add-to-cart, delete or send succeed silently.',
    implement: [
      'After every meaningful action (submit, save, subscribe, add to cart, delete, send), confirm what happened and what comes next — inline near the action or as a toast.',
      'Use role="status" / a live region; keep the message long enough to read; update dependent UI (cart count, list) immediately.',
    ],
    verify: [
      'Trigger each action: feedback appears and is announced, and no success ever happens silently.',
    ],
    tags: ['success', 'toast', 'role=status', 'live region', 'feedback', 'confirmation'],
  },
  {
    id: 'R3.13',
    part: 3,
    priority: 'P0',
    category: 'FEEDBACK',
    title: 'Add error messages',
    summary:
      'Show human-readable failure messages with next steps and retry, preserving user input and hiding stack traces.',
    rule: 'Provide recoverable, plain-language error messages for every failure path using role="alert" for critical errors.',
    implement: [
      'Every failure path (validation, network, server, payment, upload) shows a human-readable message: what failed, what to do next (retry, alternative, contact), and preserves the user’s input.',
      'Never expose stack traces or raw status codes; use role="alert" for critical failures.',
    ],
    verify: [
      'Go offline, submit invalid data and force an API error — each path shows a helpful recovery UI and retry works.',
    ],
    tags: ['error', 'alert', 'offline', 'retry', 'recovery', 'feedback'],
  },
  {
    id: 'R3.14',
    part: 3,
    priority: 'P0',
    category: 'CONTENT',
    title: 'Remove placeholder text',
    summary:
      'Scrub lorem ipsum, “Your Company”, “Coming soon”, “John Doe” and dummy contacts across source and rendered UI.',
    rule: 'Replace all dummy/template copy with real content or remove the unfinished element before launch.',
    implement: [
      'Search the codebase and rendered UI for lorem ipsum, “Your Company”, “Coming soon”, “John Doe”, dummy phone numbers/emails, sample prices and leftover template strings.',
      'Replace with real copy or remove the element. (Native placeholder attributes are fine.)',
    ],
    verify: [
      'Full-text search plus a walk through every page finds no dummy copy, fake contact details or template remnants.',
    ],
    tags: ['placeholder', 'lorem ipsum', 'copy', 'cleanup', 'template', 'content'],
  },
  {
    id: 'R3.15',
    part: 3,
    priority: 'P0',
    category: 'NAVIGATION',
    title: 'Remove unused navigation',
    summary:
      'Delete unnecessary links and duplicate CTAs; keep desktop nav, mobile menu and footer aligned.',
    rule: 'Prune every unused nav item and maintain consistent destinations across desktop, mobile and footer navigation.',
    implement: [
      'Delete links to pages that don’t exist or aren’t needed, leftover template items and duplicate CTAs. Group what remains logically.',
      'Keep the same items across desktop nav, mobile menu and footer.',
    ],
    verify: [
      'Every nav item resolves and earns its place; the nav fits at 1024px without wrapping; items match across breakpoints.',
    ],
    tags: ['navigation', 'cleanup', 'parity', 'header', 'footer', 'unused links'],
  },
  {
    id: 'R3.16',
    part: 3,
    priority: 'P0',
    category: 'MOBILE',
    title: 'Fix mobile overflow',
    summary:
      'Wrap long strings, bound media, scroll tables/pre, keep inputs at 16px to prevent iOS zoom, and size overlays to dvw/dvh.',
    rule: 'Ensure media, tables, code blocks, inputs and overlays fit comfortably inside small mobile viewports without zoom or clipping.',
    implement: [
      'Apply overflow-wrap: anywhere to long strings; max-width: 100%; height: auto to images; wrap tables in a scroll container or stack them as cards; let pre scroll.',
      'Inputs use font-size: 16px to stop iOS zoom; modals/dropdowns fit the viewport (100dvw/100dvh); test on real devices.',
    ],
    verify: [
      'At 320px and 375px nothing clips, nothing scrolls sideways, focusing an input doesn’t zoom, and CTAs stay visible.',
    ],
    tags: ['mobile', 'overflow', 'ios zoom', '16px', 'dvw', 'dvh', 'tables'],
  },
  {
    id: 'R3.17',
    part: 3,
    priority: 'P0',
    category: 'AFFORDANCE',
    title: 'Make the logo clickable',
    summary:
      'Wrap the header logo in <a href="/" aria-label="Brand — home"> with a ≥ 44px hit area on every route.',
    rule: 'Ensure the header logo consistently links home with an accessible label, visible focus ring and ≥ 44px touch target.',
    implement: [
      'Wrap the header logo in <a href="/" aria-label="Brand — home">, with a ≥ 44px hit area, consistently on every page.',
    ],
    verify: [
      'Clicking the logo on any page returns home; the link is keyboard-focusable with a visible focus ring.',
    ],
    tags: ['logo', 'home link', 'aria-label', 'hit area', 'affordance', 'header'],
  },
  {
    id: 'R3.18',
    part: 3,
    priority: 'P0',
    category: 'CONTACT',
    title: 'Make the phone number clickable',
    summary:
      'Render phone numbers as <a href="tel:+1XXXXXXXXXX"> in E.164 format with a clear “Call …” label.',
    rule: 'Format every phone number as a clickable E.164 tel: link that launches the dialer on mobile and stays copyable on desktop.',
    implement: [
      'Render every phone number as <a href="tel:+1XXXXXXXXXX"> in E.164 format, styled as a subtle link and labeled (“Call +1 …”).',
    ],
    verify: [
      'Tapping the number on iOS/Android opens the dialer with the right number; on desktop it is still readable and copyable.',
    ],
    tags: ['phone', 'tel', 'e164', 'contact', 'dialer', 'mobile'],
  },
  {
    id: 'R3.19',
    part: 3,
    priority: 'P0',
    category: 'CONTACT',
    title: 'Make the email clickable',
    summary:
      'Render emails as <a href="mailto:..."> with optional subject and copy button; link socials to real profiles.',
    rule: 'Make every email address a working mailto: link (optionally paired with a one-click copy button) and link real social handles.',
    implement: [
      'Render every email as <a href="mailto:hello@brand.com"> (optionally with a prefilled subject) and add a copy button where useful.',
      'Link social handles to real profiles; ensure any anti-spam obfuscation doesn’t break the mailto:.',
    ],
    verify: [
      'Clicking an email opens the mail client with the address filled; tapping works on mobile.',
    ],
    tags: ['email', 'mailto', 'copy', 'contact', 'social'],
  },
  {
    id: 'R3.20',
    part: 3,
    priority: 'P0',
    category: 'MOBILE',
    title: 'Make every page mobile optimized',
    summary:
      'Complete a mobile pass across all routes and states at 320px, 360×800 and 390×844 targeting Lighthouse ≥ 90.',
    rule: 'Audit and polish every route and state for comfortable thumb reach, responsive layout, legible text and throttled 4G speed.',
    implement: [
      'Do a mobile pass on every route and state — home, listing, detail, cart, checkout, account, 404, empty, error: responsive layout, ≥ 16px body text, 44px targets, thumb-reachable primary actions, sticky CTA, no horizontal scroll, optimised images and fonts.',
      'Test 360×800, 390×844 and 320px wide; check load speed on a throttled 4G connection.',
    ],
    verify: [
      'No template has overlap, clipping or sideways scroll at any test width; Lighthouse mobile scores ≥ 90 for accessibility and SEO.',
    ],
    tags: ['mobile', 'lighthouse', '44px', '390x844', '360x800', 'responsive', 'seo'],
  },
];
