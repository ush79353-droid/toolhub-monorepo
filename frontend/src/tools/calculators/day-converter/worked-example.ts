/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 2 days to hours and related units',
  inputs: {
    source: 'days' as const,
    value: 2,
  },
  outputs: {
    days: 2,
    years: 0.005475814013977016,
    months: 0.06570976816772418,
    weeks: 0.2857142857142857,
    hours: 48,
    minutes: 2880,
    seconds: 172800,
    combinedLabel: '48 h 0 min 0 s',
    explanation: '2 day = 48 h · 48 h 0 min 0 s',
  },
  prose:
    '2 days equals 48 hours (2,880 minutes), or about 0.2857 weeks and 0.005476 average years.',
} as const;
