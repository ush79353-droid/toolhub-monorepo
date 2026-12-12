/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '55 in TV at optimal 30° viewing angle',
  inputs: {
    screenSize: '55',
    screenUnit: 'in' as const,
    watchingHeight: '100',
    watchingUnit: 'cm' as const,
    viewingAngleDeg: '30',
    tiltAngleDeg: '0',
    distanceMode: 'optimal' as const,
  },
  outputs: {
    distanceM: 2.27205578474,
    tvCenterM: 2.31177201893,
    tvBottomM: 1.96932454305,
    summaryText: 'Center 231.2 cm · bottom 196.9 cm · D 227.2 cm',
  },
  prose:
    'A 55 in screen with eyes at 100 cm and a 30° viewing angle at optimal distance places the TV center near 231.2 cm and the bottom edge near 196.9 cm.',
} as const;