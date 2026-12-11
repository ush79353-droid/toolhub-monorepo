/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'INR with ISI of 1',
  inputs: {
    patientPtText: '24',
    controlPtText: '12',
    isiText: '1',
  },
  outputs: {
    inr: 2,
    formattedInr: '2',
    statusDetail: 'INR = (24 ÷ 12)^1 = 2.',
  },
  prose:
    'With a patient PT of 24 seconds, mean normal PT of 12 seconds, and ISI of 1, the INR is 2.',
} as const;
