/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Chest x-ray effective dose vs annual background',
  inputs: {
    effectiveDosePerExamMSv: 0.1,
    examCount: 1,
    examLabel: 'Chest x-ray (2 views)',
    procedureLabel: 'X-ray',
  },
  outputs: {
    effectiveDosePerExamMSv: 0.1,
    examCount: 1,
    totalDoseMSv: 0.1,
    formattedEffectiveDose: '0.1',
    formattedTotalDose: '0.1',
    percentOfAnnualUS: 1.6129032258064515,
    percentOfNaturalBackground: 3.225806451612903,
    formattedPercentAnnual: '1.61',
    formattedPercentBackground: '3.23',
  },
  prose:
    'One chest x-ray (2 views) at 0.1 mSv is about 1.61% of the US average annual dose and 3.23% of natural background.',
} as const;
