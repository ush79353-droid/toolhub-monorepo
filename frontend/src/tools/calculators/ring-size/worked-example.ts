/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US/CA size 7 equivalents',
  inputs: {
    system: 'us-ca',
    size: '7',
  },
  outputs: {
    insideDiameterMm: 17.35,
    insideCircumferenceMm: 54.50663253978291,
    usCanada: '7',
    ukAustralia: 'N½',
    europeanISO: '55',
    japanese: '14',
  },
  prose:
    'US/CA size 7 matches 17.35 mm inside diameter (54.50663253978291 mm circ), UK N½, EU 55, and JP 14.',
} as const;
