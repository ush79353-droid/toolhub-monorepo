/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Print job with material, labor, and markup',
  inputs: {
    weightKg: 1,
    pricePerKg: 20,
    printHours: 2,
    printMinutes: 0,
    costPerHour: 5,
    markupPercent: 10,
  },
  outputs: {
    materialCost: 20,
    printingTimeHours: 2,
    laborCost: 10,
    baseCost: 30,
    finalPrice: 33,
  },
  prose:
    '1 kg of filament at 20 per kg plus 2 hours of labor at 5 per hour is a base cost of 30; with a 10% markup the final price is 33.',
} as const;
