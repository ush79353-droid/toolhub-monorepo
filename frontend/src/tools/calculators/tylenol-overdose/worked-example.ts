/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Oral level on the US treatment line at 4 hours',
  inputs: {
    weightText: '70',
    weightUnit: 'kg',
    route: 'oral',
    hoursAfterIngestionText: '4',
    serumLevelText: '150',
  },
  outputs: {
    pathway: 'nomogram_eligible',
    serumLevelUgPerMl: 150,
    treatmentLineUgPerMl: 150,
    probableLineUgPerMl: 200,
    aboveTreatmentLine: true,
    aboveProbableLine: false,
    statusHeadline: 'At/above US treatment line',
  },
  prose:
    'Four hours after oral ingestion, a serum level of 150 µg/mL sits on the US treatment line (150 µg/mL) and below the probable line (200 µg/mL) at 4 h.',
} as const;