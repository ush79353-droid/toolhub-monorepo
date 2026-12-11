/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Checked bag at 62 linear inches',
  inputs: {
    length: 30,
    lengthUnit: 'in' as const,
    width: 20,
    widthUnit: 'in' as const,
    height: 12,
    heightUnit: 'in' as const,
  },
  outputs: {
    totalLinearInches: 62,
    totalLinearCm: 157.48,
    vs62Label: 'Equals the common 62 linear-inch checked-bag reference',
  },
  prose:
    'A bag measuring 30 + 20 + 12 inches totals 62 linear inches (157.48 cm), matching the common checked-bag reference.',
} as const;
