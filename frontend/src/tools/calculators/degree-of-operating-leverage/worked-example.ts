/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'DOL from 30% EBIT and 10% sales change',
  inputs: {
    ebitChangePercentage: 30,
    salesChangePercentage: 10,
  },
  outputs: {
    degreeOfOperatingLeverage: 3,
    display: '+3.00',
  },
  prose:
    'When EBIT rises 30% and sales rise 10%, the degree of operating leverage is 3.00 (30 ÷ 10).',
} as const;
