/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Unweighted GPA for grades A, B, and C',
  inputs: {
    method: 'unweighted' as const,
    scale: 'scale4' as const,
    courses: [
      { grade: 'A', credits: '1', type: 'regular' as const },
      { grade: 'B', credits: '1', type: 'regular' as const },
      { grade: 'C', credits: '1', type: 'regular' as const },
    ],
  },
  outputs: {
    unweightedGpa: 3,
    display: '3.00',
    showsWeighted: false,
  },
  prose:
    'Equal-credit grades of A, B, and C on a 4.0 scale give an unweighted GPA of 3.00.',
} as const;
