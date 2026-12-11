/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 mL over 60 min with drop factor 15',
  inputs: {
    volumeText: '100',
    volumeUnit: 'mL' as const,
    timeText: '60',
    timeUnit: 'min' as const,
    dropFactorText: '15',
  },
  outputs: {
    dropsPerMinute: 25,
    dropsPerHour: 1500,
    mlPerHour: 100,
    formattedDropsPerMinute: '25',
    formattedDropsPerHour: '1500',
    formattedMlPerHour: '100',
  },
  prose:
    'Infusing 100 mL over 60 minutes with a drop factor of 15 gtts/mL gives 25 drops per minute (1500 per hour) at 100 mL/h.',
} as const;
