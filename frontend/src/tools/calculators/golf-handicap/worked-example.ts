/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Course handicap from HI 10',
  inputs: {
    handicapIndex: 10,
    courseRating: 70,
    slopeRating: 121,
    par: 72,
  },
  outputs: {
    courseHandicap: 9,
    formula: '10 × (121/113) + (70 − 72)',
    summaryText: 'Course Handicap 9 (HI 10, Slope 121, CR 70, Par 72)',
  },
  prose:
    'A Handicap Index of 10 on a course with Slope 121, Course Rating 70, and Par 72 yields a Course Handicap of 9.',
} as const;
