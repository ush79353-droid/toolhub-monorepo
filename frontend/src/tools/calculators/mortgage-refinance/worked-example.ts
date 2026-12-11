/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Refinance a $300,000 loan after 62 months',
  inputs: {
    originalPrincipal: 300000,
    originalTermMonths: 360,
    elapsedMonths: 62,
    currentAnnualRatePercent: 3.5,
    currentCompounding: 'monthly' as const,
    newTermMonths: 300,
    newAnnualRatePercent: 2.5,
    newCompounding: 'monthly' as const,
    pointsPercent: 1,
    closingCosts: 1500,
    cashInOut: 2500,
  },
  outputs: {
    currentPrincipal: 267965.00877243024,
    currentMonthlyPayment: 1347.134063426476,
    currentTotalInterest: 133480.94212865958,
    neuPrincipal: 270465.00877243024,
    neuMonthlyPayment: 1213.3512891749376,
    neuTotalInterest: 93540.37798005104,
    refinancingCost: 4204.6500877243025,
    monthlySavings: 133.78277425153829,
    breakEvenMonths: 32,
  },
  prose:
    'After 62 months on a $300,000 loan at 3.5%, refinancing the remaining about $267,965.01 into a 25-year loan at 2.5% with 1 point, $1,500 closing costs, and $2,500 cash out cuts the monthly payment from about $1,347.13 to about $1,213.35, saves about $133.78 per month, and breaks even in 32 months.',
} as const;
