/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One kilowatt-hour in joules and related units',
  inputs: {
    value: 1,
    unit: 'kilowattHour',
  },
  outputs: {
    joules: 3600000,
    kilojoule: 3600,
    megajoule: 3.6,
    wattHour: 1000,
    kilowattHour: 1,
    jouleDisplay: '3,600,000',
    megajouleDisplay: '3.6',
  },
  prose:
    '1 kilowatt-hour equals 3,600,000 joules (3,600 kJ, 3.6 MJ, or 1,000 Wh).',
} as const;
