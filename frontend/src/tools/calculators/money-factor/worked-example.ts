/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Money factor from 6% interest rate',
  inputs: {
    interestRatePercent: 6,
  },
  outputs: {
    interestRatePercent: 6,
    moneyFactor: 0.0025,
    formattedInterestRate: '6',
    formattedMoneyFactor: '0.0025',
  },
  prose:
    'An interest rate of 6% converts to a money factor of 0.0025 (rate ÷ 2400).',
} as const;
