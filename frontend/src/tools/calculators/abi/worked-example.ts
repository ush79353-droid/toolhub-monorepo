/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ABI from arm and pedal pressures',
  inputs: {
    armMmHg: '120',
    rightFootMmHg: '108',
    leftFootMmHg: '132',
  },
  outputs: {
    rightAbi: 0.9,
    rightFormattedAbi: '0.90',
    leftAbi: 1.1,
    leftFormattedAbi: '1.10',
  },
  prose:
    'With a higher arm systolic of 120 mmHg, right foot 108 mmHg and left foot 132 mmHg, the right ABI is 0.90 and the left ABI is 1.10.',
} as const;
