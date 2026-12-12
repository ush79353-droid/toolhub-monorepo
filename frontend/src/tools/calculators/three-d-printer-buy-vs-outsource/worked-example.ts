/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default buy vs outsource comparison',
  inputs: {
    partsPerMonth: 10,
    months: 12,
    materialGramsPerPart: 40,
    printHoursPerPart: 3,
    failureRatePercent: 10,
    currency: 'PKR' as const,
    printerPrice: 50000,
    setupCosts: 0,
    materialPricePerKg: 2500,
    printerPowerWatts: 200,
    electricityPricePerKWh: 30,
    maintenancePerMonth: 500,
    laborHourlyRate: 0,
    laborHoursPerPrint: 0,
    resaleValue: 20000,
    pricePerPart: 800,
    finishingCostPerPart: 0,
    shippingPerOrder: 0,
    ordersPerMonth: 1,
    oneTimeServiceFee: 0,
  },
  outputs: {
    totalParts: 120,
    totalInHouseCost: 51733.33,
    totalOutsourcingCost: 96000,
    netSavings: 44266.67,
    inHouseCostPerPart: 431.11,
    outsourceCostPerPart: 800,
    breakEvenMonths: 4.85,
    breakEvenParts: 48.47,
    recommendation: 'buy' as const,
  },
  prose:
    'Printing 10 parts/month for 12 months in PKR costs 51,733.33 in-house vs 96,000 outsourced, so buying saves 44,266.67 and breaks even at 48.47 parts (4.85 months).',
} as const;
