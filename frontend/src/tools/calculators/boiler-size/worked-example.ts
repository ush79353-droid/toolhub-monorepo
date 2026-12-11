/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Modern 3-bed / 2-bath combi',
  inputs: {
    boilerType: 'combi' as const,
    propertyAge: '2000s' as const,
    bedrooms: 3,
    bathrooms: 2,
  },
  outputs: {
    heatingKw: 13.6,
    dhwKw: 19,
    minimumKw: 19,
    formattedMinimum: '19.0 kW',
  },
  prose:
    'A 2000+ well-insulated 3-bed / 2-bath home needs a minimum combi output of 19.0 kW (heating 13.6 kW, DHW 19 kW).',
} as const;
