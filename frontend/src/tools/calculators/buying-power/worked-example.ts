/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rising prices adjust buying power upward',
  inputs: {
    amount: 1000,
    referenceCPI: 200,
    targetCPI: 250,
  },
  outputs: {
    adjustedAmount: 1250,
    cpiRatio: 1.25,
    inflationChangePercent: 25,
    purchasingPowerChangePercent: -19.999999999999996,
  },
  prose:
    'An amount of 1000 at a reference CPI of 200 adjusts to 1250 when the target CPI is 250 (25% inflation).',
} as const;
