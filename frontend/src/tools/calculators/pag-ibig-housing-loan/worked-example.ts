/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '₱1,000,000 loan at 6.375% for 20 years',
  inputs: {
    principal: 1_000_000,
    annualRatePercent: 6.375,
    paymentCount: 240,
  },
  outputs: {
    monthlyPrincipalAndInterest: 7382.323097981111,
    annualPrincipalAndInterest: 88587.87717577332,
    display: '7,382.32',
  },
  prose:
    'A ₱1,000,000 Pag-IBIG housing loan at 6.375% APR over 240 months has a monthly principal-and-interest payment of ₱7,382.32.',
} as const;
