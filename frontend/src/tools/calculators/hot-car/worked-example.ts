/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Dark closed car after 30 minutes in clear sun',
  inputs: {
    ambientTempC: 25,
    carColor: 'dark' as const,
    windowState: 'closed' as const,
    method: 'cloud-cover' as const,
    cloudCoverPercent: 0,
    latitudeDeg: 33.95,
    month: 7,
    day: 15,
    elapsedMinutes: 30,
  },
  outputs: {
    ambientTempC: 25,
    cabinTempC: 43.33333333333333,
    childCoreTempC: 38.099999999999994,
    elapsedMinutes: 30,
    cabinRiseC: 18.333333333333332,
    childRiseC: 1.2999999999999972,
    formattedCabinTemp: '43.3 °C',
    formattedChildTemp: '38.1 °C',
    formattedAmbientTemp: '25 °C',
    cabinTempF: 109.99999999999999,
    childCoreTempF: 100.58,
    riskLabel: 'Cabin in NWS heat-advisory range (educational proxy)',
    childRiskLabel:
      'Core temperature rising faster than an adult — still not safe in a parked car',
    accessibleChartSummary:
      'Outside air 25 °C (77 °F). After 30 minutes, illustrated cabin 43.3 °C and toddler core 38.1 °C. Cabin in NWS heat-advisory range (educational proxy). Core temperature rising faster than an adult — still not safe in a parked car. No temperature or ventilation makes leaving a child or pet unattended safe.',
    outsideRangeWarning: null,
  },
  prose:
    'At 25 °C outside, a dark closed car after 30 minutes in clear sun illustrates a cabin of about 43.33333333333333 °C (43.3 °C) and a toddler core near 38.099999999999994 °C (38.1 °C).',
} as const;
