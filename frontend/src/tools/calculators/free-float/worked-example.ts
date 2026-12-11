/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10k outstanding less restricted and closely held',
  inputs: {
    outstandingShares: 10000,
    restrictedShares: 2000,
    closelyHeldShares: 1000,
  },
  outputs: {
    freeFloat: 7000,
    freeFloatPercentage: 70,
    totalExcluded: 3000,
  },
  prose:
    'With 10000 outstanding shares, 2000 restricted and 1000 closely held, free float is 7000 shares (70%).',
} as const;
