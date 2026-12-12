/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '60 min at UV index 2',
  inputs: {
    uvIndex: 2,
    weather: 'clear' as const,
    altitudePreset: 'high' as const,
    altitudeMeters: 3000,
    phototype: 'III' as const,
    useSunscreen: false,
    spf: null,
    spfPreset: '30' as const,
    durationMinutes: 60,
  },
  outputs: {
    erythemalIrradianceWm2: 0.05,
    doseJm2: 180,
    sed: 1.8,
    riskCategory: 'Low',
    altitudeAppliedToUvi: false,
    altitudeRelativeFactor: 1.3,
  },
  prose:
    'At UV index 2 for 60 minutes, erythemal irradiance is 0.05 W/m² and the dose is 180 J/m² (1.8 SED), a Low risk band.',
} as const;
