// Part 1: Layout, forms & flow (R1.01–R1.10) — Reel @theecommguy · 29 Nov 2026
export const PART1_RULES = [
  {
    id: 'R1.01',
    part: 1,
    priority: 'P1',
    category: 'FLOW',
    title: 'Keep the main button in one spot',
    summary:
      'Keep the primary action in the same spot, size, hierarchy and label pattern on every step of a flow.',
    rule: 'In any flow (cart → details → shipping → payment → review), keep the primary action in the same spot, at the same size, with the same hierarchy and label pattern on every step. On narrow screens make it a full-width sticky footer; on desktop keep it in a consistent action bar at the end of the form.',
    implement: [
      'Build one shared flow layout / CTA component. Never re-order or restyle the primary between steps.',
      'Sticky mobile footer: position: sticky; bottom: 0; width: 100%; pad for env(safe-area-inset-bottom); add matching bottom padding to the page so the bar never covers fields, consent text or the footer.',
      'One primary button per view — “Back” is a quiet text/outline button. Label the CTA with what happens next (“Continue to delivery”, “Place order”), never just “Next”.',
    ],
    snippetLang: 'css',
    snippet: `/* same spot on every step */
.cta { position: sticky; bottom: 16px; width: 100%; }`,
    verify: [
      'CTA sits in the same position and width on every step at 360px, 768px and 1280px.',
      'It stays visible after scrolling and never overlaps inputs, consent text or the footer.',
      'Exactly one primary button is visible per step; keyboard focus order reaches it last.',
    ],
    walkthrough: 'Load a long page and a checkout step at 320px and 1280px, then scroll to the end.',
    tags: ['cta', 'sticky', 'checkout', 'flow', 'primary button', 'mobile footer'],
  },
  {
    id: 'R1.02',
    part: 1,
    priority: 'P1',
    category: 'FORMS',
    title: 'Put labels above inputs',
    summary:
      'Every input keeps a persistent, visible label above the field — placeholders are only for format hints.',
    rule: 'Every input has a persistent, visible label above the field. Placeholders are never the label — use them only for format hints or examples.',
    implement: [
      'Tie <label for="…"> to the input id so clicking the label focuses the field.',
      'Mark optional fields “(optional)” explicitly instead of relying on an unexplained asterisk.',
      'Keep the label visible when the field is filled or focused; avoid floating-label patterns that hide it.',
      'Add correct type, inputmode and autocomplete so mobile keyboards and autofill work.',
    ],
    snippetLang: 'html',
    snippet: `<label for="email">Email</label>
<input id="email" type="email" autocomplete="email">`,
    verify: [
      'Labels stay visible when text is typed or autofilled.',
      'Screen readers announce the label and field type; tapping the label focuses the field.',
      'No field relies on its placeholder as the only statement of purpose.',
    ],
    walkthrough: 'Tab into each input and start typing.',
    tags: ['label', 'input', 'form', 'placeholder', 'autocomplete', 'accessibility'],
  },
  {
    id: 'R1.03',
    part: 1,
    priority: 'P1',
    category: 'VALIDATION',
    title: 'Make errors explain the fix',
    summary:
      'Place errors beside the field and name both the problem and the fix (format + example), never “Invalid input.”',
    rule: 'Put validation messages beside the field and write them so a first-time user knows what to do: name the problem, then the fix (format + example). Never just “Invalid input.”',
    implement: [
      'Validate on blur, then live after the first error. On submit, mark every error and move focus to the first invalid field.',
      'Set aria-invalid="true" and link the message with aria-describedby; never replace the label with the error.',
      'Use an icon + text, not red alone. Keep the entered value so the user only edits what is wrong.',
      'Optional positive cues (“✓ Looks good”) help on high-stakes fields; don’t show errors before the user has interacted.',
    ],
    snippetLang: 'html',
    snippet: `<input id="email" aria-describedby="email-error">
<p id="email-error">Enter a valid email, like name@example.com</p>`,
    verify: [
      'Every message names the fix and gives an example where format matters.',
      'Errors appear before submit via blur; submit focuses the first invalid field.',
      'The error clears as soon as the value becomes valid and is announced to assistive tech.',
    ],
    walkthrough: 'Submit an empty required field; check the message with a screen reader too.',
    tags: ['validation', 'error', 'aria-describedby', 'aria-invalid', 'form', 'feedback'],
  },
  {
    id: 'R1.04',
    part: 1,
    priority: 'P1',
    category: 'NAVIGATION',
    title: 'Preserve scroll position',
    summary:
      'Returning from an item back to a list restores exact scroll depth, loaded items and active filters.',
    rule: 'When a user opens an item from a list and comes back, restore their scroll position (plus loaded items and filters). Start at the top only on a fresh navigation.',
    implement: [
      'Prefer your router’s scroll restoration. In an MPA/vanilla app, save scrollY on pagehide (or a throttled scroll listener) to sessionStorage; restore on pageshow with history.scrollRestoration = "manual".',
      'Store position per history entry. Don’t restore across unrelated routes, and reset when a new search/filter is an intentional new query.',
      'If the list is lazy-loaded, restore enough pages or scroll to an anchor so the item is actually in view. Restore after first paint / font load to avoid a jump.',
    ],
    snippetLang: 'js',
    snippet: `addEventListener('pagehide', () => sessionStorage.y = scrollY)
addEventListener('pageshow', () => scrollTo(0, sessionStorage.y || 0))`,
    verify: [
      'List → detail → Back returns to the same offset (± a few px) with the same items in view.',
      'Back/forward works on mobile Safari and Chrome; fresh visits start at the top.',
      'No flicker or jump from restoring before layout settles.',
    ],
    walkthrough: 'Scroll halfway down a long list, open an item, then press Back.',
    tags: ['scroll', 'restoration', 'history', 'navigation', 'back button', 'sessionStorage'],
  },
  {
    id: 'R1.05',
    part: 1,
    priority: 'P1',
    category: 'FLOWS',
    title: 'Show progress in multi-step flows',
    summary:
      'Display step name, “Step X of Y” and a progress indicator — explicitly marking the final step.',
    rule: 'Any flow longer than one screen shows position and remaining effort: step name, “Step X of Y”, and a progress indicator. On the last step, say so (“Step 3 of 3 · last step”).',
    implement: [
      'Use a segmented stepper or native <progress>; for custom bars add role="progressbar" with aria-valuemin, aria-valuemax, aria-valuenow.',
      'Mark the active step with aria-current="step"; keep steps short and named so people know what remains.',
      'Going Back must preserve everything already entered. The count must be accurate — no decorative steps.',
    ],
    snippetLang: 'html',
    snippet: `<p>Step 2 of 3</p>
<progress value="2" max="3"></progress>`,
    verify: [
      'Every step shows step number, total, and a step name; progress is perceivable without colour.',
      'The final step explicitly signals completion; Back keeps all data.',
      'Screen reader users hear the current step and total.',
    ],
    walkthrough: 'Step forward through a three-step flow, then go back one step.',
    tags: ['progress', 'stepper', 'multi-step', 'wizard', 'progressbar', 'flow'],
  },
  {
    id: 'R1.06',
    part: 1,
    priority: 'P1',
    category: 'STATES',
    title: 'Make selected states obvious',
    summary:
      'Distinguish selected options by border weight, shape or check icon — never colour alone — with ARIA state.',
    rule: 'A selected option must be distinguishable by shape, weight or an icon — not colour alone. Pair every visual change with a programmatic state.',
    implement: [
      'Use native radios/checkboxes, or cards with role="radio" + aria-checked; use aria-pressed for toggles and aria-current for navigation.',
      'Selected: 2–3px border, check icon, slight elevation. Hover, focus-visible and selected must be three visually distinct styles.',
      'Arrow keys move and select within radio groups; Space/Enter activates. Test a grayscale screenshot.',
    ],
    snippetLang: 'css',
    snippet: `.option[aria-checked="true"] { border: 3px solid #111; }
.option[aria-checked="true"]::after { content: "✓"; }`,
    verify: [
      'A grayscale screenshot still shows which option is selected.',
      'A check icon or equivalent marker is present, not just a tint.',
      'Keyboard arrows/space work, focus ring differs from the selected style, screen readers announce “selected”.',
    ],
    walkthrough: 'Select a plan or tab, then view it in greyscale.',
    tags: ['selected', 'aria-checked', 'radio', 'contrast', 'grayscale', 'accessibility'],
  },
  {
    id: 'R1.07',
    part: 1,
    priority: 'P1',
    category: 'SAFETY',
    title: 'Separate destructive actions',
    summary:
      'Keep delete/cancel actions visually quiet, spatially separated, and protected by confirmation or Undo.',
    rule: 'Destructive actions (delete, cancel, remove, revoke) must be visually and spatially separated from primary/confirm actions, with lower emphasis and an extra step.',
    implement: [
      'Primary (Save / Confirm) is solid and sits on the right. Destructive is a quiet red text/ghost button on the far left, or lives inside an overflow menu — never the same fill and size as the primary.',
      'Require confirmation for irreversible actions, or offer Undo where the action can be reversed. Label destructives with their object (“Delete subscription”).',
      'Always show success feedback (“✓ Saved” or a toast) after save and after destructive actions.',
    ],
    snippetLang: 'css',
    snippet: `.actions { display: flex; justify-content: space-between; }
.delete { color: #c62828; background: none; }`,
    verify: [
      'Delete never shares the primary’s size, fill or proximity; a single misclick cannot destroy data.',
      'A confirm step or Undo exists; success feedback is visible after the action.',
      'Pressing Enter in a form never triggers the destructive action by accident.',
    ],
    walkthrough: 'Delete a saved item; cancel once, then confirm.',
    tags: ['destructive', 'delete', 'undo', 'confirm', 'safety', 'modal'],
  },
  {
    id: 'R1.08',
    part: 1,
    priority: 'P1',
    category: 'EMPTY STATES',
    title: 'Use empty states to teach',
    summary:
      'Explain what happened in plain language and offer a recovery tip plus 2–4 clickable suggestions.',
    rule: 'Every empty state (no results, nothing yet, error) explains what happened in plain language and offers a way forward: a recovery tip plus 2–4 clickable suggestions.',
    implement: [
      'Echo the context (“No matches for ‘vegan cookies’”), give a tip (“Try a shorter search”), and add suggestion chips or popular links that actually work.',
      'Differentiate first-run empty (“No saved items yet — browse bestsellers”) from zero-results empty; each gets one clear recovery action.',
      'Never show an empty state while data is still loading — show a skeleton; on failure show a retry error instead.',
    ],
    snippetLang: 'jsx',
    snippet: `{results.length === 0 && (
  <Empty query={q} tip="Try a shorter search" links={popular} />
)}`,
    verify: [
      'Search, filter, lists, tables and dashboards all have a designed empty state.',
      'Suggestions are clickable and prefill or navigate somewhere useful; no dead ends.',
      'Loading never flashes the empty state; error has its own state and retry.',
    ],
    walkthrough: 'Search for gibberish and open an empty cart or list.',
    tags: ['empty state', 'no results', 'recovery', 'search', 'chips', 'onboarding'],
  },
  {
    id: 'R1.09',
    part: 1,
    priority: 'P1',
    category: 'FEEDBACK',
    title: 'Explain disabled buttons',
    summary:
      'Show the exact condition needed to enable a disabled primary button right beside or below it, updating live.',
    rule: 'If you disable a primary action, show the exact condition required to enable it right beside or below the button, and update it live. Alternatively keep the button enabled and explain on click.',
    implement: [
      'Visible helper text linked with aria-describedby: “Accept the terms to continue”, “Add a delivery address to place your order”.',
      'Update the message as the user acts; remove it the moment the button becomes enabled.',
      'Never hide the reason in a tooltip only; keep the reason text readable (contrast ≥ 4.5:1) even though the button is disabled.',
    ],
    snippetLang: 'html',
    snippet: `<button disabled aria-describedby="why">Continue</button>
<p id="why">Accept the terms to continue</p>`,
    verify: [
      'Every disabled submit/action has a visible reason naming the missing condition(s).',
      'The reason updates immediately as conditions are met and the button enables at the right moment.',
      'Assistive tech reads both the button and the reason.',
    ],
    walkthrough: 'Try to submit while a required condition is unmet.',
    tags: ['disabled', 'button', 'aria-describedby', 'feedback', 'validation', 'terms'],
  },
  {
    id: 'R1.10',
    part: 1,
    priority: 'P1',
    category: 'TYPOGRAPHY',
    title: 'Keep line length readable',
    summary:
      'Constrain prose blocks to 45–75 characters (~65ch) with 1.5–1.7 line-height and ≥ 16px body text.',
    rule: 'Constrain prose to a 45–75 character measure (target ~65ch) regardless of viewport; left-aligned with generous line-height. Don’t apply the constraint to UI controls where it doesn’t belong.',
    implement: [
      'Set max-width: 65ch on prose containers and line-height: 1.5–1.7; keep body text ≥ 16px.',
      'Never justify text; break long URLs/words; keep paragraph spacing consistent.',
      'On desktop, centre the text column or pair it with a sidebar; on mobile the viewport is the measure — keep side padding.',
    ],
    snippetLang: 'css',
    snippet: `/* 45–75 characters per line */
p { max-width: 65ch; line-height: 1.6; }`,
    verify: [
      'No prose block exceeds ~75 characters per line at 1280px; no justified text.',
      'Line-height gives clear rhythm without looking airy; long URLs don’t overflow.',
      'Body copy is ≥ 16px and comfortable on mobile.',
    ],
    walkthrough: 'Measure a prose block at 1280px, then zoom body text on mobile.',
    tags: ['typography', 'line length', 'measure', '65ch', 'readability', 'line-height'],
  },
];
