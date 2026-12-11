/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'USD candy-store cash drawer total',
  inputs: {
    currency: 'USD' as const,
    includeCoins: true,
    counts: {
      'USD-note-10': 10,
      'USD-note-50': 20,
      'USD-note-100': 15,
      'USD-coin-1': 20,
      'USD-coin-0.5': 40,
    },
  },
  outputs: {
    total: 2640,
    totalMinor: 264000,
    pieceCount: 105,
    formattedTotal: '$2,640.00',
    explanation:
      'Total $2,640.00 from 105 piece(s): 10×$10 + 20×$50 + 15×$100 + 40×50¢ + 20×$1 coin.',
  },
  prose:
    'Counting 10×$10, 20×$50, 15×$100, 40×50¢, and 20×$1 coins gives a total of $2,640.00 from 105 pieces.',
} as const;
