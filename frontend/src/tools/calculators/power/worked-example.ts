/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 kilowatt to other power units',
  inputs: {
    value: 1,
    unit: 'kilowatt' as const,
  },
  outputs: {
    watts: 1000,
    milliwatt: 1000000,
    watt: 1000,
    kilowatt: 1,
    mechanicalHorsepower: 1.3410220895950278,
    metricHorsepower: 1.3596216173039044,
    footPoundPerHour: 2655223.7373981555,
    footPoundPerMinute: 44253.728956635925,
    footPoundPerSecond: 737.5621492772653,
    btuPerHour: 3412.141633127942,
  },
  prose:
    '1 kilowatt equals 1000 W, about 1.341022 mechanical horsepower, and about 3412.141633 BTU/h.',
} as const;
