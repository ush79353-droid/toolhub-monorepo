/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '170 cm to meters and feet-inches',
  inputs: {
    source: 'centimeters' as const,
    centimeters: 170,
    otherUnit: 'mm' as const,
  },
  outputs: {
    meters: 1.7,
    centimeters: 170,
    metersPart: 1,
    centimetersPart: 70,
    inches: 66.92913385826772,
    feet: 5.577427821522309,
    feetPart: 5,
    inchesPart: 6.929133858267718,
    otherUnit: 'mm' as const,
    otherValue: 1700,
    mixedMetricLabel: '1 m 70 cm',
    mixedImperialLabel: '5 ft 6.9291338583 in',
  },
  prose:
    'A height of 170 cm equals 1.7 m (1 m 70 cm), or about 66.9291338583 in (5 ft 6.9291338583 in).',
} as const;
