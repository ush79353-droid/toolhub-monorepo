/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One mortgage point vs no points on a $320,000 loan',
  inputs: {
    loanAmount: 320000,
    termMonths: 360,
    initialRatePercent: 6.5,
    compounding: 'monthly_uk_us' as const,
    dueDate: '2025-01-01',
    paymentType: 'upfront' as const,
    optionIPoints: 0,
    optionICost: 0,
    optionIRatePercent: 6.5,
    optionIIPoints: 1,
    optionIICost: 3200,
    optionIIRatePercent: 6.25,
  },
  outputs: {
    baselineMonthlyPayment: 2022.6176751774892,
    optionIMonthlyPayment: 2022.6176751774892,
    optionIIMonthlyPayment: 1970.2950413644623,
    optionIIMonthlySavings: 52.32263381302687,
    optionIIBreakEvenMonths: 62,
    optionIITotalInterest: 389306.2148911964,
  },
  prose:
    'On a $320,000 loan, paying 1 point ($3,200) upfront to cut the rate from 6.5% to 6.25% lowers the monthly payment from about $2,022.62 to about $1,970.30, saves about $52.32 per month, and breaks even in 62 months.',
} as const;
