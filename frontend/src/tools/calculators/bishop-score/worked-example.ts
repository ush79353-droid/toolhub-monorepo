/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Minimum Bishop score (all zero bands)',
  inputs: {
    dilationValue: '0',
    dilationUnit: 'cm' as const,
    effacement: '0-30' as const,
    consistency: 'firm' as const,
    station: 'minus3' as const,
    position: 'posterior' as const,
    dilationCm: 0,
    dilationPoints: 0,
  },
  outputs: {
    totalScore: 0,
    dilationCm: 0,
    formattedScore: '0',
    breakdown: {
      dilationPoints: 0,
      effacementPoints: 0,
      consistencyPoints: 0,
      stationPoints: 0,
      positionPoints: 0,
    },
  },
  prose:
    'Closed cervix (0 cm), 0–30% effacement, firm consistency, −3 station, and posterior position score a classic Bishop total of 0.',
} as const;
