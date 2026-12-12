/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Netflix, Prime, Spotify, and Google One stack',
  inputs: {
    currency: 'USD' as const,
    entries: [
      {
        categoryId: 'streaming-tv' as const,
        serviceKey: 'Netflix',
        amount: 20,
        billingFrequency: 'monthly' as const,
      },
      {
        categoryId: 'streaming-tv' as const,
        serviceKey: 'Amazon Prime Video',
        amount: 45,
        billingFrequency: 'monthly' as const,
      },
      {
        categoryId: 'music-audio' as const,
        serviceKey: 'Spotify Premium',
        amount: 10,
        billingFrequency: 'monthly' as const,
      },
      {
        categoryId: 'cloud-storage' as const,
        serviceKey: 'Google One',
        amount: 120,
        billingFrequency: 'yearly' as const,
      },
    ],
  },
  outputs: {
    totalMonthlySpending: 85,
    totalAnnualSpending: 1020,
    potentialMonthlySavings: 0,
    potentialAnnualSavings: 0,
  },
  prose:
    'Netflix $20/mo, Amazon Prime Video $45/mo, Spotify Premium $10/mo, and Google One $120/yr total $85.00 per month ($1,020.00 per year).',
} as const;
