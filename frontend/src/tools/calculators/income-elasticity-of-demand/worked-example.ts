/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard YED from income and quantity changes',
  method: 'standard' as const,
  inputs: {
    incomePeriod1: 1000,
    incomePeriod2: 1200,
    quantityPeriod1: 100,
    quantityPeriod2: 130,
  },
  outputs: {
    incomeChangePercent: 20,
    quantityChangePercent: 30,
    yed: 1.5,
    classification: 'incomeElasticNormal',
    display: '+1.50',
  },
  prose:
    'When income rises from 1000 to 1200 (+20%) and quantity demanded rises from 100 to 130 (+30%), the income elasticity of demand is +1.50 (income-elastic / luxury-type normal good).',
} as const;
