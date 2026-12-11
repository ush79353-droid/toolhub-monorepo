/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Llama due date from mating date',
  inputs: {
    matingDate: '2026-01-01',
    dueDate: '',
    lastEdited: 'matingDate' as const,
    todayIso: '2026-01-01',
  },
  outputs: {
    matingDateIso: '2026-01-01',
    dueDateIso: '2026-12-09',
    earliestIso: '2026-11-29',
    latestIso: '2026-12-19',
    daysUntilDue: 342,
    pregnancyDay: 0,
    interpretation:
      'Mating 01/01/2026 → due 12/09/2026 (+342d). Window 11/29/2026–12/19/2026. Day 0; 342d until due.',
  },
  prose:
    'A mating date of 2026-01-01 gives a due date of 2026-12-09 (342 days later), with a typical window from 2026-11-29 to 2026-12-19.',
} as const;
