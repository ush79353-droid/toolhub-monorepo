/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'C major ascending scale',
  inputs: {
    root: 'C' as const,
    scaleId: 'major' as const,
    variation: 'ascending' as const,
    display: 'everything' as const,
  },
  outputs: {
    scaleName: 'C Major',
    notesJoined: 'C – D – E – F – G – A – B',
    notesPrettyJoined: 'C – D – E – F – G – A – B',
    formulaDegrees: '1 – 2 – 3 – 4 – 5 – 6 – 7',
    intervalPattern: 'W – W – H – W – W – W – H',
    toneCount: 7,
    variation: 'ascending',
  },
  prose:
    'The C major scale (ascending) is C – D – E – F – G – A – B, with interval pattern W – W – H – W – W – W – H and 7 notes.',
} as const;
