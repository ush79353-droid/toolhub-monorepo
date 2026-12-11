/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '500 sheets of A4 at 80 GSM',
  inputs: {
    method: 'gsm' as const,
    gsmCategory: 'standard' as const,
    paperSize: 'A4' as const,
    quantity: '500',
    outputUnit: 'g' as const,
  },
  outputs: {
    gsm: 80,
    areaM2: 0.06237,
    sheetWeightG: 4.9896,
    totalWeightG: 2494.8,
    sheetWeightFormatted: '4.9896 g',
    totalWeightFormatted: '2494.8 g',
    totalKgFormatted: '2.4948 kg',
  },
  prose:
    '500 sheets of A4 paper at 80 GSM weigh 2494.8 g (2.4948 kg), or about 4.9896 g per sheet.',
} as const;
