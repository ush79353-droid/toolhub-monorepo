/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Expenditure GDP with trade surplus',
  inputs: {
    currency: 'PKR',
    consumption: '500',
    consumptionMag: 'millions' as const,
    investment: '200',
    investmentMag: 'millions' as const,
    government: '150',
    governmentMag: 'millions' as const,
    exports: '100',
    exportsMag: 'millions' as const,
    imports: '80',
    importsMag: 'millions' as const,
  },
  outputs: {
    nxDisplay: 20,
    gdpDisplay: 870,
    gdpBase: 870000000,
    displayMagnitude: 'millions',
    formattedGdp: '870 million PKR',
  },
  prose:
    'With C 500, I 200, G 150, exports 100 and imports 80 (all millions PKR), net exports are 20 and GDP is 870 million PKR.',
} as const;
