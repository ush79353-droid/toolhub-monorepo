/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '500 mL over 4 h at 20 gtts/mL',
  inputs: {
    dropFactorText: '20',
    volumeText: '500',
    volumeUnit: 'mL' as const,
    timeText: '4',
    timeUnit: 'h' as const,
    flowVolumeUnit: 'mL' as const,
    flowTimeUnit: 'h' as const,
  },
  outputs: {
    volumeMl: 500,
    timeMin: 240,
    dropFactor: 20,
    dropsPerMin: 41.66666666666667,
    flowMlPerMin: 2.0833333333333335,
    formattedDrops: '41.6667',
    formattedFlow: '125',
  },
  prose:
    'Infusing 500 mL over 4 hours with a 20 gtts/mL drop factor gives about 41.6667 drops/min and a flow of 125 mL/h.',
} as const;
