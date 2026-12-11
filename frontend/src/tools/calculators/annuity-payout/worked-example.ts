/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fixed-length ordinary monthly payout depleting principal',
  inputs: {
    mode: 'fixedLength' as const,
    initialBalance: 100000,
    payoutFrequency: 'monthly' as const,
    annuityType: 'ordinary' as const,
    lengthYears: 10,
    lengthMonths: 0,
    paymentAmount: 0,
    annualRatePercent: 6,
    useAdvancedCompounding: false,
    compoundingFrequency: 'monthly' as const,
    finalBalance: 0,
    annualGrowthPercent: 0,
    currency: 'PKR' as const,
  },
  outputs: {
    mode: 'fixedLength' as const,
    currency: 'PKR' as const,
    periodicPayment: 1102.240261412723,
    paymentCount: 120,
    durationYears: 10,
    durationMonths: 0,
    totalInterest: 32268.831369526888,
    finalBalance: 0,
    totalWithdrawn: 132268.83136952654,
    payoutFrequency: 'monthly' as const,
    annuityType: 'ordinary' as const,
    formattedPayment: '1,102.24',
    formattedTotalInterest: '32,268.83',
    formattedFinalBalance: '0.00',
    summaryPrimary:
      'You can withdraw PKR1,102.24 at the end of each month to deplete your initial balance.',
    summaryInterest:
      'The total interest earned on the annuity is PKR32,268.83.',
  },
  prose:
    'A 100000 PKR balance at 6% annual return, withdrawn as an ordinary monthly annuity over 10 years to a 0 final balance, supports a periodic payment of 1102.240261412723.',
} as const;
