/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Semester GPA on a 4.0 scale',
  inputs: {
    mode: 'semester' as const,
    scale: 'scale4' as const,
    courses: [
      { name: 'Mathematics', grade: 'A', credits: '3' },
      { name: 'Physics', grade: 'B+', credits: '4' },
      { name: 'Biology', grade: 'A-', credits: '3' },
      { name: 'Chemistry', grade: 'B', credits: '2' },
    ],
    previousGpa: null,
    previousCredits: 0,
  },
  outputs: {
    semesterCredits: 12,
    semesterQualityPoints: 42.3,
    gpa: 3.525,
    summaryText: 'GPA 3.53 / 4.00',
  },
  prose:
    'With grades A (3 cr), B+ (4 cr), A- (3 cr), and B (2 cr) — 42.3 quality points over 12 credits — the semester GPA is 3.525 (displayed 3.53 / 4.00).',
} as const;
