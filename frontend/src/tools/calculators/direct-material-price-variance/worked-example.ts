/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Unfavorable material price variance',
  inputs: {
    standardRate: 100,
    actualRate: 120,
    quantity: 500,
    currency: 'PKR' as const,
  },
  outputs: {
    variance: 10000,
    status: 'unfavorable' as const,
    varianceDisplay: '10,000.00',
  },
  prose:
    'With a standard rate of 100 and actual rate of 120 on quantity 500, the direct material price variance is 10,000.00 PKR (unfavorable).',
} as const;
