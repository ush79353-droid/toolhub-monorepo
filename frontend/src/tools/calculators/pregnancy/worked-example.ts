/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Due date March 21, 2027',
  inputs: {
    method: 'dueDate' as const,
    primaryDate: '2027-03-21',
    cycleDays: '28',
    usWeeks: '',
    usDays: '0',
    ivfEmbryoAge: 'day5' as const,
    asOfDate: '2027-03-21',
  },
  outputs: {
    dueDateIso: '2027-03-21',
    lmpEquivalentIso: '2026-06-14',
    conceptionApproxIso: '2026-06-28',
    gestationalAgeDays: 280,
    gestationalWeeks: 40,
    gestationalDaysRemainder: 0,
    formattedDueDate: 'Sunday, March 21, 2027',
    gestationalLabel: '40 weeks 0 days',
  },
  prose:
    'With an estimated due date of March 21, 2027, the LMP-equivalent is June 14, 2026 and gestational age on the due date is 40 weeks 0 days (280 days).',
} as const;
