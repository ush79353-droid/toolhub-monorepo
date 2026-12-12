/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '99.9% uptime SLA (downtime view)',
  inputs: {
    uptimePercent: 99.9,
    displayMode: 'downtime' as const,
  },
  outputs: {
    downtimePercent: 0.1,
    dailyDowntimeSeconds: 86.4,
    dailyDisplayCombined: '1 minute, 26.4 seconds',
    weeklyDowntimeSeconds: 604.8,
    monthlyDowntimeSeconds: 2592,
    yearlyDowntimeSeconds: 31536,
  },
  prose:
    'At 99.9% uptime (0.1% downtime), allowed downtime is about 1 minute 26.4 seconds per day, 604.8 seconds per week, 2,592 seconds per month, and 31,536 seconds per year.',
} as const;