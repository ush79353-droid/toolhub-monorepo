/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Death on 2025-01-10 at age 80 years',
  inputs: {
    deathIso: '2025-01-10',
    age: 80,
    ageUnit: 'years' as const,
  },
  outputs: {
    birthDateIso: '1945-01-10',
    birthDateLabel: 'January 10, 1945',
    deathDateIso: '2025-01-10',
    deathDateLabel: 'January 10, 2025',
    ageValue: 80,
    ageUnit: 'years' as const,
    ageLabel: '80 years',
    isEstimated: true,
    calculationLabel: 'Death date minus age',
    ageInDays: 29220,
    ageInYearsApprox: 80.00164274420419,
  },
  prose:
    'Someone who died on January 10, 2025 at age 80 years has an estimated birth date of January 10, 1945 (29,220 elapsed days).',
} as const;
