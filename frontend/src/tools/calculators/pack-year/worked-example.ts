/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 cigarettes/day for 20 years',
  inputs: {
    cigarettesPerDay: 10,
    years: 20,
    cigarettesPerPack: 20,
  },
  outputs: {
    packYears: 10,
  },
  prose:
    'Smoking 10 cigarettes per day for 20 years equals 10 pack-years (20 cigarettes per pack).',
} as const;
