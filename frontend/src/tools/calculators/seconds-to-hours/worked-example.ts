/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '7260 seconds to hours',
  inputs: {
    source: 'seconds' as const,
    seconds: 7260,
    hours: null,
    hmsHours: null,
    hmsMinutes: null,
    hmsSeconds: null,
  },
  outputs: {
    seconds: 7260,
    hours: 2.0166666666666666,
    combined: {
      hours: 2,
      minutes: 1,
      seconds: 0,
      label: '2 hrs 1 min 0 sec',
    },
    explanation: '7260 seconds = 2.0166666667 hours · 2 hrs 1 min 0 sec',
  },
  prose:
    '7260 seconds equals 2.0166666667 hours, or 2 hrs 1 min 0 sec.',
} as const;
