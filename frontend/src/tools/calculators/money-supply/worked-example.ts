/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Textbook money supply aggregates from component balances',
  inputs: {
    definition: 'textbook' as const,
    currency: 'USD' as const,
    magnitude: 'units' as const,
    federalReserveNotes: 2_050_000,
    coins: 50_000,
    currencyInCirculation: 2_100_000,
    reserveBalances: 4_050_000,
    demandDeposits: 4_000_000,
    travelersChecks: 1_000,
    otherCheckableDeposits: 4_000_000,
    savingsDeposits: 11_400_000,
    eligibleMoneyMarketFunds: 500_000,
    eligibleTimeDeposits: 640_000,
    largeTimeDeposits: 2_000_000,
    institutionalMoneyMarketFunds: 800_000,
    otherLiquidInstruments: 500_000,
  },
  outputs: {
    m0: 2100000,
    monetaryBase: 6150000,
    m1: 21501000,
    m2: 22641000,
    mzm: 22001000,
    m3: 25441000,
    m4: 25941000,
  },
  prose:
    'With notes 2,050,000, coins 50,000, circulation 2,100,000, reserves 4,050,000, demand 4,000,000, traveler’s checks 1,000, other checkable 4,000,000, savings 11,400,000, eligible MMF 500,000, eligible time 640,000, large time 2,000,000, institutional MMF 800,000, and other liquid 500,000, M0 is 2,100,000, the monetary base is 6,150,000, M1 is 21,501,000, M2 is 22,641,000, MZM is 22,001,000, M3 is 25,441,000, and M4 is 25,941,000.',
} as const;
