/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'M3 normal-fit clearance hole',
  inputs: {
    screwSize: 'M3' as const,
    customDiameterMm: null,
    headDiameterMm: 6,
    fitClass: 'normal' as const,
  },
  outputs: {
    clearanceMm: 3.4,
    method: 'asme-chart',
    fitClass: 'normal',
    fastenerMm: 3,
    headMm: 6,
    interpretation:
      'M3 normal fit → Dh = 3.4 mm (ASME B18.2.8 recommended drill). Head diameter is recorded for takeoff; chart size does not use head.',
  },
  prose:
    'An M3 screw with a normal fit and 6 mm head diameter uses a 3.4 mm clearance hole (ASME B18.2.8 recommended drill).',
} as const;
