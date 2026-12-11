/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Forward premium from spot 1.25 and forward 1.28 over 90 days',
  inputs: {
    spotRate: '1.25',
    forwardRate: '1.28',
    forwardPremiumPercent: '',
    durationDays: '90',
    annualizedForwardPremiumPercent: '',
    lastEdited: 'forwardRate' as const,
  },
  outputs: {
    spotRate: 1.25,
    forwardRate: 1.28,
    forwardPremiumPercent: 2.400000000000002,
    durationDays: 90,
    annualizedForwardPremiumPercent: 9.733333333333341,
    dayCountBasis: 365,
    isDiscount: false,
    formattedPremium: '2.4%',
    formattedAnnualized: '9.7333%',
  },
  prose:
    'With spot 1.25 and forward 1.28 over 90 days, the forward premium is 2.4% (9.7333% annualized on a 365-day basis).',
} as const;
