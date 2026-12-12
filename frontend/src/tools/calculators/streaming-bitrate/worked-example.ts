/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Twitch 1080p60 with 15 Mbps upload',
  inputs: {
    platform: 'twitch' as const,
    resolution: '1080p' as const,
    frameRate: 60,
    videoBitrateKbps: 6000,
    audioBitrateKbps: 160,
    uploadSpeedKbps: 15000,
    overheadPercent: 10,
    safetyFactor: 1.5,
  },
  outputs: {
    totalBitrateKbps: 6160,
    overheadKbps: 616,
    requiredUploadKbps: 6776,
    recommendedUploadKbps: 10164,
    uploadHeadroomKbps: 8224,
    bandwidthUsagePercent: 45.17333333333333,
    suitability: 'good' as const,
    suitabilityLabel: 'Good for streaming',
    displayRequiredUpload: '6.776 Mbps',
    displayRecommendedUpload: '10.16 Mbps',
  },
  prose:
    'Streaming Twitch at 1080p60 with 6000 Kbps video and 160 Kbps audio needs 6.776 Mbps upload (10.16 Mbps recommended); 15 Mbps available is good for streaming.',
} as const;
