/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'C Major in root position',
  inputs: {
    root: 'C',
    chordType: 'maj',
    inversionIndex: 0,
  },
  outputs: {
    chordName: 'C Major',
    originalJoined: 'C – E – G',
    invertedJoined: 'C – E – G',
    bassNote: 'C',
    slashNotation: 'C',
    figuredBass: '5/3',
    inversionLabel: 'Root position',
  },
  prose:
    'A C Major triad (C – E – G) in root position keeps C in the bass, written as C with figured bass 5/3.',
} as const;
