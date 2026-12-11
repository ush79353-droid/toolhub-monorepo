/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male donor after 12 weeks',
  inputs: {
    sexMode: 'male' as const,
    periodValue: '12',
    periodUnit: 'weeks' as const,
    lastDonationDate: '2026-11-21',
  },
  outputs: {
    periodValue: 12,
    periodDaysEquivalent: 84,
    nextDonationIso: '2027-02-13',
    formattedNextDonation: '02/13/2027',
  },
  prose:
    'After a whole-blood donation on 11/21/2026, a male donor waiting the recommended 12 weeks (84 days) can donate again on 02/13/2027.',
} as const;
