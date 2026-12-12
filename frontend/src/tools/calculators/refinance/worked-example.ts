/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Refinance $250k balance to 6% for 20 years',
  inputs: {
    remainingBalance: 250_000,
    currentMonthlyPayment: 1_800,
    currentRatePercent: 7,
    newTermYears: 20,
    newRatePercent: 6,
    pointsPercent: 2,
    costsAndFees: 1_500,
    cashOutAmount: 0,
  },
  outputs: {
    currentRemainingMonths: 285.6939919118876,
    currentRemainingInterest: 264249.1854413977,
    newMonthlyPayment: 1791.077646195432,
    newLoanAmount: 250000,
    pointsCost: 5000,
    closingCosts: 6500,
    monthlyPaymentDiff: -8.922353804568047,
    currentTotalInterest: 264249.1854413977,
    newTotalInterest: 179858.6350869037,
    interestDiff: -84390.55035449401,
    breakEvenMonths: 728.5073134705939,
    netSavings: 77890.55035449401,
  },
  prose:
    'Refinancing a $250,000 balance at 7% with an $1,800 payment into a 20-year loan at 6% with 2 points and $1,500 fees yields a new payment of about $1,791.08 and net savings of about $77,890.55 after closing costs.',
} as const;
