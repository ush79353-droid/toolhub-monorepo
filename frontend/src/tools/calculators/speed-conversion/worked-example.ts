/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '60 mph to km/h',
  inputs: {
    value: 60,
    from: 'mph' as const,
    to: 'kmh' as const,
  },
  outputs: {
    kmh: 96.56064,
    mps: 26.8224,
    display: '96.56064',
  },
  prose:
    '60 mph converts to 96.56064 km/h (26.8224 m/s).',
} as const;
