/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 employees remote vs owned office over 12 months',
  inputs: {
    comparisonPeriodMonths: 12,
    periodValue: 12,
    periodUnit: 'months' as const,
    remote: {
      employeeCount: 10,
      oneTimeAllowancePerEmployee: 20_000,
      recurringLines: [{ amount: 5_000, frequency: 'monthly' as const }],
    },
    onLocation: {
      employeeCount: 10,
      officeSpaceType: 'own' as const,
      oneTimeOfficeCost: 150_000,
      officeLease: { amount: 0, frequency: 'monthly' as const },
      recurringLines: [{ amount: 50_000, frequency: 'monthly' as const }],
    },
  },
  outputs: {
    comparisonPeriodMonths: 12,
    periodLabel: '12 months (≈ 12 months)',
    remoteOneTimeCost: 200000,
    remoteRecurringCost: 600000,
    totalRemoteCost: 800000,
    remoteCostPerEmployee: 80000,
    onLocationOneTimeCost: 150000,
    onLocationRecurringCost: 600000,
    totalOnLocationCost: 750000,
    onLocationCostPerEmployee: 75000,
    costDifference: -50000,
    remoteSavingsPercentage: -6.666666666666667,
    onLocationSavingsPercentage: 6.25,
    cheaperOption: 'on-location',
  },
  prose:
    'For 10 employees over 12 months, remote costs total 800000 versus 750000 on-location, so on-location is cheaper by about 6.25%.',
} as const;
