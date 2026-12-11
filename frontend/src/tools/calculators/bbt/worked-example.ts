/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'BBT timing adjustment when waking 30 minutes late',
  inputs: {
    usualHours: 6,
    usualMinutes: 30,
    actualHours: 7,
    actualMinutes: 0,
    measuredTemperature: 36.6,
    temperatureUnit: 'celsius' as const,
  },
  outputs: {
    timeDifferenceMinutes: -30,
    temperatureDifferenceCelsius: -0.05,
    adjustedCelsius: 36.55,
    formattedAdjusted: '36.55 °C',
    formattedMeasured: '36.6 °C',
  },
  prose:
    'Measuring 36.6 °C at 07:00 instead of the usual 06:30 yields a −30 min gap and an adjusted BBT of 36.55 °C.',
} as const;
