/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Arterial age for CAC 0 at chronologic age 55',
  inputs: {
    calciumScore: 0,
    chronologicAgeYears: 55,
  },
  outputs: {
    arterialAgeYears: 39.1,
    formattedArterialAge: '39',
    chronologicAgeYears: 55,
    ageDeltaYears: -16,
    comparisonLabel:
      'Arterial age is about 16 years younger than your chronologic age of 55.',
    ciLow: 32,
    ciHigh: 46,
    ciExactTable: true,
  },
  prose:
    'A coronary calcium score of 0 corresponds to an arterial age of 39.1 years (displayed 39), about 16 years younger than a chronologic age of 55.',
} as const;
