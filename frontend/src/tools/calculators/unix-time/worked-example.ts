/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Unix seconds to UTC on 2026-11-15',
  inputs: {
    unixSeconds: 1_794_744_000,
  },
  outputs: {
    utcDate: '2026-11-15',
    utcTime: '12:00:00',
    utcDisplay: '2026-11-15 12:00:00 UTC',
    iso: '2026-11-15T12:00:00.000Z',
  },
  prose:
    'Unix time 1794744000 seconds is 2026-11-15 12:00:00 UTC (2026-11-15T12:00:00.000Z).',
} as const;