/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lease mileage projection within allowance',
  inputs: {
    totalMonths: 36,
    remainingMonths: 24,
    currentDistanceKm: 12000,
    annualAllowanceKm: 15000,
    feePerKm: 10,
  },
  outputs: {
    availability: 'ok',
    totalMonths: 36,
    remainingMonths: 24,
    elapsedMonths: 12,
    predictedExcessKm: 0,
    predictedCharge: 0,
    monthlySavings: 0,
  },
  prose:
    'After 12 of 36 months with 12000 km driven against a 15000 km/year allowance at 10 per km, predicted excess is 0 km and the predicted charge is 0.',
} as const;
