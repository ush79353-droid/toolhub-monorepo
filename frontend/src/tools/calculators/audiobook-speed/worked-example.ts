/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10-hour audiobook at 1.5× speed',
  inputs: {
    audiobookLength: 10,
    playbackSpeed: 1.5,
  },
  outputs: {
    originalDurationHours: 10,
    listeningDurationHours: 6.666666666666667,
    timeSavedHours: 3.333333333333333,
    timeSavedPercentage: 33.333333333333336,
    formattedOriginalDuration: '10 hours',
    formattedListeningDuration: '6 hours 40 minutes',
    formattedTimeSaved: '3 hours 20 minutes',
    formattedPercentage: '33.33%',
    primaryLabel: '6 hours 40 minutes',
    isExtraTime: false,
  },
  prose:
    'A 10-hour audiobook at 1.5× speed takes 6 hours 40 minutes to finish, saving 3 hours 20 minutes (33.33%).',
} as const;
