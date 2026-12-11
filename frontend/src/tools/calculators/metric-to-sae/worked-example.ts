/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 25.4 mm to inches',
  inputs: {
    value: 25.4,
    unit: 'mm' as const,
  },
  outputs: {
    meters: 0.0254,
    in: 1,
    cm: 2.54,
    mm: 25.4,
    displayIn: '1',
    displayMm: '25.4',
  },
  prose:
    '25.4 mm equals 1 in (2.54 cm), so a metric length of 25.4 millimeters is exactly one SAE inch.',
} as const;
