/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '120 divisible by 2',
  inputs: {
    n: '120',
    divisor: 2,
  },
  outputs: {
    divisible: true,
    remainder: '0',
    quotient: '60',
    ruleLabel: 'Last digit even',
  },
  prose:
    '120 is divisible by 2 (last digit even) with quotient 60 and remainder 0.',
} as const;
