/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hyperbolic functions at x = 1',
  inputs: {
    x: 1,
    precision: 6,
  },
  outputs: {
    sinh: 1.1752011936438014,
    sinhFormatted: '1.175201',
    cosh: 1.5430806348152437,
    coshFormatted: '1.543081',
    tanh: 0.7615941559557649,
    tanhFormatted: '0.761594',
    coth: 1.3130352854993312,
    cothFormatted: '1.313035',
    sech: 0.6480542736638855,
    sechFormatted: '0.648054',
    csch: 0.8509181282393216,
    cschFormatted: '0.850918',
  },
  prose:
    'At x = 1, sinh(x) ≈ 1.175201, cosh(x) ≈ 1.543081, tanh(x) ≈ 0.761594, coth(x) ≈ 1.313035, sech(x) ≈ 0.648054, and csch(x) ≈ 0.850918.',
} as const;
