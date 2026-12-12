/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1% THD equals −40 dB attenuation',
  inputs: {
    thdPercent: 1,
  },
  outputs: {
    attenuationDb: -40,
    thdPercent: 1,
    formatDb: '-40',
    formatThdPercent: '1',
    statusLabel: 'Converted',
    summaryText:
      'Total Harmonic Distortion Calculator\nTHD: 1%\nAttenuation: -40 dB',
  },
  prose:
    'A total harmonic distortion of 1% corresponds to a distortion attenuation of −40 dB.',
} as const;
