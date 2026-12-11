/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Reflective fire glass for a 50×50×5 cm pit',
  inputs: {
    densityGPerCm3: 1.4597,
    shape: 'rectangular' as const,
    lengthCm: 50,
    widthCm: 50,
    sideCm: null,
    diameterCm: null,
    depthCm: 5,
  },
  outputs: {
    densityGPerCm3: 1.4597,
    areaCm2: 2500,
    volumeCm3: 12500,
    weightG: 18246.25,
    weightKg: 18.2463,
    interpretation: '18.25 kg of fire glass for 2500 cm² × 5 cm (12500 cm³).',
  },
  prose:
    'A rectangular fire pit 50 cm by 50 cm filled 5 cm deep with reflective fire glass at 1.4597 g/cm³ needs about 18.2463 kg (18,246.25 g) of glass.',
} as const;
