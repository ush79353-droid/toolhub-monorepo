/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Days from January 1 to January 2, 2024',
  inputs: {
    fromIso: '2024-01-01',
    toIso: '2024-01-02',
  },
  outputs: {
    signedDays: 1,
    totalDays: 1,
    isPastDate: false,
    direction: 'future' as const,
    fromLabel: 'January 1, 2024',
    toLabel: 'January 2, 2024',
    primaryLabel: '1 day',
    directionLabel: 'Days until To (future)',
  },
  prose:
    'From January 1, 2024 to January 2, 2024 there is 1 day until the To date.',
} as const;
