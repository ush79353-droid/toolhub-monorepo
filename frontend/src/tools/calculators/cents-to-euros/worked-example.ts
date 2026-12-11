/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 cent to euros',
  inputs: {
    cents: '1',
  },
  outputs: {
    cents: { sign: 1, digits: '1', exp: 0 },
    euros: { sign: 1, digits: '1', exp: -2 },
    centsDisplay: '1',
    eurosDisplay: '0.01',
    eurosFormatted: '€0.01',
    summaryLine: '1 cents = €0.01',
  },
  prose: '1 cent equals €0.01.',
} as const;
