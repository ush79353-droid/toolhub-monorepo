/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard revenue CLTV (APV × APF × L)',
  inputs: {
    currency: 'USD' as const,
    averagePurchaseValue: '50',
    averagePurchaseFrequency: '5',
    averageCustomerLifespan: '3',
    useBusinessData: false,
    reportingPeriod: 'annual' as const,
    useGrossMargin: false,
    useCac: false,
    useDiscounted: false,
    useChurnLifespan: false,
  },
  outputs: {
    averagePurchaseValue: 50,
    annualPurchaseFrequency: 5,
    averageCustomerValue: 250,
    averageCustomerLifespan: 3,
    revenueCLTV: 750,
    formattedApv: '$50.00',
    formattedApf: '5',
    formattedAcv: '$250.00',
    formattedLifespan: '3 years',
    formattedRevenueCltv: '$750.00',
  },
  prose:
    'With an average purchase value of $50.00, annual purchase frequency of 5, and a 3-year lifespan, revenue CLTV is $750.00.',
} as const;
