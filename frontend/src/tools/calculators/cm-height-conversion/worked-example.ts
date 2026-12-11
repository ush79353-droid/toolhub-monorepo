/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '175 cm to feet and inches',
  inputs: {
    source: 'centimeters' as const,
    centimeters: 175,
    feet: null,
    inches: null,
    meters: null,
    millimeters: null,
    totalInches: null,
    decimalFeet: null,
  },
  outputs: {
    centimeters: 175,
    feet: 5,
    inches: 8.897637795275585,
    meters: 1.75,
    millimeters: 1750,
    totalInches: 68.89763779527559,
    decimalFeet: 5.741469816272966,
    mixedLabel: '5 ft 8.9 in',
  },
  prose:
    'A height of 175 cm is 5 ft 8.9 in (1.75 m, 1750 mm).',
} as const;
