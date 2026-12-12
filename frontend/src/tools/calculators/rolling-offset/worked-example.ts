/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rolling offset 100×50 cm at 45°',
  inputs: {
    rollCm: 100,
    setCm: 50,
    bendDeg: 45,
  },
  outputs: {
    trueOffsetCm: 111.8034,
    travelCm: 158.1139,
    runCm: 111.8034,
    bendDeg: 45,
    interpretation: 'True offset 111.8 cm · travel 158.11 cm · run 111.8 cm.',
  },
  prose:
    'A pipe rolling offset with 100 cm roll, 50 cm set, and 45° bends has a true offset of 111.8034 cm, travel of 158.1139 cm, and run of 111.8034 cm.',
} as const;
