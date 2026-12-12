/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '90 rounds in 1 minute',
  inputs: {
    rounds: 90,
    time: 1,
    timeUnit: 'minutes' as const,
  },
  outputs: {
    timeSeconds: 60,
    rpm: 90,
    rpmDisplay: '90',
    timeUnitLabel: 'Minutes',
  },
  prose:
    'Completing 90 rounds in 1 minute is 90 RPM (90 rounds per 60 seconds).',
} as const;
