/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'C major triad',
  inputs: {
    root: 'C' as const,
    chordType: 'maj' as const,
    key: 'none' as const,
  },
  outputs: {
    chordName: 'C Major',
    rootLabel: 'C',
    typeLabel: 'Major triad',
    notes: ['C', 'E', 'G'],
    notesJoined: 'C, E, G',
    formula: '1, 3, 5',
    intervals: ['Root', 'Major Third', 'Perfect Fifth'],
    intervalsJoined: 'Root, Major Third, Perfect Fifth',
    pitchClasses: [0, 4, 7],
    inSelectedKey: null,
    keyLabel: null,
  },
  prose:
    'A C major triad spells C, E, G (formula 1, 3, 5; intervals Root, Major Third, Perfect Fifth).',
} as const;
