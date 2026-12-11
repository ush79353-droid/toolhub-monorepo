/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Breeding 2026-01-01 with today 2026-01-10',
  inputs: {
    breedingDate: '2026-01-01',
    dueDate: '',
    lastEdited: 'breedingDate' as const,
    todayIso: '2026-01-10',
  },
  outputs: {
    breedingDateIso: '2026-01-01',
    dueDateIso: '2026-03-07',
    earliestIso: '2026-03-01',
    latestIso: '2026-03-14',
    breedingDateLabel: '01/01/2026',
    dueDateLabel: '03/07/2026',
    earliestLabel: '03/01/2026',
    latestLabel: '03/14/2026',
    daysUntilDue: 56,
    pregnancyDay: 9,
    interpretation:
      'Breeding 01/01/2026 → due 03/07/2026 (+65d). Window 03/01/2026–03/14/2026. Day 9; 56d until due.',
  },
  prose:
    'Breeding on 01/01/2026 gives a due date of 03/07/2026 (+65 days), a window of 03/01/2026–03/14/2026, and on 01/10/2026 is pregnancy day 9 with 56 days until due.',
} as const;
