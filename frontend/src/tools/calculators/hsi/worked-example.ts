/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'High HSI from early smoking and heavy CPD',
  inputs: {
    timeToFirst: 'within5' as const,
    cigarettesPerDay: 'ge31' as const,
  },
  outputs: {
    totalScore: 6,
    level: 'high' as const,
    interpretation:
      'High heaviness of smoking / nicotine dependence on this index.',
  },
  prose:
    'Smoking within 5 minutes of waking and ≥31 cigarettes per day scores 6 on the HSI (high dependence).',
} as const;
