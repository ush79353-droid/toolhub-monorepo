/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Decimal 0.01 as basis points',
  inputs: {
    field: 'decimal' as const,
    raw: 0.01,
  },
  outputs: {
    decimal: 0.01,
    percent: 1,
    permille: 10,
    basisPoints: 100,
    formattedDecimal: '0.01',
    formattedPercent: '1',
    formattedPermille: '10',
    formattedBasisPoints: '100',
  },
  prose:
    'A decimal of 0.01 equals 1%, 10‰, and 100 basis points.',
} as const;
