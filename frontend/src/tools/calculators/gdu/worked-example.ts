/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Celsius GDU day with default crop temperatures',
  inputs: {
    unit: 'C' as const,
    maxCropTemp: 30,
    baseTemp: 10,
    maxTemp: 25,
    minTemp: 15,
  },
  outputs: {
    unit: 'C' as const,
    gdu: 10,
    interpretation: 'Growing degree units ≈ 10 °C-days for this day.',
  },
  prose:
    'With a daily max of 25°C and min of 15°C (base 10°C, crop max 30°C), growing degree units are 10 °C-days.',
} as const;
