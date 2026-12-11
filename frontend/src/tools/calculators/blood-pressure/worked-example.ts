/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ACC/AHA normal office reading',
  inputs: {
    guideline: 'accAha' as const,
    systolicMmHg: 118,
    diastolicMmHg: 76,
  },
  outputs: {
    categoryId: 'normal' as const,
    categoryLabel: 'Normal',
    readingLabel: '118/76 mmHg',
  },
  prose:
    'An office reading of 118/76 mmHg maps to Normal under ACC/AHA (SBP <120 and DBP <80).',
} as const;
