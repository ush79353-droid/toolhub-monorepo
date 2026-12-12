/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 visitors with 10% reserve',
  inputs: {
    visitors: 100,
    decoration: 'generally' as const,
    weather: 'pleasant' as const,
    piecesPerChild: 2,
    candyType: 'mixed' as const,
    reservePercent: 10,
    budgetPerChild: 1.5,
    packPrice: 8,
    piecesPerPack: 40,
    currency: 'USD',
  },
  outputs: {
    basePieces: 200,
    reservePieces: 20,
    finalPieces: 220,
    requiredPacks: 6,
    purchasedPieces: 240,
    remainingPieces: 20,
    totalPurchaseCost: 48,
    costPerVisitor: 0.48,
    summaryText:
      '100 visitors × 2 pieces = 200 base; +10% reserve → 220 pieces; 6 packs (40/pack) ≈ USD 48.00; 20 leftover after serving plan.',
  },
  prose:
    'For 100 visitors at 2 pieces each with a 10% reserve, you need 220 pieces (6 packs of 40) for about USD 48.00.',
} as const;
