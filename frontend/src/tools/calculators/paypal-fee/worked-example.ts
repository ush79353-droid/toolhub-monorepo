/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$100 US checkout fee 3.49% + $0.49',
  inputs: {
    amount: 100,
    percentageFee: 3.49,
    fixedFee: 0.49,
    additionalPercentageFee: 0,
    currency: 'USD' as const,
  },
  outputs: {
    grossAmount: 100,
    percentageFeeAmount: 3.49,
    additionalFeeAmount: 0,
    fixedFeeAmount: 0.49,
    totalFee: 3.98,
    netAmount: 96.02,
    effectiveFeePercentage: 3.9800000000000004,
  },
  prose:
    'A $100 payment at 3.49% plus a $0.49 fixed fee costs $3.98, leaving a net of $96.02.',
} as const;
