/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All Alvarado criteria present',
  inputs: {
    rlqTenderness: true,
    reboundTenderness: true,
    fever: 'yes',
    migration: true,
    anorexia: true,
    nausea: true,
    leukocytosis: 'yes',
    leftShift: true,
  },
  outputs: {
    total: 10,
    signs: 4,
    symptoms: 3,
    labs: 3,
    interpretation:
      'Score 10/10 — highly suggestive of appendicitis in the original framing; urgent clinical assessment.',
  },
  prose:
    'With all MANTRELS findings present (RLQ tenderness, rebound, fever, migration, anorexia, nausea, leukocytosis, and left shift), the Alvarado score is 10/10 — highly suggestive of appendicitis in the original framing.',
} as const;
