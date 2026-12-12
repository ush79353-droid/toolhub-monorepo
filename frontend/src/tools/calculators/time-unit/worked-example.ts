/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 60 seconds to minutes',
  inputs: {
    value: 60,
    from: 'seconds' as const,
    to: 'minutes' as const,
  },
  outputs: {
    result: 1,
    display: '1',
  },
  prose:
    '60 seconds converts to 1 minute.',
} as const;
