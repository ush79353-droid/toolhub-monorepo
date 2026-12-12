/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ten single tickets at $2.50',
  inputs: {
    trips: 10,
    frequencyUnit: 'day' as const,
    travelDuration: 1,
    travelDurationUnit: 'days' as const,
    singleTicketPrice: 2.5,
    currency: 'USD' as const,
    compareShortTerm: false,
    compareLongTerm: false,
    shortTermTicketPrice: 0,
    shortTermValidity: 1,
    shortTermValidityUnit: 'days' as const,
    longTermTicketPrice: 0,
    longTermValidity: 1,
    longTermValidityUnit: 'days' as const,
  },
  outputs: {
    totalTrips: 10,
    minimumCost: 25,
    individualTicketCost: 25,
    singleTicketQuantity: 10,
  },
  prose:
    'Ten trips in one day at $2.50 per single ticket cost $25.00 with ten singles and no pass options compared.',
} as const;
