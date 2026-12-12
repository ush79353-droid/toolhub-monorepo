/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '52 weekly deposits of Rs100',
  inputs: {
    mode: 'deposit' as const,
    frequency: 'weekly' as const,
    periods: 52,
    startingDeposit: 100,
    increasePerPeriod: 0,
    targetBalance: 0,
    currency: 'PKR' as const,
  },
  outputs: {
    ok: true as const,
    mode: 'deposit' as const,
    frequency: 'weekly' as const,
    periods: 52,
    startingDeposit: 100,
    increasePerPeriod: 0,
    finalBalance: 5200,
    totalDeposited: 5200,
    currency: 'PKR' as const,
    periodUnitSingular: 'week',
    periodUnitPlural: 'weeks',
    balancesLabel: 'Weekly Balances',
  },
  prose:
    'Depositing Rs100 every week for 52 weeks with no increase yields a final balance of Rs5,200.',
} as const;
