/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1950 mi × 40 ft wall over 10 years',
  inputs: {
    lengthMi: 1950,
    heightFt: 40,
    assemblyPerElementUsd: 284.625,
    projectLifetimeYears: 10,
    guardsPerMile: 0,
  },
  outputs: {
    panelVolumeYd3: 9.598765,
    panelCount: 2059200,
    totalConcreteYd3: 19765778,
    manufacturingCostUsd: 6918022222,
    freights: 2075407,
    transportationCostUsd: 1245244000,
    totalAssemblyCostUsd: 586099800,
    constructionCostUsd: 8749366022,
    totalGuardsCostUsd: 0,
    totalMaintenanceCostUsd: 13124049033,
    totalProjectCostUsd: 21873415056,
    interpretation: '≈ $21,873,415,056 total (illustrative).',
  },
  prose:
    'A 1,950-mile wall at 40 ft over 10 years (no guards) has an illustrative total project cost of about $21,873,415,056.',
} as const;
