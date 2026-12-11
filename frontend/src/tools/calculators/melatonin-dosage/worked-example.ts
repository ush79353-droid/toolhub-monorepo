/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Circadin 2 mg for a 10-week course',
  inputs: {
    indication: 'poor_sleep_quality' as const,
    medicationType: 'prolonged_release_2mg' as const,
    durationText: '10',
    durationUnit: 'weeks' as const,
  },
  outputs: {
    channel: 'circadin_ema' as const,
    durationDays: 70,
    headline:
      'Circadin (melatonin 2 mg prolonged-release) SmPC summary for short-term primary insomnia in adults ≥55.',
    unitLine:
      'At one 2 mg prolonged-release tablet per day, a 10 weeks (70 days) course is 70 tablets (educational supply math only).',
  },
  prose:
    'For poor sleep quality on Circadin 2 mg prolonged-release over 10 weeks (70 days), the educational supply math is 70 tablets at one tablet per day.',
} as const;
