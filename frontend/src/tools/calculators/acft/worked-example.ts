/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Significant MOS ACFT score (leg tuck)',
  inputs: {
    demand: 'significant' as const,
    coreEvent: 'legTuck' as const,
    deadliftLb: 210,
    powerThrowM: 9,
    pushUps: 28,
    sdcSec: 120,
    legTucks: 12,
    plankSec: 0,
    runSec: 990,
  },
  outputs: {
    total: 461,
    minRequired: 65,
    allEventsPassed: true,
    categoryPassed: true,
  },
  prose:
    'With deadlift 210 lb, power throw 9 m, 28 push-ups, SDC 2:00, 12 leg tucks, and a 16:30 two-mile run on the Significant scale, the ACFT total is 461 and every event meets the 65-point floor.',
} as const;
