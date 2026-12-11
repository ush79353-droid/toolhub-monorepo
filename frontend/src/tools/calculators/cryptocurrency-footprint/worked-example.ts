/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'BTC 2021 energy intensity vs copper',
  inputs: {
    mode: 'energy' as const,
    minerId: 'btc',
    year: 2021 as const,
    exchangePrice: '67562',
    metalId: 'copper',
    marketPrice: '6.23',
    regionId: 'global',
    miningDurationDays: '7',
  },
  outputs: {
    energyCryptoKwhPerDollar: 4.3898,
    energyMetalKwhPerDollar: 0.9898,
    energyRatio: 4.43,
    householdHours: 3.7,
    interpretation:
      '≈ 4.39 kWh/$ for Bitcoin network vs 0.9898 kWh/$ for Copper (4.4:1). ~3.7 household-hours at 1.2 kW. Snapshot year 2021.',
  },
  prose:
    'Using the 2021 Bitcoin snapshot at $67,562/coin versus copper at $6.23/kg, mining uses about 4.3898 kWh/$ versus 0.9898 kWh/$ for copper (ratio 4.43, ~3.7 household-hours at 1.2 kW).',
} as const;
