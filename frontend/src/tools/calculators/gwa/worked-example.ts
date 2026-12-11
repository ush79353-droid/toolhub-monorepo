/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three courses → GWA 1.75',
  inputs: {
    system: 'gradePoint5' as const,
    courses: [
      { id: 'we-math', name: 'Mathematics', grade: '1.50', units: '3' },
      { id: 'we-physics', name: 'Physics', grade: '2.00', units: '3' },
      { id: 'we-biology', name: 'Biology', grade: '1.75', units: '2' },
    ],
  },
  outputs: {
    system: 'gradePoint5' as const,
    systemLabel: 'Grade Point Scale (0.00–5.00)',
    coursesUsed: 3,
    totalUnits: 8,
    totalWeighted: 14,
    gwa: 1.75,
    summaryText: 'GWA 1.75',
    explanation:
      'Your General Weighted Average is 1.75 based on 3 courses and 8 academic units.',
    formattedGwa: '1.75',
  },
  prose:
    'With Mathematics 1.50 (3 units), Physics 2.00 (3 units), and Biology 1.75 (2 units), total weighted 14 over 8 units gives a GWA of 1.75.',
} as const;
