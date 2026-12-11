/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3000 hp · 6000 lb · Crouch C=150',
  inputs: {
    horsepowerHp: 3000,
    displacementLb: 6000,
    crouchConstant: 150,
  },
  outputs: {
    speedMph: 106.06601717798213,
  },
  prose:
    'With 3000 hp, 6000 lb displacement, and Crouch constant 150, estimated boat speed is 106.06601717798213 mph.',
} as const;
