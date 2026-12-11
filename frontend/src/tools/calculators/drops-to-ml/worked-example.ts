/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 drops at 20 drops/mL',
  inputs: {
    source: 'drops' as const,
    drops: 100,
    ml: null,
    dropsPerMl: 20,
  },
  outputs: {
    source: 'drops' as const,
    drops: 100,
    ml: 5,
    dropsPerMl: 20,
    mlPerDrop: 0.05,
    factorAssumed: true,
  },
  prose:
    'At the assumed 20 drops per mL, 100 drops equal 5 mL (0.05 mL per drop).',
} as const;
