/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5000 bricks at 24 per bag',
  inputs: {
    unit: 'bricks' as const,
    count: 5000,
    yieldPerBag: 24,
    bagWeightKg: 36.2874,
  },
  outputs: {
    bags: 209,
    bagWeightKg: 36.2874,
    totalWeightKg: 7584.0666,
    interpretation: '209 bags · 7584.07 kg.',
  },
  prose:
    'Laying 5000 bricks at a yield of 24 bricks per bag needs 209 bags (about 7584.07 kg at 36.2874 kg per bag).',
} as const;
