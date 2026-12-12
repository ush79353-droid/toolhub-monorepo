/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2 m × 1 m bed at 30 cm depth',
  inputs: {
    length: '2',
    width: '1',
    lengthUnit: 'm' as const,
    widthUnit: 'm' as const,
    depthCm: '30',
    quantity: '1',
    mixId: '',
    topsoilPct: '',
    compostPct: '',
    othersPct: '',
  },
  outputs: {
    volumeM3: 0.6,
    topsoilM3: null,
    compostM3: null,
    othersM3: null,
    interpretation: '0.6 m³ soil for 1 bed(s).',
  },
  prose:
    'One raised bed 2 m long, 1 m wide, and 30 cm deep needs 0.6 m³ of soil.',
} as const;
