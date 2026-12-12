/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 seasons of 50-minute episodes, 2 per day',
  inputs: {
    episodeMinutes: 50,
    episodesPerSeason: 10,
    seasons: 8,
    episodesPerDay: 2,
    startDate: '2026-01-01',
  },
  outputs: {
    totalEpisodes: 80,
    totalMinutesRaw: 4000,
    totalHours: 66.6667,
    formattedRuntime: '2 days 18 hours 40 minutes',
    requiredViewingDays: 40,
  },
  prose:
    'Ten 50-minute episodes per season across 8 seasons is 80 episodes and 4,000 minutes (2 days 18 hours 40 minutes); at 2 episodes per day you need 40 viewing days.',
} as const;