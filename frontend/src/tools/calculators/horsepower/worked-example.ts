/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Quarter-mile HP from elapsed time',
  inputs: {
    method: 'elapsedTime' as const,
    vehicleWeight: '3500',
    vehicleWeightUnit: 'lb' as const,
    quarterMileTime: '13.5',
    trapSpeed: '105',
    trapSpeedUnit: 'mph' as const,
    outputUnit: 'hp' as const,
  },
  outputs: {
    method: 'elapsedTime' as const,
    vehicleWeightLb: 3500,
    quarterMileTimeSeconds: 13.5,
    trapSpeedMph: null,
    estimatedHorsepowerHp: 281.1606430676219,
    metricHorsepowerPs: 285.0602471172632,
    watts: 209661.45542943818,
    kilowatts: 209.66145542943818,
    displayValue: 281.1606430676219,
    displayUnit: 'hp' as const,
    formattedPrimary: '281.16 hp',
  },
  prose:
    'A 3500 lb vehicle running a 13.5 s quarter-mile estimates about 281.1606430676219 hp (281.16 hp displayed).',
} as const;
