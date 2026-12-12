/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PVR from mPAP 30, LAP 10, CO 5',
  inputs: {
    mpapMmHg: 30,
    lapMmHg: 10,
    coLPerMin: 5,
    resistanceUnit: 'dyn' as const,
  },
  outputs: {
    woodUnits: 4,
    dynesSecCm5: 320,
    formattedWood: '4',
    formattedDynes: '320',
  },
  prose:
    'With mPAP 30 mmHg, LAP 10 mmHg, and cardiac output 5 L/min, PVR is 4 Wood units (320 dyn·s·cm⁻⁵).',
} as const;
