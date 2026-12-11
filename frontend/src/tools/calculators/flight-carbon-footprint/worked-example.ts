/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two-hour one-way flight at 80% seat occupancy',
  inputs: {
    durationHours: '2',
    trip: 'one_way' as const,
    seatOccupancyPercent: '80',
  },
  outputs: {
    co2Kg: 450,
    yearlyAllowanceFraction: 0.18,
    yearlyAllowancePercent: 18,
  },
  prose:
    'A 2-hour one-way flight at 80% seat occupancy emits about 450 kg CO₂, or 18% of a 2,500 kg yearly allowance.',
} as const;
