/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male under 30 excellent PT composite',
  inputs: {
    ageBand: '<30' as const,
    sex: 'male' as const,
    acInches: 35,
    pushUps: 67,
    sitUps: 58,
    mode: 'run' as const,
    runSec: 552,
  },
  outputs: {
    composite: 100,
    bodyComposition: 20,
    pushUps: 10,
    sitUps: 10,
    aerobicPoints: 60,
    aerobicLabel: 'Run',
    category: 'Excellent',
    componentsMet: true,
    passed: true,
  },
  prose:
    'A male under 30 with 35 in abdominal circumference, 67 push-ups, 58 sit-ups, and a 9:12 1.5-mile run scores a composite of 100 (Excellent, passed).',
} as const;
