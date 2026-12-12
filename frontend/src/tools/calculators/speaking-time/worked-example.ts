/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1400 words at 140 WPM',
  inputs: {
    mode: 'wordsToTime' as const,
    wordCount: 1400,
    wpm: 140,
    durationSeconds: 0,
    pauseSecondsPerMinute: 0,
    fixedPauseSeconds: 0,
    introClosingSeconds: 0,
    speechText: '',
    showPlanner: false,
    targetMinutes: 10,
  },
  outputs: {
    baseDurationSeconds: 600,
    adjustedDurationSeconds: 600,
    durationMinutes: 10,
    formattedBase: '10 min 00 sec',
    formattedAdjusted: '10 min 00 sec',
    interpretation:
      'At 140 words per minute, a 1,400-word speech takes approximately 10 min 00 sec to deliver, excluding additional pauses.',
  },
  prose:
    'At 140 words per minute, a 1,400-word speech takes approximately 10 min 00 sec to deliver, excluding additional pauses.',
} as const;
