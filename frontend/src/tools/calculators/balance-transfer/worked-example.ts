/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '0% promo transfer payoff with $500 payments',
  inputs: {
    newStartingBalance: 10300,
    promotionalApr: 0,
    promotionalMonths: 18,
    regularApr: 22,
    monthlyPayment: 500,
  },
  outputs: {
    remainingAfterPromotion: 1300,
    interest: 45.150788425925924,
    totalPaid: 10345.150788425926,
    months: 21,
    neverPaysOff: false,
    interestDuringPromo: 0,
    interestAfterPromo: 45.150788425925924,
  },
  prose:
    'Transferring $10,300 at 0% for 18 months with $500 monthly payments leaves $1,300 after the promo and pays off in 21 months with about $45.15 interest after the promo ends.',
} as const;
