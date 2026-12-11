/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '150 mmHg to atmospheres',
  inputs: {
    source: 'mmHg' as const,
    mmHg: 150,
    atm: null,
  },
  outputs: {
    source: 'mmHg',
    mmHg: 150,
    atm: 0.19736842105263158,
    explanation: '150 mmHg ÷ 760 = 0.19736842105263 atm',
  },
  prose:
    '150 mmHg equals 0.19736842105263158 atm (150 ÷ 760).',
} as const;
