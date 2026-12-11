/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male 17–19 Satisfactory Medium PRT',
  inputs: {
    sex: 'male' as const,
    ageBand: '17-19' as const,
    elevation: 'below5000' as const,
    pushUps: 45,
    plankSec: 135,
    cardio: 'run15Mi' as const,
    cardioSec: 750,
  },
  outputs: {
    total: 150,
    average: 50,
    performanceLabel: 'Satisfactory Medium',
    passed: true,
  },
  prose:
    'A male in the 17–19 age band below 5,000 ft with 45 push-ups, a 2:15 plank, and a 12:30 1.5-mile run scores 150 points (Satisfactory Medium).',
} as const;
