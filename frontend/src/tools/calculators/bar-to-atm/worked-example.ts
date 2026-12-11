/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 bar to atmospheres',
  inputs: {
    source: 'bar' as const,
    bar: 1,
    atm: null,
  },
  outputs: {
    bar: 1,
    atm: 0.9869232667160128,
    display: '0.98692326671601',
  },
  prose:
    '1 bar equals 0.98692326671601 atm using atm = bar × (100000 / 101325).',
} as const;
