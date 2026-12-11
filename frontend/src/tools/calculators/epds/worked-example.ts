/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Minimum-distress EPDS responses (total 0)',
  inputs: {
    item1: 0,
    item2: 0,
    item3: 3,
    item4: 0,
    item5: 3,
    item6: 3,
    item7: 3,
    item8: 3,
    item9: 3,
    item10: 3,
  },
  outputs: {
    total: 0,
    formattedTotal: '0',
    riskBand: 'unlikely',
    selfHarmConcern: false,
  },
  prose:
    'Selecting the lowest-distress EPDS options on all 10 items yields a total of 0, in the unlikely risk band, with no item-10 self-harm flag.',
} as const;
