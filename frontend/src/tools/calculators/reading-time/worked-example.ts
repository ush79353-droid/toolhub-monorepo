/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '300-page book at 0.5 pages/min',
  inputs: {
    readingSpeed: 0.5,
    readingSpeedUnit: 'pages-per-minute' as const,
    bookLength: 300,
    dailyReadingMinutes: 60,
  },
  outputs: {
    totalReadingMinutes: 600,
    totalReadingHours: 10,
    formattedReadingTime: '10 hours',
    completeDays: 10,
    estimatedReadingDays: 10,
    formattedReadingDuration: '10 days',
  },
  prose:
    'A 300-page book at 0.5 pages per minute takes 10 hours total; at 60 minutes of reading per day that is 10 days.',
} as const;
