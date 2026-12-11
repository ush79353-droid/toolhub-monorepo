/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'General AFT pass at minimum event scores (male 22-26)',
  inputs: {
    ageBand: '22-26' as const,
    standard: 'general' as const,
    sex: 'male' as const,
    deadliftLb: 150,
    pushUps: 14,
    sdcSec: 151,
    plankSec: 85,
    runSec: 1185,
    medicalAlternate: false,
    alternateKind: 'walk' as const,
    altSec: null,
  },
  outputs: {
    total: 300,
    minRequired: 300,
    standardPassed: true,
    allEventsPassed: true,
  },
  prose:
    'A male aged 22–26 with a 150 lb deadlift, 14 hand-release push-ups, Sprint-Drag-Carry in 2:31, plank of 1:25, and two-mile run in 19:45 scores 300 points and passes the general AFT (minimum 300).',
} as const;
