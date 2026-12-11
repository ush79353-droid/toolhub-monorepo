/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'E-paper reader vs two books per month',
  inputs: {
    device: 'epaper' as const,
    lifetimeYears: '4',
    booksPerMonth: '2',
    magazines: false,
    magazinesPerMonth: '',
    newspapers: false,
    newspapersPerMonth: '',
  },
  outputs: {
    lifetimeBooks: 96,
    lifetimeMagazines: 0,
    lifetimeNewspapers: 0,
    deviceCarbonKg: 168,
    co2ReductionKg: 548.16,
    treesEquivalent: 6.2942,
  },
  prose:
    'Reading 2 books per month for 4 years on an e-paper device (96 books lifetime) cuts about 548.16 kg CO₂ versus paper, roughly 6.2942 planted-tree-years.',
} as const;
