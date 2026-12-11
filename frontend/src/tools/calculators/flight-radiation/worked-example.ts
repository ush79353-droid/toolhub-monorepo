/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three-hour flight at 0.003 mSv/h',
  inputs: {
    flightDuration: '3',
    flightDurationUnit: 'h' as const,
    doseRate: '0.003',
    doseRateUnit: 'mSv/h' as const,
    doseUnit: 'mSv' as const,
    numberOfFlights: '1',
  },
  outputs: {
    doseMicrosieverts: 9,
    dosePerFlightMicrosieverts: 9,
    numberOfFlights: 1,
    flightHours: 3,
    doseRateUSvPerH: 3,
    formattedDose: '0.009 mSv',
    formattedPerFlight: '0.009 mSv',
  },
  prose:
    'A 3-hour flight at 0.003 mSv/h delivers 9 µSv (0.009 mSv) of estimated cosmic radiation dose.',
} as const;
