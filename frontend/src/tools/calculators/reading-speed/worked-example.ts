/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30 pages in 60 minutes',
  inputs: {
    dailyHours: 1,
    dailyMinutes: 0,
    sessionHours: 1,
    sessionMinutes: 0,
    method: 'page' as const,
    averageBookLength: 220,
    amountRead: 30,
    pageSpeedUnit: 'pages-per-minute' as const,
  },
  outputs: {
    readingSpeedPerMinute: 0.5,
    readingSpeedDisplay: 0.5,
    amountReadPerDay: 30,
    booksPerYear: 49.77272727272727,
    formattedReadingSpeed: '0.5 pages/min',
    formattedBooksPerYear: '49.77 /yr',
  },
  prose:
    'Reading 30 pages in a 60-minute session is 0.5 pages/min; at 1 hour/day with 220-page books that projects to about 49.77 books per year.',
} as const;
