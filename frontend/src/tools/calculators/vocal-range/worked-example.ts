/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two-octave span from C3 to C5',
  inputs: {
    lowNote: 'C' as const,
    lowOctave: 3,
    highNote: 'C' as const,
    highOctave: 5,
    adjustVoiceGroups: false,
    overrides: {},
  },
  outputs: {
    lowMidi: 48,
    highMidi: 72,
    semitones: 24,
    rangeDisplay: 'C3 – C5',
    intervalLabel: '2 octaves (24 semitones)',
    bestMatchName: 'Tenor',
    bestMatchCoverage: 1,
  },
  prose:
    'A vocal span from C3 to C5 covers 24 semitones (two octaves); the closest reference overlap is Tenor at 100% coverage.',
} as const;