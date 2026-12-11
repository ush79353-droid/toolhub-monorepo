/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Men dress pants waist 32 in',
  inputs: {
    sizingCategory: 'men' as const,
    measurementMethod: 'dress-pants-size' as const,
    numericalBeltSize: null,
    numericalUnit: 'in' as const,
    generalBeltSize: 'M' as const,
    waistCircumference: null,
    waistUnit: 'cm' as const,
    existingBeltLength: null,
    existingUnit: 'cm' as const,
    clothingSize: '32',
    sizingSystem: 'US' as const,
    pantsWaistInches: 32,
  },
  outputs: {
    recommendedBeltSizeInches: 34,
    recommendedBeltSizeCm: 86.36,
  },
  prose:
    'For men, a US dress pants waist of 32 in maps to a recommended belt size of 34 in (86.36 cm).',
} as const;
