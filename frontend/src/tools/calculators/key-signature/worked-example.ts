/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'C major key signature',
  inputs: {
    calcMode: 'from-key' as const,
    keyId: 'C' as const,
    mode: 'major' as const,
    sharpCount: '0',
    flatCount: '0',
  },
  outputs: {
    keyId: 'C',
    keyLabel: 'C major',
    mode: 'major' as const,
    sharps: 0,
    flats: 0,
    accidentalsJoined: 'None (open key)',
    relativeId: 'Am',
    relativeLabel: 'A minor',
    parallelId: 'Cm',
    parallelLabel: 'C minor',
    interpretation:
      'C major has no sharps or flats. Its relative minor is A minor.',
    summaryText:
      'C major · no accidentals · accidentals: None (open key) · relative: A minor · parallel: C minor',
  },
  prose:
    'C major has no sharps or flats; its relative minor is A minor and its parallel is C minor.',
} as const;
