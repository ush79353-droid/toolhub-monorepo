/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard portfolio maximum drawdown',
  inputs: {
    peakValue: 15000,
    lowestValueAfterPeak: 12500,
    currency: 'USD' as const,
  },
  outputs: {
    peakValue: 15000,
    lowestValueAfterPeak: 12500,
    absoluteLoss: 2500,
    maximumDrawdownPercent: 16.666666666666664,
    remainingValuePercent: 83.33333333333334,
    requiredRecoveryGainPercent: 19.999999999999996,
    currency: 'USD',
  },
  prose:
    'A portfolio that falls from a peak of 15000 USD to 12500 USD has a maximum drawdown of 16.666666666666664% (absolute loss 2500 USD) and needs about 19.999999999999996% gain to recover.',
} as const;
