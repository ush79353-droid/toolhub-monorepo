/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Basic LGD from 80% recovery on 100000 EAD',
  inputs: {
    exposureAtDefault: 100000,
    recoveryRate: 0.8,
  },
  outputs: {
    lossSeverity: 0.2,
    recoveryAmount: 80000,
    lossGivenDefault: 20000,
  },
  prose:
    'With exposure at default of 100000 and a recovery rate of 0.8, loss severity is 0.2, recovery amount is 80000, and loss given default is 20000.',
} as const;
