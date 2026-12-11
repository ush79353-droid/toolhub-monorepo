/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Student-loan discretionary income at 150% of poverty',
  inputs: {
    annualAGI: 60000,
    povertyGuideline: 20000,
    protectionMultiplier: 1.5,
  },
  outputs: {
    protectedIncome: 30000,
    annualDiscretionaryIncome: 30000,
    monthlyDiscretionaryIncome: 2500,
  },
  prose:
    'With annual AGI of 60000, a poverty guideline of 20000, and a 1.5 protection multiplier, protected income is 30000 and annual discretionary income is 30000 (2500 per month).',
} as const;
