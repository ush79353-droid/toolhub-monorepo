/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25.5 in scale, 24 frets',
  inputs: {
    scaleLength: 25.5,
    scaleLengthText: '25.5',
    unit: 'in' as const,
    fretCount: 24,
  },
  outputs: {
    scaleLength: 25.5,
    scaleLengthMm: 647.6999999999999,
    unitLabel: 'Inches (in)',
    fretCount: 24,
    fret1FromNut: 1.431205026616815,
    fret1FromNutLabel: '1.431 in',
    fret12FromNut: 12.75,
    fret12FromNutLabel: '12.75 in',
    summaryText:
      'Scale length: 25.5 in\nFrets: 24\nFret 1: 1.431 in\nFret 5: 6.397 in\nFret 12: 12.75 in\nFret 24: 19.125 in',
  },
  prose:
    'On a 25.5 in scale with 24 frets, the 1st fret is 1.431 in from the nut and the 12th fret is at 12.75 in (half the scale).',
} as const;
