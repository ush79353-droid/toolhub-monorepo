/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '120 daily minutes into yearly audiobook capacity',
  inputs: {
    travelingMinutes: 45,
    householdChoresMinutes: 30,
    exerciseMinutes: 30,
    otherMinutes: 15,
    listeningDaysPerWeek: 7,
    audiobookLengthHours: 10,
    listeningEfficiency: 95,
    playbackSpeed: 1,
    fieldOfInterest: 'self-development' as const,
  },
  outputs: {
    dailyDeadMinutes: 120,
    dailyDeadHours: 2,
    weeklyDeadHours: 14,
    monthlyDeadHours: 60.666666666666664,
    yearlyDeadHours: 728,
    effectiveDailyHours: 1.9,
    monthlyEquivalents: 5.763333333333334,
    yearlyEquivalents: 69.16,
    fullAudiobooksPerYear: 69,
    explanation:
      'With about 2 hours of potentially available daily time at 95% efficiency and 1× playback on a 10-hour book, capacity is roughly 5.76 audiobook-equivalents per average month and 69.16 per 52-week year. Estimates only—not a completion guarantee.',
  },
  prose:
    'With 120 daily minutes at 95% efficiency and 1× playback on 10-hour books, capacity is about 5.76 audiobook-equivalents per month and 69.16 per year.',
} as const;
