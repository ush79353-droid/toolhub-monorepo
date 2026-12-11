/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Day-3 embryo transfer due date',
  inputs: {
    pregnancyStatus: 'pregnant' as const,
    plurality: 'one' as const,
    transferType: 'day3_transfer' as const,
    eventDate: '2026-01-01',
  },
  outputs: {
    dueDateIso: '2026-09-21',
    formattedDueDate: 'Monday, September 21, 2026',
    eventDateIso: '2026-01-01',
    daysAdded: 263,
  },
  prose:
    'A day-3 embryo transfer on 2026-01-01 yields an estimated due date of Monday, September 21, 2026 (transfer + 263 days).',
} as const;
