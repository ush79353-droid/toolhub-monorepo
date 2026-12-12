/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Matched urine and serum osmolality',
  inputs: {
    serumPotassiumText: '4',
    urinePotassiumText: '40',
    serumOsmolalityText: '300',
    urineOsmolalityText: '300',
  },
  outputs: {
    ttkg: 10,
    formattedTtkg: '10',
  },
  prose:
    'With serum potassium 4 mmol/L, urine potassium 40 mmol/L, and matching osmolality of 300 mOsm/kg on both sides, the TTKG is 10.',
} as const;