/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Covered interest rate parity forward',
  inputs: {
    spot: 0.1735,
    annualisedPriceRatePercent: 0.8,
    annualisedBaseRatePercent: 3.2,
    contractDays: 90,
    priceRatePercent: 0.2,
    baseRatePercent: 0.8,
    version: 'covered' as const,
  },
  outputs: {
    forward: 0.17246726190476191,
    formattedForward: '0.172467',
  },
  prose:
    'With a spot of 0.1735, 90-day price and base rates of 0.2% and 0.8% (from 0.8% and 3.2% annualised), covered IRP gives a forward quote of 0.172467.',
} as const;
