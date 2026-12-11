/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All maneuvers negative',
  inputs: {
    spine: 'no' as const,
    pinkyLeft: 'no' as const,
    pinkyRight: 'no' as const,
    thumbLeft: 'no' as const,
    thumbRight: 'no' as const,
    elbowLeft: 'no' as const,
    elbowRight: 'no' as const,
    kneeLeft: 'no' as const,
    kneeRight: 'no' as const,
  },
  outputs: {
    total: 0,
    positives: 0,
  },
  prose:
    'A Beighton assessment with all nine maneuvers answered no scores 0 out of 9.',
} as const;
