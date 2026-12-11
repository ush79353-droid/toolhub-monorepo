/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mean sac diameter from three diameters',
  inputs: {
    msdDisplayUnit: 'mm' as const,
    gaDisplayUnit: 'days' as const,
    lengthMm: 12,
    widthMm: 15,
    heightMm: 18,
  },
  outputs: {
    lengthMm: 12,
    widthMm: 15,
    heightMm: 18,
    msdMm: 15,
    msdDisplay: 15,
    gestationalAgeDays: 45,
    weeks: 6,
    daysRemainder: 3,
    ageInRange: true,
    formattedMsd: '15',
    formattedGestationalAge: '45',
    explanation:
      'MSD = (12 + 15 + 18) / 3 = 15 mm. Approximate menstrual age ≈ MSD + 30 → 45 days (educational; ± several days).',
  },
  prose:
    'Sac diameters of 12, 15, and 18 mm give a mean sac diameter of 15 mm, about 45 days gestational age.',
} as const;
