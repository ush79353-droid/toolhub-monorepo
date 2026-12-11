/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ATM call: premium 5, one contract',
  inputs: {
    mode: 'call' as const,
    assetPrice: 100,
    strikePrice: 100,
    optionPrice: 5,
    contracts: 1,
    currency: 'PKR' as const,
  },
  outputs: {
    totalPremiumCost: 500,
    breakEvenPrice: 105,
    intrinsicPerShare: 0,
    timeValuePerShare: 5,
    profitLossAtAsset: -500,
    moneyness: 'atm',
    contractMultiplier: 100,
  },
  prose:
    'A call with asset and strike both at 100 and a premium of 5 costs 500 for one contract (×100), breaks even at 105, and is at the money with a P/L of −500 at the current asset price.',
} as const;
