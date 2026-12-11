/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Moon phase on 2024-10-17',
  inputs: {
    dateIso: '2024-10-17',
  },
  outputs: {
    phaseName: 'Full Moon',
    illumination: 0.994093294579571,
    ageInDays: 14.042152801062912,
    phaseAngle: 171.18436186784996,
    isWaxing: true,
    previousNewMoonIso: '2024-10-02',
    nextNewMoonIso: '2024-11-01',
    previousFullMoonIso: '2024-09-18',
    nextFullMoonIso: '2024-10-17',
    selectedDateLabel: 'October 17, 2024',
    primaryLabel: 'Full Moon',
  },
  prose:
    'On October 17, 2024 the mean lunar model shows a Full Moon at about 99.4% illumination (moon age 14.04 days, phase angle 171.2°).',
} as const;
