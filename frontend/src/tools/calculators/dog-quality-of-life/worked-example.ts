/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All domains scored 0',
  inputs: {
    mobility: 0 as const,
    nutrition: 0 as const,
    hydration: 0 as const,
    elimination: 0 as const,
    interaction: 0 as const,
    favoriteThings: 0 as const,
  },
  outputs: {
    total: 0,
    band: 'low' as const,
    bandLabel: 'Low quality-of-life score',
    interpretation:
      'Unfortunately, this result is low and it may be a reason to consider that your pet is suffering. Talk with a veterinarian promptly.',
  },
  prose:
    'Scoring all six domains at 0 gives a total of 0, in the low quality-of-life band.',
} as const;
