/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mating 2026-01-01 due date',
  inputs: {
    matingDate: '2026-01-01',
    dueDate: '',
    lastEdited: 'matingDate' as const,
    todayIso: '2026-01-01',
  },
  outputs: {
    matingDateIso: '2026-01-01',
    dueDateIso: '2026-03-05',
    matingDateLabel: '01/01/2026',
    dueDateLabel: '03/05/2026',
    daysUntilDue: 63,
    interpretation:
      'Mating 01/01/2026 → due 03/05/2026 (+63 days). 63 day(s) until due (UTC calendar).',
  },
  prose:
    'Mating on 01/01/2026 gives a due date of 03/05/2026 (+63 days), with 63 days until due on that mating day.',
} as const;
