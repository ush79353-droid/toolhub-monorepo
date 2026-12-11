/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2022 single filer AMTI $200,000',
  inputs: {
    taxYear: 2022,
    filingStatus: 'single',
    amti: 200000,
    taxCredits: 0,
  },
  outputs: {
    exemptionAllowed: 75900,
    taxableExcess: 124100,
    tentativeMinimumTax: 32266,
    tentativeAmtAfterCredits: 32266,
    mfsAddon: 0,
    formattedTentativeMinimumTax: '32,266',
  },
  prose:
    'For a 2022 single filer with AMTI of $200,000 and no credits, the allowed exemption is $75,900, taxable excess is $124,100, and the tentative minimum tax is $32,266.',
} as const;
