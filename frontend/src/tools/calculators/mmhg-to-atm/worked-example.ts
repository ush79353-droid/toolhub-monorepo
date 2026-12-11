/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '760 mmHg to atmospheres',
  inputs: {
    source: 'mmHg' as const,
    mmHg: 760,
    atm: null,
  },
  outputs: {
    mmHg: 760,
    atm: 1,
    pascals: 101325,
    explanation: '760 mmHg ÷ 760 = 1 atm',
  },
  prose:
    '760 mmHg equals 1 atm (101325 Pa), since 760 mmHg ÷ 760 = 1 atm.',
} as const;
