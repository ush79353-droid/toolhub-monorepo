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
    diameterCm: 1.735,
    diameterMm: 17.35,
    circumferenceCm: 5.450663253978291,
    circumferenceMm: 54.50663253978291,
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
      'mm = cm × 10. Circumference = π × inside diameter (full Math.PI; display rounded). Regional sizes use the shared Omega ring chart (ISO 8653–style); nearest-match when the measured diameter is between chart rows. Retailers may differ.',
    disclaimer:
      'Educational jewelry sizing helper only—not a substitute for professional jeweler fitting. Charts and brands vary.',
  },
  prose:
    'An inside diameter of 17.35 mm (1.735 cm) matches US/Canada size 7, with circumference about 54.51 mm.',
} as const;
