/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 min Bruce, 1 mm ST, no angina',
  inputs: {
    durationMinutes: 10,
    stDeviationMm: 1,
    angina: 'none' as const,
  },
  outputs: {
    score: 5,
    anginaIndexNumeric: 0,
    statusDetail:
      'DTS = 10 − 5×1 − 4×0 (Bruce minutes, ST mm, angina index). Negative scores are allowed.',
  },
  prose:
    'With 10 minutes on the Bruce protocol, 1 mm ST deviation, and no angina, the Duke treadmill score is 5 (10 − 5×1 − 4×0).',
} as const;
