/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male 17-21 minimum passing APFT',
  inputs: {
    ageBand: '17-21' as const,
    sex: 'male' as const,
    pushUps: 42,
    sitUps: 53,
    runSec: 954,
  },
  outputs: {
    total: 180,
    pushUpPoints: 60,
    sitUpPoints: 60,
    runPoints: 60,
    passed: true,
    allEventsPassed: true,
  },
  prose:
    'A male aged 17–21 with 42 push-ups, 53 sit-ups, and a 15:54 two-mile run scores 60+60+60 for a total of 180 and passes the legacy APFT.',
} as const;
