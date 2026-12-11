/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add two lengths in feet and inches',
  inputs: {
    operation: 'add' as const,
    first: { feet: 5, inches: 8 },
    second: { feet: 2, inches: 4 },
    scalar: null,
    precision: 16,
  },
  outputs: {
    firstTotalInches: 68,
    secondTotalInches: 28,
    totalInches: 96,
    decimalFeet: 8,
    mixedLabel: '8 ft 0 in',
  },
  prose:
    'Adding 5 ft 8 in and 2 ft 4 in gives 96 inches, or 8 ft 0 in.',
} as const;
