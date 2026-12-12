/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 hours Spotify listening royalties',
  inputs: {
    platform: 'spotify' as const,
    listeningValue: 10,
    timeUnit: 'hours' as const,
    currency: 'USD' as const,
    rates: { USD: 1 },
  },
  outputs: {
    listeningHours: 10,
    listeningMinutes: 600,
    estimatedStreams: 158.63922795575726,
    usdPerStream: 0.0038,
    royaltiesUsd: 0.6028290662318776,
    royaltiesDisplay: 0.6,
    royaltiesFormatted: '$0.60',
  },
  prose:
    '10 hours of Spotify listening estimates about 158.64 streams and $0.60 in illustrative royalties at $0.0038 per stream.',
} as const;
