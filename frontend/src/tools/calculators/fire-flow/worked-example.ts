/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NFA required fire flow for a 20×20 ft building',
  inputs: {
    method: 'nfa' as const,
    lengthM: 6.096,
    widthM: 6.096,
    involvementPct: 100,
    burningFloors: 1,
    interiorExposures: 0,
    exteriorExposures: 0,
  },
  outputs: {
    rffM3PerMin: 0.504722,
    rffGpm: 133.3333,
    interpretation: '0.5047 m³/min (133.3 GPM) via NFA.',
  },
  prose:
    'An NFA building 6.096 m by 6.096 m (20×20 ft) with 100% involvement, 1 floor, and no exposures needs about 0.504722 m³/min (133.3333 GPM) of required fire flow.',
} as const;
