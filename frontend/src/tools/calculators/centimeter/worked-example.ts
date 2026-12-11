/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2.54 cm to inches',
  inputs: {
    value: 2.54,
    unit: 'cm' as const,
    otherImperial: 'thou' as const,
    otherMetric: 'um' as const,
  },
  outputs: {
    meters: 0.025400000000000002,
    cm: 2.54,
    in: 1.0000000000000002,
    mm: 25.400000000000002,
    m: 0.025400000000000002,
    thou: 1000.0000000000001,
    um: 25400.000000000004,
    cmDisplay: '2.54',
    inDisplay: '1',
  },
  prose: '2.54 cm equals 1 inch (0.0254 m).',
} as const;
