/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Heat cycle dates from 2026-01-01 start',
  inputs: {
    firstDay: '2026-01-01',
    cycleLengthMonths: null,
  },
  outputs: {
    heatEndEarly: '2026-01-19',
    heatEndLate: '2026-01-22',
    nextHeatEarly: '2026-06-02',
    nextHeatLate: '2026-09-02',
    nextHeatCustom: null,
    interpretation:
      'Heat roughly 2026-01-19–2026-01-22; next cycle often 2026-06-02–2026-09-02.',
  },
  prose:
    'If heat starts on 2026-01-01, it roughly ends 2026-01-19–2026-01-22, with the next cycle often 2026-06-02–2026-09-02.',
} as const;
