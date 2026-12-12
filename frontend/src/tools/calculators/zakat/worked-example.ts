/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Custom Nisab with mixed assets and liabilities',
  inputs: {
    currency: 'USD' as const,
    nisabMethod: 'custom' as const,
    customNisab: 150_000,
    goldPriceMode: 'manual' as const,
    silverPriceMode: 'manual' as const,
    manualGoldPricePerGram: 100,
    manualSilverPricePerGram: 100,
    cashInBank: 200_000,
    cashInHand: 50_000,
    investments: 80_000,
    stocks: 0,
    tradeInventory: 50_000,
    goldGrams: 1000,
    goldPurityPercent: 100,
    silverGrams: 200,
    silverPurityPercent: 100,
    savings: 0,
    loansReceivable: 0,
    cashForTrade: 0,
    otherAssets: 0,
    loansTaken: 100_000,
    debtsPayable: 0,
    paymentsDue: 0,
    hawl: 'yes' as const,
    rates: { USD: 1 },
  },
  outputs: {
    totalAssets: 500_000,
    totalLiabilities: 100_000,
    netZakatableWealth: 400_000,
    nisabThreshold: 150_000,
    meetsNisab: true,
    zakatPayable: 10_000,
    zakatRate: 0.025,
  },
  prose:
    'With $500,000 in assets, $100,000 in liabilities, and a $150,000 custom Nisab, net Zakatable wealth is $400,000 and Zakat payable is $10,000 at 2.5%.',
} as const;