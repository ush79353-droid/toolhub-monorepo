/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'MAP from 120/80 mmHg',
  inputs: {
    sbpMmHg: 120,
    dbpMmHg: 80,
  },
  outputs: {
    mapMmHg: 93.33333333333333,
    pulsePressureMmHg: 40,
    formattedMap: '93.33',
  },
  prose:
    'With SBP 120 mmHg and DBP 80 mmHg, mean arterial pressure is 93.33 mmHg and pulse pressure is 40 mmHg.',
} as const;
