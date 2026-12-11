/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US modern size from 75/90 cm',
  inputs: {
    underbustCm: 75,
    bustCm: 90,
    region: 'US' as const,
    bandMethod: 'modern' as const,
  },
  outputs: {
    measurementDifferenceCm: 15,
    fullSize: '30DD',
    band: '30',
    cup: 'DD',
    sisterSmaller: '28DDD',
    sisterLarger: '32D',
    ukFullSize: '30DD',
    euFullSize: '65E',
    outOfRange: false,
  },
  prose:
    'With a 75 cm underbust and 90 cm bust (US modern method), the estimated size is 30DD, with sister sizes 28DDD and 32D, and an EU conversion of 65E.',
} as const;
