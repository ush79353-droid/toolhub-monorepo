/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'C E G identifies as C Major',
  inputs: {
    note1: 'C' as const,
    note2: 'E' as const,
    note3: 'G' as const,
    note4: 'none' as const,
    note5: 'none' as const,
    knowRoot: false,
    root: 'C' as const,
  },
  outputs: {
    distinctCount: 3,
    inputLabels: ['C', 'E', 'G'],
    duplicateWarning: false,
    primary: {
      chordName: 'C Major',
      rootId: 'C',
      rootLabel: 'C',
      quality: 'Major',
      typeLabel: 'Major triad',
      formula: '1, 3, 5',
      notesSpelled: ['C', 'E', 'G'],
      notesJoined: 'C, E, G',
      inversion: 'Root position',
      matchKind: 'exact',
      missingDegrees: [] as const,
      score: 1399.97,
    },
  },
  prose:
    'Notes C, E, and G identify as C Major (exact match, formula 1, 3, 5, root position).',
} as const;
