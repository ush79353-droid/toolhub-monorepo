/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One faucet dripping 1 drip/min for a month',
  inputs: {
    faucetCount: '1',
    dripsPerMinute: '1',
    timeValue: '1',
    timeUnit: 'mos' as const,
  },
  outputs: {
    dripCount: 43829,
    wastedWaterL: 10.9573,
    potentialBaths: 0.1,
    interpretation:
      '≈ 43,829 drips → 10.96 L (≈ 0.1 baths at 40 US gal).',
  },
  prose:
    'One faucet dripping once per minute for a month wastes about 43,829 drips (10.9573 L), roughly 0.1 baths at 40 US gal.',
} as const;
