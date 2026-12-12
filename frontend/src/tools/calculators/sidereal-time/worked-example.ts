/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GMST at J2000.0 noon UTC',
  inputs: {
    date: '2000-01-01',
    time: '12:00',
    utcOffset: 0,
    longitude: 0,
    latitude: 0,
    rightAscension: null,
    mode: 'greenwich-mean' as const,
  },
  outputs: {
    julianDate: 2451545,
    julianCenturies: 0,
    gmstHours: 18.697374558,
    gastHours: 18.697136159514997,
    primaryHours: 18.697374558,
    siderealTimeFormatted: '18:41:50.5',
  },
  prose:
    'At J2000.0 noon UTC (2000-01-01 12:00), Greenwich Mean Sidereal Time is 18.697374558 h, formatted 18:41:50.5.',
} as const;
