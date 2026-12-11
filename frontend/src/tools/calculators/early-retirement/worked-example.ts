/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$60k income, $30k expenses, 5% return, 4% withdrawal',
  inputs: {
    netIncome: 60000,
    expenses: 30000,
    initialBalance: 0,
    annualReturnPercent: 5,
    withdrawalRatePercent: 4,
  },
  outputs: {
    monthlyDeposit: 2500,
    requiredBalance: 750000,
    monthsExact: 196.39558601560685,
    monthsWhole: 197,
    yearsPart: 16,
    monthsPart: 5,
    durationYears: 16.416666666666668,
    durationMonths: 197,
    totalContribution: 492500,
    totalInterest: 257500,
    finalBalance: 753355.17722905,
    alreadyIndependent: false,
    unreachable: false,
    statusMessage: null,
  },
  prose:
    'With $60,000 net income, $30,000 expenses, a 5% return, and a 4% withdrawal rate, it takes 16 years and 5 months to reach the $750,000 required balance.',
} as const;
