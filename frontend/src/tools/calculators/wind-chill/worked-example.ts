/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Moderate breeze at 5 °C',
  inputs: {
    temperature: 5,
    tempUnit: 'C' as const,
    windSpeed: 25,
    windUnit: 'kmh' as const,
    windPreset: 'moderate-breeze' as const,
  },
  outputs: {
    applicable: true,
    airTempFormatted: '5 °C',
    windFormatted: '25 km/h',
    windChill: 0.5159022620052633,
    windChillFormatted: '0.5 °C',
    difference: 4.484097737994737,
    differenceFormatted: '4.5 °C colder than air temperature',
  },
  prose:
    'At 5 °C with 25 km/h wind, wind chill is 0.5 °C, about 4.5 °C colder than the air temperature.',
} as const;