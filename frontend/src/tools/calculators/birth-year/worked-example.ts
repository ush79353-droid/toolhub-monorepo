/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age 52 before birthday on 2026-06-15',
  inputs: {
    referenceIso: '2026-06-15',
    age: 52,
    ageUnit: 'years' as const,
    birthdayRelation: 'before-birthday' as const,
  },
  outputs: {
    birthYear: 1973,
    referenceYear: 2026,
    referenceDateIso: '2026-06-15',
    referenceDateLabel: 'June 15, 2026',
    ageValue: 52,
    ageUnit: 'years' as const,
    ageLabel: '52 years',
    birthdayRelation: 'before-birthday' as const,
    relationLabel: 'before their birthday',
    methodLabel: 'Reference year − age − 1 (before birthday)',
    isApproximate: false,
    estimatedBirthDateIso: null,
  },
  prose:
    'Someone who is 52 years old before their birthday on June 15, 2026 was born in 1973.',
} as const;
