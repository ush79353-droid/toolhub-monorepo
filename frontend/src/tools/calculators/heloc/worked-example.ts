/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fixed-rate HELOC 50k at 6%',
  inputs: {
    currentBalance: 50000,
    drawMonths: 120,
    repaymentMonths: 240,
    initialInterestRate: 6,
    upfrontFeePercent: 1,
    upfrontFeeFixed: 500,
    annualFee: 200,
    adjustmentType: 'none' as const,
    expectedRateAdjustment: 0,
    firstAdjustmentAfterYears: 0,
    adjustmentIntervalMonths: 12,
    maximumInterestRate: 6,
  },
  outputs: {
    initialPrincipal: 50000,
    drawMonths: 120,
    repaymentMonths: 240,
    totalMonths: 360,
    initialDrawPayment: 250,
    initialRepaymentPayment: 358.21552923908644,
    drawPeriodInterest: 30000,
    repaymentPeriodInterest: 35971.7270173788,
    totalInterest: 65971.7270173788,
    upfrontFees: 1000,
    recurringFees: 6000,
    totalFees: 7000,
    financingCost: 72971.7270173788,
    principalRepaid: 49999.999999999935,
    totalCashOutflow: 122971.72701737873,
  },
  prose:
    'A $50,000 HELOC at 6% with a 120-month draw and 240-month repayment has a $250 interest-only draw payment, about $358.22 initial repayment, $65,971.73 total interest, and $7,000 in fees.',
} as const;
