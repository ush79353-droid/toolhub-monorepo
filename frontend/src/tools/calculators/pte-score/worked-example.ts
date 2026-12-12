/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PTE Academic 65 overall concordance',
  inputs: {
    score: 65,
  },
  outputs: {
    score: 65,
    scoreDisplay: '65',
    proficiencyLabel: 'Upper Intermediate',
    cefrLevel: 'B2',
    ieltsBand: 7,
    ieltsDisplay: '7.0',
    toeflMin: 87,
    toeflMax: 109,
    toeflDisplay: '87–109 (approx.)',
    summaryText: 'PTE 65/90 · Upper Intermediate · CEFR B2',
  },
  prose:
    'A PTE Academic overall score of 65 maps to Upper Intermediate (CEFR B2), IELTS Academic 7.0, and an approximate TOEFL iBT range of 87–109.',
} as const;
