/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 72 inches to meters',
  inputs: {
    source: 'inches' as const,
    inches: 72,
    meters: null,
    feetPart: null,
    inchesPart: null,
  },
  outputs: {
    inches: 72,
    meters: 1.8288,
    feetPart: 6,
    inchesPart: 0,
    mixedLabel: '6 ft 0 in',
    explanation: '72 in × 0.0254 = 1.8288 m',
  },
  prose:
    '72 inches equals 1.8288 meters (6 ft 0 in).',
} as const;
