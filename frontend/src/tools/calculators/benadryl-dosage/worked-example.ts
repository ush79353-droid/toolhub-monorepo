/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult ULTRATAB labeled dose',
  inputs: {
    productId: 'ultratab' as const,
    ageYearsText: '30',
  },
  outputs: {
    status: 'labeled_dose' as const,
    doseLine: '1 to 2 tablets',
    ageYears: 30,
    productLabel: 'Benadryl® Allergy ULTRATAB',
    maxDosesPer24Hours: 6,
  },
  prose:
    'For a 30-year-old using Benadryl® Allergy ULTRATAB, the label dose is 1 to 2 tablets per dose, up to 6 doses in 24 hours.',
} as const;
