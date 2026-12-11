/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Per-cycle fecundability at age 20',
  inputs: {
    ageYears: 20,
  },
  outputs: {
    ageYears: 20,
    ageBandLabel: '20–24 years',
    chancePerCyclePercent: 24,
    formattedPercent: '24',
    explanation:
      'At age 20, the educational cohort estimate for average chance of pregnancy in each cycle is 24% (20–24 years band).',
  },
  prose:
    'At age 20 (20–24 years band), the educational cohort estimate for average chance of pregnancy per cycle is 24%.',
} as const;
