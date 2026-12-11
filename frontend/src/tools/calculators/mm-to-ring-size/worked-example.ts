/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '17.35 mm inside diameter to ring sizes',
  inputs: {
    diameterMm: 17.35,
  },
  outputs: {
    diameterMm: 17.35,
    circumferenceMm: 54.50663253978291,
    usCanada: '7',
    ukAustralia: 'N½',
    european: '55',
    germany: '17.5',
    france: '55',
    switzerland: '15',
    japan: '14',
    matchedApproximate: false,
    diameterDeltaMm: 0,
  },
  prose:
    'An inside diameter of 17.35 mm (circumference ≈ 54.506633 mm) matches US/Canada size 7, UK/Australia N½, and European 55.',
} as const;
