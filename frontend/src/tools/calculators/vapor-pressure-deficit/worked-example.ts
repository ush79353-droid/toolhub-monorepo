/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Air VPD at 20 °C and 50% RH',
  inputs: {
    knowCanopy: false,
    humidityMode: 'rh' as const,
    airTempC: '20',
    relativeHumidityPercent: '50',
  },
  outputs: {
    vpdKPa: 1.169,
    label: 'VPD of air',
    interpretation: 'Air VPD ≈ 1.169 kPa.',
  },
  prose:
    'At 20 °C air temperature and 50% relative humidity, the vapor pressure deficit of air is about 1.169 kPa.',
} as const;