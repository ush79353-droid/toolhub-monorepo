/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CCC from DIO, DSO, and DPO',
  inputs: {
    dio: 45.625,
    dso: 29.2,
    dpo: 31.9375,
  },
  outputs: {
    cashConversionCycle: 42.8875,
    display: '42.89',
  },
  prose:
    'With DIO 45.625, DSO 29.2, and DPO 31.9375 days, the cash conversion cycle is 42.8875 days (42.89).',
} as const;
