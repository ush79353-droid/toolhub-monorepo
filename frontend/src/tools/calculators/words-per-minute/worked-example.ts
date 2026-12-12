/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 words at speaking and reading speeds',
  inputs: {
    mode: 'duration' as const,
    wordCount: 1000,
    speakingWpm: 130,
    readingWpm: 200,
    focus: 'speaking' as const,
    durationSeconds: null,
    pauseSecondsPerMinute: 0,
    fixedExtraSeconds: 0,
    showSpeechAdvanced: false,
    pasteWordCount: null,
  },
  outputs: {
    speakingFormatted: '7 min 42 sec',
    readingFormatted: '5 min 00 sec',
    speakingSeconds: 461.53846153846155,
    readingSeconds: 300,
    timeDifferenceSeconds: 161.53846153846155,
  },
  prose:
    'For 1000 words, speaking at 130 WPM takes about 7 min 42 sec and reading at 200 WPM takes about 5 min 00 sec.',
} as const;