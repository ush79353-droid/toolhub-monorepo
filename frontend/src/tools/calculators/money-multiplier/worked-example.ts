/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Money multiplier with 10% reserves',
  inputs: {
    checkableDeposits: 1000000,
    reserveRatioPercent: 10,
    currencyInCirculation: 200000,
  },
  outputs: {
    bankReserves: 100000,
    monetaryBase: 300000,
    moneySupply: 1200000,
    moneyMultiplier: 4,
    currencyDepositRatio: 0.2,
    reserveDepositRatio: 0.1,
    simpleDepositMultiplier: 10,
  },
  prose:
    'With checkable deposits of 1,000,000, a 10% reserve ratio, and 200,000 in currency, the money multiplier is 4 (money supply 1,200,000 ÷ monetary base 300,000).',
} as const;
