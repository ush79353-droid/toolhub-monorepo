/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pill at 20 PKR per cycle for one year',
  inputs: {
    sex: 'female' as const,
    femaleMethod: 'pill' as const,
    maleMethod: 'condoms' as const,
    costPerCycle: 20,
    longActingPrice: 0,
    longevityDays: 1,
    procedureCost: 0,
    buyCondoms: false,
    amountInPackage: 1,
    usagePerDay: 0,
    pricePerPackage: 0,
    horizonDays: 365.25,
    currency: 'PKR' as const,
  },
  outputs: {
    total: 260.89,
    currency: 'PKR' as const,
    formattedTotal: '260.89',
    methodCost: 260.89285714285717,
    condomCost: 0,
    horizonDays: 365.25,
  },
  prose:
    'A female pill method costing 20 PKR per 28-day cycle over a 365.25-day horizon (no condoms) costs 260.89 PKR.',
} as const;
