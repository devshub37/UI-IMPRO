// Generates copy-ready standalone AI agent prompts, combined packs, and Markdown reports.
import { PACK_META, PART_MAP } from './data/index.js';

export function buildRulePrompt(rule, stack = 'auto') {
  const part = PART_MAP.get(rule.part);
  const stackLine =
    stack === 'auto'
      ? 'Detect the existing framework, router, styling system and tokens before editing.'
      : `Target stack guidance: ${stackLabel(stack)}.`;

  const lines = [
    `Apply UI Craft rule ${rule.id} — "${rule.title}" (${part.title} · Priority ${rule.priority})`,
    '',
    `RULE`,
    rule.rule,
  ];

  if (rule.reelQuote) {
    lines.push('', `MOTION FEEL`, `"${rule.reelQuote}"`);
  }

  lines.push('', rule.part === 4 ? 'BUILD IT' : rule.part === 3 ? 'WHAT TO DO' : 'IMPLEMENT');
  for (const item of rule.implement) lines.push(`- ${item}`);

  if (rule.snippet) {
    lines.push('', `REFERENCE SNIPPET (${rule.snippetLang || 'code'})`, '```' + (rule.snippetLang || ''), rule.snippet, '```');
  }

  lines.push('', rule.part === 3 ? 'VERIFY' : 'DONE WHEN');
  for (const item of rule.verify) lines.push(`- ${item}`);

  lines.push(
    '',
    `OPERATING GUARDRAILS`,
    `- ${stackLine}`,
    `- Keep existing routes, behavior, data contracts and brand tokens.`,
    `- Verify in a real browser at 320px, 390×844, 768×1024 and 1280×800 plus keyboard & prefers-reduced-motion.`,
    `- Report back with files changed, one-line summary, and verification results (or N/A + reason).`
  );

  return lines.join('\n');
}

export function buildRuleVerifyText(rule) {
  return [
    `Verify ${rule.id} — ${rule.title}`,
    ...(rule.walkthrough ? [`Try in browser: ${rule.walkthrough}`] : []),
    '',
    ...rule.verify.map((v) => `[ ] ${v}`),
  ].join('\n');
}

function stackLabel(stack) {
  switch (stack) {
    case 'react':
      return 'React / Next.js (client components for state, metadata exports, next/link logo, shared CTA layout)';
    case 'tailwind':
      return 'Tailwind / shadcn-style (reuse existing tokens, explicit state variants, one filled primary per view, CSS/WAAPI first)';
    case 'shopify':
      return 'Shopify / Liquid (shared CTA/form snippets, cart AJAX sticky bar, page_title/page_description, upfront totals)';
    case 'plain':
      return 'Plain HTML / CSS / JS (native <dialog>, <progress>, Popover API, View Transitions, small progressive modules)';
    default:
      return 'Auto-detect existing project stack and reuse tokens/primitives';
  }
}

export function buildCombinedPrompt(rules, { format = 'full', stack = 'auto' } = {}) {
  if (!rules.length) return '// Select one or more rules with "+ Pack" to generate a combined prompt.';

  const header = [
    `# ${PACK_META.name} — Custom Bundle (${rules.length} ${rules.length === 1 ? 'rule' : 'rules'})`,
    `Stack: ${stackLabel(stack)}`,
    '',
  ];

  if (format === 'audit') {
    return [
      ...header,
      'Audit this project against ONLY the rules below. Do not edit files yet.',
      'Return a Markdown table with: Rule | Status (pass / fail / N/A) | Evidence (file paths) | Fix Plan.',
      '',
      ...rules.map((r) => `- **${r.id} (${r.priority}) — ${r.title}**: ${r.rule}`),
    ].join('\n');
  }

  if (format === 'concise') {
    return [
      ...header,
      'Audit first, then implement every applicable rule below in the existing stack, verify in a real browser (320px–1280px, keyboard, reduced motion), and return a summary table.',
      '',
      ...rules.map((r) => `- **${r.id} [${r.priority}] ${r.title}** — ${r.rule}`),
    ].join('\n');
  }

  return [
    ...header,
    'Audit this project against the selected rules below, implement every applicable rule in P0 → P1 → P2 order in the existing stack, verify each in a real browser (320px, 360×800, 390×844, 768×1024, 1280×800 + keyboard + prefers-reduced-motion), and finish with the completion report. Mark inapplicable rules N/A with a one-line reason.',
    '',
    ...rules.map((r) => `---\n\n${buildRulePrompt(r, stack)}`),
  ].join('\n');
}

export function buildCompletionReport(allRules, statusMap, noteMap) {
  const today = new Date().toISOString().slice(0, 10);
  let applied = 0;
  let na = 0;
  const rows = [];
  const naLines = [];

  for (const r of allRules) {
    const st = statusMap[r.id] || 'pending';
    if (st === 'applied') applied++;
    if (st === 'na') {
      na++;
      naLines.push(`- ${r.id} — ${noteMap[r.id] || 'reason needed'}`);
    }
    const label = st === 'applied' ? 'Applied' : st === 'na' ? 'N/A' : 'Pending';
    rows.push(`| ${r.id} | ${label} | src/... | ${st === 'na' ? noteMap[r.id] || 'Add reason' : r.title} |`);
  }

  return [
    '## UI Craft Prompt Pack — Completion Report',
    `Project: <name> · Stack: <framework / styling / components> · Date: ${today}`,
    `Summary: ${applied} of ${allRules.length} rules applied · ${na} marked N/A`,
    '',
    '| Rule | Status | Files | What changed |',
    '|------|--------|-------|--------------|',
    ...rows,
    '',
    '### Verification',
    '- Viewports: 320 / 360×800 / 390×844 / 768×1024 / 1280×800 → pending browser check',
    '- Keyboard: pending tab/enter/esc pass',
    '- Screen reader / semantics: pending inspection',
    '- prefers-reduced-motion: pending check',
    '- Build / lint / typecheck / tests: pending run',
    '- Console: clean',
    '',
    '### N/A rules',
    ...(naLines.length ? naLines : ['- None marked N/A yet.']),
  ].join('\n');
}
