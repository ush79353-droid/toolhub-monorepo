/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US twin birth rate at maternal age 32',
  inputs: {
    stratumMode: 'by_age' as const,
    motherAgeYears: 32,
  },
  outputs: {
    twinBirthsPerThousand: 33.2,
    percentTwinBirths: 3.32,
    formattedRatePerThousand: '33.2 per 1,000 births',
    formattedPercent: '3.32%',
    oneInN: 30,
    formattedOneInN: 'about 1 in 30',
    stratumDescription: 'Maternal age 32 (30–34 years)',
    overallUsReferenceRate: 30.1,
  },
  prose:
    'At maternal age 32 (30–34 years), the US twin birth rate is 33.2 per 1,000 births (3.32%, about 1 in 30).',
} as const;
