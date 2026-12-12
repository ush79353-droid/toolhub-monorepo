/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Tampons at $8 per 20-pack, 15 per period',
  inputs: {
    label: 'Tampons',
    category: 'disposable' as const,
    cycleLengthDays: 28,
    unitsPerPeriod: 15,
    extraUnitsPerPeriod: 0,
    wastePercent: 0,
    unitsPerPackage: 20,
    packagePrice: 8,
    quantity: 1,
    unitPrice: 0,
    lifespanYears: 1,
    maintenanceAnnual: 0,
    emergencyAnnual: 0,
    backupUnitsPerPeriod: 0,
    backupUnitCost: 0,
    taxPercent: 0,
    discountPercent: 0,
    inflationRate: 0,
    horizonYears: 10,
  },
  outputs: {
    unitCost: 0.4,
    costPerPeriod: 6,
    periodsPerYear: 13.044375,
    monthlyCost: 6.52,
    annualCost: 78.27,
    horizonCost: 782.66,
  },
  prose:
    'Tampons at $8 per 20-pack with 15 used per 28-day cycle cost $0.40 each, $6 per period, about $78.27 per year, and $782.66 over 10 years.',
} as const;
