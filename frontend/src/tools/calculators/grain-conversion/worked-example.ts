/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Corn ear husked tonnes to bushels',
  inputs: {
    commodityId: 'HLuioBrpXSL3iTZADp3tl',
    amount: 1,
    amountUnit: 't' as const,
  },
  outputs: {
    kgPerBu: 31.8,
    amountKg: 1000,
    bushels: 31.4465,
  },
  prose:
    'One tonne of Corn, Ear (husked) at 31.8 kg per bushel equals 31.4465 bushels.',
} as const;
