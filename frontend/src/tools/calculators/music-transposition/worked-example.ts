/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Transpose C up a major second',
  inputs: {
    method: 'interval' as const,
    intervalSemitones: 2,
    direction: 'up' as const,
    originalKey: 'C' as const,
    targetKey: 'D' as const,
    noteCount: 1,
    notes: ['C'] as const,
  },
  outputs: {
    method: 'interval',
    direction: 'up',
    signedSemitones: 2,
    intervalLabel: 'Major second',
    originalJoined: 'C',
    transposedJoined: 'D',
  },
  prose:
    'Transposing C up a major second (+2 semitones) yields D.',
} as const;
