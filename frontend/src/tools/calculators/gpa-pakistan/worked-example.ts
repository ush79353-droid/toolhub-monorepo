/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pakistan 4.0 scale semester GPA',
  inputs: {
    mode: 'semester' as const,
    scale: 'scale4' as const,
    courses: [
      { grade: 'A', credits: '3' },
      { grade: 'B+', credits: '3' },
      { grade: 'A-', credits: '4' },
      { grade: 'B', credits: '2' },
    ],
  },
  outputs: {
    gpa: 3.5583333333333336,
    totalQualityPoints: 42.7,
    totalCredits: 12,
    display: '3.56',
  },
  prose:
    'On the Pakistan 4.0 scale, grades A (3 cr), B+ (3 cr), A- (4 cr), and B (2 cr) yield 42.7 quality points and a semester GPA of 3.56.',
} as const;
