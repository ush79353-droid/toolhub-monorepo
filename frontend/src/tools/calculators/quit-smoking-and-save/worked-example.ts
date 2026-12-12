/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One pack a day for 30 days, no investment growth',
  inputs: {
    currency: 'USD' as const,
    cigarettesPerDay: 20,
    packSize: 20,
    packCost: 10,
    durationDays: 30,
    annualReturn: 0,
    schedule: 'monthly' as const,
    startingBalance: 0,
    allocationPercent: 100,
    priceIncrease: 0,
    inflation: 0,
    chartAxis: 'years' as const,
    goals: [] as { id: string; label: string; amount: number }[],
    quitDaysElapsed: null,
  },
  outputs: {
    packsPerDay: 1,
    dailyCost: 10,
    weeklyCost: 70,
    monthlyCost: 304.37,
    annualCost: 3652.43,
    cigarettesAvoided: 600,
    packsAvoided: 30,
    moneySaved: 300,
    endingBalance: 300,
  },
  prose:
    'Smoking 20 cigarettes/day at $10/pack costs $10/day; quitting for 30 days avoids 600 cigarettes and saves $300 (ending balance $300 with 0% return).',
} as const;
