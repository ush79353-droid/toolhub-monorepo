/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simplified FFO and AFFO from net income and property adjustments',
  inputs: {
    currency: 'USD' as const,
    period: 'annual' as const,
    netIncome: 100,
    realEstateDepreciation: 40,
    propertySaleLosses: 5,
    propertySaleGains: 15,
    interestIncome: 10,
    straightLineRentAdjustment: 0,
    recurringMaintenanceCapex: 0,
    maintenanceAdjustment: 0,
    noncashCompensation: 0,
    debtIssuanceAmortization: 0,
    leaseAmortizationAdjustment: 0,
    dilutedShares: null,
    dividends: null,
  },
  outputs: {
    ffo: 130,
    affo: 130,
    affoAdjustment: 0,
    ffoAdditions: 45,
    ffoDeductions: 15,
    affoAdditions: 0,
    affoDeductions: 0,
  },
  prose:
    'With net income of 100, eligible real-estate D&A of 40, property sale losses of 5, and gains of 15, simplified FFO and AFFO are both 130.',
} as const;
