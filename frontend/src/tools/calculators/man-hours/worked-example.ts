/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Five people for an eight-hour day',
  inputs: {
    people: 5,
    hoursPerPerson: 8,
    hourlyPay: 500,
    currency: 'PKR' as const,
  },
  outputs: {
    manHours: 40,
    costPerPerson: 4000,
    totalCost: 20000,
    manHoursDisplay: '40',
    costPerPersonDisplay: '4,000.00',
    totalCostDisplay: '20,000.00',
  },
  prose:
    'Five people working 8 hours each at PKR 500/hour yields 40 man-hours, PKR 4,000.00 cost per person, and PKR 20,000.00 total cost.',
} as const;
