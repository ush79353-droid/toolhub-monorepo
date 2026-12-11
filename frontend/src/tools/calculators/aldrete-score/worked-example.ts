/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Full Aldrete score of 10 (PACU ready)',
  inputs: {
    consciousness: '2',
    mobility: '2',
    respiration: '2',
    circulation: '2',
    color: '2',
  },
  outputs: {
    total: 10,
    band: 'ready',
    bandLabel:
      'Score 9–10 — often used as a PACU readiness threshold (institutional protocols vary)',
  },
  prose:
    'With 2 points in each of consciousness, mobility, respiration, circulation, and color, the Aldrete score is 10 (ready band).',
} as const;
