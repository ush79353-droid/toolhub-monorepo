/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'C Major up a major second',
  inputs: {
    root: 'C',
    chordType: 'maj',
    method: 'interval',
    intervalSemitones: 2,
    destinationRoot: 'G',
    direction: 'up',
  },
  outputs: {
    transposedRoot: 'D',
    transposedChordName: 'D Major',
    transposedJoined: 'D – F# – A',
    appliedSemitones: 2,
    intervalLabel: 'Major second (2)',
  },
  prose:
    'Transposing C Major up a major second (2 semitones) yields D Major with notes D – F# – A.',
} as const;
