/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '40-question test with 7 wrong',
  inputs: {
    total: 40,
    wrong: 7,
    letterBands: [
      { letter: 'A+' as const, minPercent: '97' },
      { letter: 'A' as const, minPercent: '93' },
      { letter: 'A-' as const, minPercent: '90' },
      { letter: 'B+' as const, minPercent: '87' },
      { letter: 'B' as const, minPercent: '83' },
      { letter: 'B-' as const, minPercent: '80' },
      { letter: 'C+' as const, minPercent: '77' },
      { letter: 'C' as const, minPercent: '73' },
      { letter: 'C-' as const, minPercent: '70' },
      { letter: 'D+' as const, minPercent: '67' },
      { letter: 'D' as const, minPercent: '63' },
      { letter: 'D-' as const, minPercent: '60' },
      { letter: 'F' as const, minPercent: '0' },
    ],
  },
  outputs: {
    correct: 33,
    percentage: 82.5,
    percentageDisplay: '82.50',
    letterGrade: 'B-' as const,
  },
  prose:
    'On a 40-question test with 7 wrong (33 correct), the score is 82.50% (B-).',
} as const;
