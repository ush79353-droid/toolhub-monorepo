/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NPS from 100 survey responses',
  inputs: {
    responses: {
      0: 2,
      1: 1,
      2: 2,
      3: 2,
      4: 3,
      5: 5,
      6: 10,
      7: 10,
      8: 15,
      9: 20,
      10: 30,
    },
  },
  outputs: {
    promoters: 50,
    passives: 25,
    detractors: 25,
    totalResponses: 100,
    promoterPercentage: 50,
    passivePercentage: 25,
    detractorPercentage: 25,
    netPromoterScore: 25,
    averageScore: 7.78,
    formattedNps: '+25',
  },
  prose:
    'With 50 promoters, 25 passives, and 25 detractors out of 100 responses, the Net Promoter Score is +25.',
} as const;
