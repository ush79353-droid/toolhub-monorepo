/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Moving home £295,000 UK resident SDLT',
  inputs: {
    buyerScenario: 'moving_home' as const,
    residency: 'uk' as const,
    propertyPrice: 295_000,
  },
  outputs: {
    stampDuty: 4750,
    formattedStampDuty: '4,750.00',
    formattedPropertyPrice: '295,000.00',
    usedFirstTimeBuyerRelief: false,
    usedHigherRates: false,
    nonResidentSurchargeApplied: false,
    interpretation:
      'Estimated SDLT is £4,750.00 on a £295,000.00 purchase (moving home, UK resident).',
  },
  prose:
    'A UK resident moving home and buying a £295,000 property pays an estimated £4,750.00 in stamp duty land tax.',
} as const;
