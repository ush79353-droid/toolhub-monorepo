/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single adult at standard 10%',
  inputs: {
    mode: 'single' as const,
    person1Kg: 70,
    preferencePercent: 10,
  },
  outputs: {
    estimatedBlanketWeightKg: 7,
    estimatedBlanketWeightLb: 15.43235835294143,
    closestCommercialLb: 15,
    individual1Kg: 7,
  },
  prose:
    'A 70 kg adult using the standard 10% preference gets a 7 kg blanket (~15.43 lb); the closest common retail size is 15 lb.',
} as const;