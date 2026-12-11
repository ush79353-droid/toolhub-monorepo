/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Glycemic load from GI and carbs',
  inputs: {
    gi: 80,
    carbsGrams: 7,
  },
  outputs: {
    gl: 5.6,
    band: 'low',
    bandLabel: 'Low GL',
    formattedGl: '5.6',
  },
  prose:
    'A food with GI 80 and 7 g available carbohydrate has a glycemic load of 5.6 (Low GL).',
} as const;
