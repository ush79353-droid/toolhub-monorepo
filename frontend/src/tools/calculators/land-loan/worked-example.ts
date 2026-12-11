/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly land loan amortization',
  inputs: {
    landValue: 100000,
    downPaymentPercent: 20,
    annualRatePercent: 6,
    termYears: 15,
    termMonths: 0,
    paymentFrequency: 'monthly' as const,
  },
  outputs: {
    downPayment: 20000,
    loanValue: 80000,
    numberOfPayments: 180,
    periodicRatePercent: 0.5,
    periodicPayment: 675.0854624387698,
    totalPayment: 121515.38323897857,
    totalInterest: 41515.38323897857,
  },
  prose:
    'A $100,000 land purchase with 20% down, 6% APR, and a 15-year monthly term finances $80,000 over 180 payments of $675.0854624387698 each (total interest $41515.38323897857).',
} as const;
