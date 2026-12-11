/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 meters to feet',
  inputs: {
    source: 'meters' as const,
    meters: 5,
    feet: null,
  },
  outputs: {
    source: 'meters' as const,
    meters: 5,
    feet: 16.404199475065617,
    explanation: '5 m ÷ 0.3048 = 16.404199475066 ft',
  },
  prose: '5 meters equals 16.404199475065617 feet (5 m ÷ 0.3048).',
} as const;
