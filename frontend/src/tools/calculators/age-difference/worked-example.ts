/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age difference from two whole-year ages',
  inputs: {
    age1: { years: 30, months: 0, days: 0 },
    age2: { years: 25, months: 0, days: 0 },
  },
  outputs: {
    years: 5,
    months: 0,
    days: 0,
    older: 'person1',
    younger: 'person2',
  },
  prose:
    'A 30-year-old and a 25-year-old differ by 5 years; person 1 is older.',
} as const;
