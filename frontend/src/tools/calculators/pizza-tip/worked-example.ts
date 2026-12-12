/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Good service, 1000 bill split by 2',
  inputs: {
    people: 2,
    bill: 1000,
    currency: 'PKR' as const,
    service: 'good' as const,
    delivered: false,
    tipPercent: 15,
    usingCustomTip: false,
    splitEqually: true,
  },
  outputs: {
    recommendedPercent: 15,
    tipAmount: 150,
    total: 1150,
    costPerPerson: 575,
    tipPerPerson: 75,
  },
  prose:
    'A 1000 bill with good service (15% tip, no delivery) tips 150 for a total of 1150, or 575 per person when split by 2.',
} as const;
