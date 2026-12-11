/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Harness chart ranges for 10 kg and 50 cm girth',
  inputs: {
    weightKg: 10,
    girthCm: 50,
  },
  outputs: {
    minWeightKg: 4.54,
    maxWeightKg: 24.95,
    minGirthCm: 33.02,
    maxGirthCm: 58.42,
    interpretation:
      'For this girth, chart weight ≈ 4.5–24.9 kg; for this weight, girth ≈ 33–58.4 cm.',
  },
  prose:
    'For a 10 kg dog with 50 cm chest girth, the chart suggests about 4.54–24.95 kg by girth and 33.02–58.42 cm girth by weight.',
} as const;
