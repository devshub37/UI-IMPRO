import { PART1_RULES } from './part1.js';
import { PART2_RULES } from './part2.js';
import { PART3_RULES } from './part3.js';
import { PART4_RULES } from './part4.js';
import {
  PACK_META,
  PARTS,
  ACTIVATION_PROMPT,
  WORKFLOW_STEPS,
  PRIORITIES,
  GUARDRAILS,
  A11Y_BASELINE,
  MOTION_BASELINE,
  FOLLOW_UP_PROMPTS,
  STACK_REFERENCE,
  SOURCES,
  SEARCH_SYNONYMS,
} from './meta.js';

export const ALL_RULES = [
  ...PART1_RULES,
  ...PART2_RULES,
  ...PART3_RULES,
  ...PART4_RULES,
];

export const RULE_MAP = new Map(ALL_RULES.map((r) => [r.id, r]));

export const PART_MAP = new Map(PARTS.map((p) => [p.id, p]));

export {
  PACK_META,
  PARTS,
  ACTIVATION_PROMPT,
  WORKFLOW_STEPS,
  PRIORITIES,
  GUARDRAILS,
  A11Y_BASELINE,
  MOTION_BASELINE,
  FOLLOW_UP_PROMPTS,
  STACK_REFERENCE,
  SOURCES,
  SEARCH_SYNONYMS,
};
