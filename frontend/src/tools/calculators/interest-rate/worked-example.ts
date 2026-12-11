/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Loan interest rate from payment',
  inputs: {
    loanAmount: 10000,
    termYears: 10,
    termMonths: 0,
    capitalizationFrequency: 'monthly' as const,
    paymentFrequency: 'monthly' as const,
    periodicPayment: 150,
    prepaidFees: 200,
    loanedFees: 300,
    currency: 'USD' as const,
  },
  outputs: {
    annualNominalPercent: 13.1167,
    periodicRatePercent: 1.1612,
    earPercent: 13.9347,
    aprPercent: 14.9759,
    totalPayments: 18500,
    totalInterest: 8000,
    additionalFees: 500,
    adjustedPeriodicPayment: 159.52,
    formattedAnnualNominal: '13.1167',
    formattedPeriodicRate: '1.1612',
    formattedEar: '13.9347',
    formattedApr: '14.9759',
    formattedTotalPayments: '18,500.00',
    formattedTotalInterest: '8,000.00',
  },
  prose:
    'A $10,000 loan repaid with $150 monthly for 10 years (prepaid fees $200, loaned fees $300) implies a nominal rate of 13.1167%, EAR 13.9347%, and APR 14.9759%.',
} as const;
