/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Midspan 10 kN on a 10 m simply-supported beam',
  inputs: {
    spanM: 10,
    loads: [{ forceKn: 10, distanceM: 5 }],
  },
  outputs: {
    raKn: 5,
    rbKn: 5,
    sumForcesKn: 10,
  },
  prose:
    'A single 10 kN load at midspan of a 10 m simply-supported beam gives equal reactions RA = RB = 5 kN.',
} as const;
