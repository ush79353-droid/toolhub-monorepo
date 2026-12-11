/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Indirect OCF with working-capital adjustment',
  inputs: {
    netIncome: 100_000,
    depreciation: 20_000,
    amortization: 5_000,
    changeInInventories: 8_000,
    changeInAr: 4_000,
    changeInAp: 6_000,
    changeInIncomeTaxPayable: 1_000,
    netOtherCashFlows: 2_000,
  },
  outputs: {
    workingCapitalCashAdjustment: -5_000,
    operatingCashFlow: 122_000,
  },
  prose:
    'Net income 100,000 plus depreciation 20,000, amortization 5,000, WC cash adjustment −5,000 (from ΔInv 8,000, ΔAR 4,000, ΔAP 6,000, Δtax payable 1,000), and other 2,000 yields operating cash flow of 122,000.',
} as const;
