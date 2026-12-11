/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Inside diameter 17.35 mm to ring sizes',
  inputs: {
    diameterMm: 17.35,
  },
  outputs: {
    diameterMm: 17.35,
    circumferenceMm: 54.50663253978291,
    diameterCm: 1.735,
    circumferenceCm: 5.450663253978291,
    usCanada: '7',
    ukAustralia: 'N½',
    franceRussia: '55',
    germany: '17.5',
    switzerland: '15',
    japan: '14',
    matchedApproximate: false,
    diameterDeltaMm: 0,
    chartSource:
      'Omega ring chart v1 (2026-11): ISO 8653–style inner circumference with commonly published US/UK/EU/FR/DE/JP/CH equivalences. Jewelers and brands may differ.',
    modelNote:
      'Measurements are entered in centimeters. Internally: mm = cm × 10; C = πD. Regional equivalents use the shared Omega ISO-style ring chart with nearest-match when between rows. Not every regional label has a peer in every system.',
    disclaimer:
      'Educational jewelry sizing helper only—not a professional jeweler fitting. Retail charts vary.',
  },
  prose:
    'An inside diameter of 1.735 cm (17.35 mm) matches US/Canada size 7, with circumference about 5.451 cm.',
} as const;
