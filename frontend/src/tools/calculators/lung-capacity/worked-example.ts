/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard volumes to TLC, VC, FRC, IC',
  inputs: {
    irvText: '3',
    tvText: '0.5',
    ervText: '1',
    rvText: '1.5',
    unit: 'L' as const,
  },
  outputs: {
    tlc: 6,
    vc: 4.5,
    frc: 2.5,
    ic: 3.5,
    formattedTlc: '6',
    formattedVc: '4.5',
    formattedFrc: '2.5',
    formattedIc: '3.5',
  },
  prose:
    'With IRV 3 L, TV 0.5 L, ERV 1 L, and RV 1.5 L, TLC is 6 L, VC is 4.5 L, FRC is 2.5 L, and IC is 3.5 L.',
} as const;
