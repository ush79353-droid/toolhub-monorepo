/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Spindle layout for a 75 cm railing bay',
  inputs: {
    insideDistanceCm: 75,
    spindleWidthCm: 2,
    maxSpacingCm: 10,
    spacingOption: 'both' as const,
  },
  outputs: {
    spindleCount: 6,
    unitLengthCm: 12,
    evenSpacingCm: 9,
    centeredEndSpacingCm: 6.5,
    centeredGapCm: 10,
  },
  prose:
    'For a 75 cm inside span with 2 cm spindles and a 10 cm max gap, you get 6 spindles with even gaps of 9 cm, or centered ends of 6.5 cm with 10 cm gaps between spindles.',
} as const;
