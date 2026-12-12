/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Calendar slack from earliest to latest start',
  inputs: {
    earliestStart: '2027-03-01',
    latestStart: '2027-03-14',
    calendarMode: 'calendar' as const,
  },
  outputs: {
    slackDays: 13,
    status: 'positive' as const,
    formatted: '13 days',
  },
  prose:
    'With an earliest start of 2027-03-01 and a latest start of 2027-03-14, calendar slack is 13 days (positive).',
} as const;
