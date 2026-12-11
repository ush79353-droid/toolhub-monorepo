/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ascending perfect fifth',
  inputs: {
    firstNote: 'C' as const,
    secondNote: 'G' as const,
    firstOctave: 4,
    secondOctave: 4,
    direction: 'ascending' as const,
  },
  outputs: {
    intervalName: 'Perfect fifth',
    semitones: 7,
    direction: 'ascending',
    firstPitchLabel: 'C4',
    secondPitchLabel: 'G4',
  },
  prose:
    'Ascending from C4 to G4 is a Perfect fifth spanning 7 semitones.',
} as const;
