/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weekly podcast listening from daily dead time',
  inputs: {
    travelingMinutes: 45,
    householdChoresMinutes: 30,
    exerciseMinutes: 30,
    otherMinutes: 15,
    listeningDaysPerWeek: 7,
    episodeLengthMinutes: 45,
    listeningEfficiency: 75,
    playbackSpeed: 1.5,
  },
  outputs: {
    availableMinutesPerDay: 120,
    effectiveListeningMinutesPerDay: 90,
    weeklyListeningMinutes: 630,
    weeklyContentMinutes: 945,
    weeklyEpisodeEquivalents: 21,
    weeklyCompleteEpisodes: 21,
  },
  prose:
    'With 120 minutes of daily dead time at 75% efficiency and 1.5× speed, seven listening days yield 630 minutes of listening (945 content minutes), or 21 forty-five-minute episode equivalents per week.',
} as const;
