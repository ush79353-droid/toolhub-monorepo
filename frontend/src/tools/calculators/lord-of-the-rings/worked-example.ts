/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fellowship reading plan at half a page per minute',
  inputs: {
    selectedBooks: ['a'],
    bookPages: { fellowship: 1200 },
    order: ['fellowship'],
    pagesPerMinute: 0.5,
    dailyReadingMinutes: 60,
    startDate: '2026-01-01',
    weekdays: [true, true, true, true, true, true, true],
  },
  outputs: {
    totalPages: 1200,
    totalReadingMinutes: 2400,
    requiredReadingDays: 40,
    readingCompletionDate: '2026-02-09',
    avgDaysPerBook: 40,
  },
  prose:
    'Reading The Fellowship of the Ring at 1,200 pages and 0.5 pages per minute for 60 minutes a day from 2026-01-01 takes 2,400 minutes over 40 days and finishes on 2026-02-09.',
} as const;
