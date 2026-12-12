/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Twig at 100% health',
  inputs: {
    materialId: 'twig' as const,
    healthPercent: 100,
  },
  outputs: {
    materialLabel: 'Twig',
    fullDecayHours: 1,
    remainingHours: 1,
    remainingSeconds: 3600,
    formattedDuration: '1 hour',
  },
  prose:
    'Twig at 100% health has a remaining decay time of 1 hour (full decay duration 1 hour).',
} as const;
