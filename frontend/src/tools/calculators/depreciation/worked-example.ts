/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Straight-line depreciation after 2 years',
  inputs: {
    method: 'straight-line' as const,
    originalCost: 10_000,
    salvageValue: 0,
    lifetimeYears: 5,
    endBookAfterYears: 2,
    decliningBalanceRate: null,
  },
  outputs: {
    method: 'straight-line' as const,
    lifetimeYears: 5,
    endBookAfterYears: 2,
    decliningBalanceRate: null,
    depreciationExpense: 2000,
    endBookValue: 6000,
    accumulatedDepreciation: 4000,
  },
  prose:
    'A 10,000 asset with a 5-year life and no salvage depreciates 2,000 in year 2 under straight-line, leaving a book value of 6,000 and 4,000 accumulated depreciation.',
} as const;
