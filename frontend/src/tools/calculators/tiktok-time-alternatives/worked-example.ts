/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3×25 min daily TikTok, Spanish + walking',
  inputs: {
    sessions: 3,
    frequency: 'daily' as const,
    sessionDuration: 25,
    durationUnit: 'minutes' as const,
    language: 'Spanish',
    difficulty: 'medium' as const,
    activity: 'walking' as const,
    weight: 70,
    weightUnit: 'kg' as const,
    averageVideoMinutes: 20,
    averagePodcastMinutes: 45,
    readingPagesPerHour: 40,
  },
  outputs: {
    dailyMinutes: 75,
    weeklyMinutes: 525,
    monthlyMinutes: 2282.81,
    yearlyMinutes: 27393.75,
    yearlyHours: 456.56,
    dailyLabel: '1 h 15 min',
    weeklyLabel: '8 h 45 min',
    monthlyLabel: '38 h 3 min',
    yearlyLabel: '456 h 34 min',
    languageBenchmarkHours: 900,
    languageStudyHoursYear: 456.56,
    languageProgressPercent: 50.7,
    caloriesDaily: 322,
    caloriesYearly: 117451,
    illustrativeKgYear: 15.25,
    videosDaily: 3.75,
    podcastsDaily: 1.67,
    readingPagesDaily: 50,
    booksPerYear: 73.05,
  },
  prose:
    'Three 25-minute TikTok sessions daily is 75 minutes per day (about 456.56 hours/year); that time could cover ~50.7% of a 900-hour Spanish benchmark, about 322 kcal/day walking at 70 kg, ~3.75 alt videos/day, or ~50 reading pages/day (~73.05 books/year).',
} as const;
