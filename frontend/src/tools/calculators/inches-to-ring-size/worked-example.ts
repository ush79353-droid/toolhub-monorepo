/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US ring size 7 from 17.35 mm diameter',
  inputs: {
    diameterMm: 17.35,
  },
  outputs: {
    diameterMm: 17.35,
    circumferenceMm: 54.50663253978291,
    diameterIn: 0.6830708661417324,
    circumferenceIn: 2.1459304149520833,
    usCanada: '7',
    ukAustralia: 'N½',
    european: '55',
    germany: '17.5',
    switzerland: '15',
    japan: '14',
    matchedApproximate: false,
    diameterDeltaMm: 0,
  },
  prose:
    'A ring diameter of 17.35 mm (about 0.6830708661417324 in) matches US/Canada size 7, with circumference 54.50663253978291 mm.',
} as const;
