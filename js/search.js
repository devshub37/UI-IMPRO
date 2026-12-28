// Forgiving fuzzy / trigram / prefix / synonym search engine (implements R2.05)
import { SEARCH_SYNONYMS } from './data/index.js';

function normalize(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9.\s-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function trigrams(str) {
  const s = `  ${str}  `;
  const set = new Set();
  for (let i = 0; i <= s.length - 3; i++) {
    set.add(s.slice(i, i + 3));
  }
  return set;
}

function trigramSimilarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const ta = trigrams(a);
  const tb = trigrams(b);
  let hits = 0;
  for (const t of ta) if (tb.has(t)) hits++;
  return (2 * hits) / (ta.size + tb.size);
}

function levenshtein(a, b) {
  if (Math.abs(a.length - b.length) > 3) return 4;
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function expandTerms(rawTerms) {
  const expanded = new Set(rawTerms);
  for (const t of rawTerms) {
    // Simple plural stemming
    if (t.length > 4 && t.endsWith('s')) expanded.add(t.slice(0, -1));
    if (t.length > 5 && t.endsWith('ing')) expanded.add(t.slice(0, -3));
    if (SEARCH_SYNONYMS[t]) {
      for (const syn of SEARCH_SYNONYMS[t]) expanded.add(syn);
    }
    // Reverse + fuzzy synonym key match (so "choclate" expands to "chocolate" synonyms -> R2.05)
    for (const [key, list] of Object.entries(SEARCH_SYNONYMS)) {
      if ((key.startsWith(t) && t.length >= 3) || (t.length >= 4 && levenshtein(t, key) <= 2 && trigramSimilarity(t, key) >= 0.42)) {
        expanded.add(key);
        for (const syn of list) expanded.add(syn);
      }
      if (list.includes(t)) expanded.add(key);
    }
  }
  return [...expanded];
}

const KNOWN_VOCAB = [
  'sticky', 'button', 'primary', 'labels', 'inputs', 'validation', 'inline',
  'errors', 'scroll', 'progress', 'selected', 'destructive', 'empty', 'disabled',
  'typography', 'price', 'total', 'preview', 'search', 'forgiving', 'chocolate',
  'icons', 'address', 'autocomplete', 'defaults', 'recently', 'viewed',
  'overflow', 'mobile', 'menu', 'favicon', 'title', 'meta', 'footer', '404',
  'copyright', 'images', 'compress', 'success', 'toast', 'placeholder', 'logo',
  'phone', 'email', 'toggle', 'squash', 'hold', 'confirm', 'magnetic', 'glide',
  'skeleton', 'shimmer', 'popover', 'origin', 'expand', 'velocity', 'tilt',
  'liquid', 'heart', 'motion', 'accessibility', 'keyboard', 'focus',
];

export function suggestCorrection(rawQuery) {
  const q = normalize(rawQuery);
  if (q.length < 3) return null;
  const words = q.split(' ');
  const fixed = words.map((w) => {
    if (w.length < 3 || KNOWN_VOCAB.includes(w)) return w;
    let best = w;
    let bestScore = 0.56;
    for (const v of KNOWN_VOCAB) {
      const dist = levenshtein(w, v);
      const sim = trigramSimilarity(w, v);
      const score = Math.max(sim, dist === 1 ? 0.85 : dist === 2 && v.length >= 6 ? 0.68 : 0);
      if (score > bestScore) {
        bestScore = score;
        best = v;
      }
    }
    return best;
  });
  const candidate = fixed.join(' ');
  return candidate !== q ? candidate : null;
}

export function searchRules(rules, rawQuery) {
  const q = normalize(rawQuery);
  if (!q) return { items: rules, suggestion: null };

  const rawTerms = q.split(' ').filter(Boolean);
  const terms = expandTerms(rawTerms);

  const scored = [];
  for (const rule of rules) {
    const idNorm = normalize(rule.id);
    const titleNorm = normalize(rule.title);
    const catNorm = normalize(rule.category);
    const tagsNorm = normalize((rule.tags || []).join(' '));
    const bodyNorm = normalize(`${rule.summary} ${rule.rule} ${rule.reelQuote || ''}`);
    const allTokens = `${idNorm} ${titleNorm} ${catNorm} ${tagsNorm} ${bodyNorm}`.split(' ');

    let score = 0;
    if (idNorm === q || idNorm.includes(q)) score += 120;
    if (titleNorm.includes(q)) score += 65;
    if (catNorm.includes(q)) score += 45;
    if (tagsNorm.includes(q)) score += 35;

    for (const term of rawTerms) {
      if (titleNorm.includes(term)) score += 28;
      else if (tagsNorm.includes(term) || catNorm.includes(term)) score += 18;
      else if (bodyNorm.includes(term)) score += 10;
      else {
        // Fuzzy typo tolerance per token
        let bestFuzzy = 0;
        for (const tok of allTokens) {
          if (tok.length < 3) continue;
          if (tok.startsWith(term)) {
            bestFuzzy = Math.max(bestFuzzy, 16);
            continue;
          }
          const dist = levenshtein(term, tok);
          if (term.length >= 4 && dist <= 1) bestFuzzy = Math.max(bestFuzzy, 14);
          else if (term.length >= 6 && dist <= 2) bestFuzzy = Math.max(bestFuzzy, 10);
          else {
            const sim = trigramSimilarity(term, tok);
            if (sim >= 0.45) bestFuzzy = Math.max(bestFuzzy, sim * 18);
          }
        }
        score += bestFuzzy;
      }
    }

    // Synonym bonus (lower weight than exact terms)
    for (const syn of terms) {
      if (rawTerms.includes(syn)) continue;
      if (titleNorm.includes(syn) || tagsNorm.includes(syn) || catNorm.includes(syn)) {
        score += 10;
      }
    }

    if (score >= 9) {
      scored.push({ rule, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const items = scored.map((s) => s.rule);
  const suggestion = items.length === 0 || (items.length <= 2 && rawTerms.some((t) => !KNOWN_VOCAB.includes(t)))
    ? suggestCorrection(rawQuery)
    : null;

  return { items, suggestion };
}
