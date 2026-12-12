/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Equal echo RVOT/LVOT Qp/Qs',
  inputs: {
    method: 'echo' as const,
    rvotDiameter: 26,
    rvotDiameterUnit: 'mm' as const,
    rvotVti: 18,
    lvotDiameter: 26,
    lvotDiameterUnit: 'mm' as const,
    lvotVti: 18,
  },
  outputs: {
    qpQsRatio: 1,
    formattedRatio: '1',
  },
  prose:
    'Matched echo inputs of 26 mm RVOT/LVOT diameters and 18 cm VTIs give Qp/Qs = 1.',
} as const;
