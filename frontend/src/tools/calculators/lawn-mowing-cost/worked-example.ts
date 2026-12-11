/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Per-area cost for one hectare',
  inputs: {
    mode: 'cost' as const,
    chargeType: 'perArea' as const,
    pricePerArea: 1,
    areaValue: 1,
    areaUnit: 'ha' as const,
    priceUnit: 'm2' as const,
    pricePerHour: 0,
    hours: 0,
    mowAreaValue: 0,
    mowAreaUnit: 'm2' as const,
    mowSpeedMps: 0,
    mowWidthM: 0,
    errorMarginPercent: 80,
  },
  outputs: {
    mode: 'cost',
    totalCost: 10000,
    mowingEfficiencyM2s: null,
    mowingTimeHours: null,
    interpretation: 'Total mowing cost ≈ 10000 PKR.',
  },
  prose:
    'At 1 PKR per m², mowing 1 ha costs 10000 PKR.',
} as const;
