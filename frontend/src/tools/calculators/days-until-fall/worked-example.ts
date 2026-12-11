/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fixed countdown span of 2 days 2 hours 30 minutes until fall',
  inputs: {
    fromMs: 1798797600000,
    equinoxMs: 1798979400000,
    hemisphere: 'northern' as const,
    fromDateIso: '2027-01-01',
  },
  outputs: {
    days: 2,
    hours: 2,
    minutes: 30,
    seconds: 0,
    totalSeconds: 181800,
    totalMilliseconds: 181800000,
    isZero: false,
    isPast: false,
    equinoxKind: 'september' as const,
    primaryLabel: '2 days until fall',
    statusLabel:
      'Countdown to the Northern Hemisphere autumnal equinox (September).',
  },
  prose:
    'From a fixed start to a fall target 2 days, 2 hours, and 30 minutes later, the countdown shows 2 days until fall.',
} as const;
