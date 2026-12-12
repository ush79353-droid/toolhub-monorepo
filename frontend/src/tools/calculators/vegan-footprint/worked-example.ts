/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One year of vegan days (365)',
  inputs: {
    days: 365,
  },
  outputs: {
    animalLives: 365,
    co2Kg: 3311.22,
    forestM2: 1017.29,
    grainKg: 6622.45,
    waterL: 1519842.83,
  },
  prose:
    'Over 365 vegan days the illustrative footprint is about 365 animal lives saved, 3,311.22 kg CO₂, and 1,519,842.83 L water versus Omni omnivore averages.',
} as const;