/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pfizer on-schedule max immunity date',
  inputs: {
    brand: 'pfizer' as const,
    firstDose: '2021-01-01',
    secondOnSchedule: true,
    secondDose: null,
  },
  outputs: {
    brand: 'pfizer',
    brandLabel: 'Pfizer-BioNTech',
    firstDoseIso: '2021-01-01',
    finalDoseIso: '2021-01-22',
    maxImmunityIso: '2021-02-05',
    daysFromFirst: 35,
    postFinalDoseDays: 14,
    singleDose: false,
  },
  prose:
    'For a Pfizer-BioNTech first dose on 2021-01-01 taken on schedule, the final dose is 2021-01-22 and the estimated maximum immunity date is 2021-02-05 (35 days from the first dose).',
} as const;
