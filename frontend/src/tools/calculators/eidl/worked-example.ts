/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Historical EIDL Emergency Advance status',
  inputs: {},
  outputs: {
    isExpired: true,
    programName: 'Economic Injury Disaster Loan Emergency Advance (EIDL)',
    maxAdvanceHistoricalAmount: 10000,
    currency: 'USD',
  },
  prose:
    'The Economic Injury Disaster Loan Emergency Advance (EIDL) program is closed; its historical maximum emergency advance was USD 10,000.',
} as const;
