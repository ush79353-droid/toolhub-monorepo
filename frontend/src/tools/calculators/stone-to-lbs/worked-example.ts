/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 10 stone to pounds',
  inputs: {
    source: 'st' as const,
    value: 10,
    otherUnit: 'kg' as const,
  },
  outputs: {
    st: 10,
    lb: 140,
    otherValue: 63.502931800000006,
    otherUnit: 'kg' as const,
    explanation: '10 st = 140 lb = 63.5029318 kg',
  },
  prose:
    '10 stone equals 140 lb (and 63.5029318 kg) using 14 pounds per stone.',
} as const;
