/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '32 Ω headphones at 100 dB SPL / 1 mW targeting 100 dB with 3 dB headroom',
  inputs: {
    impedanceOhm: 32,
    sensitivityType: 'db-spl-mw' as const,
    sensitivity: 100,
    loudnessDb: 100,
    headroomDb: 3,
    amp: {},
  },
  outputs: {
    equivalentSensitivityMw: 100,
    equivalentSensitivityV: 114.94850021680094,
    requiredPowerMw: 1,
    requiredPowerW: 0.001,
    requiredPowerWithHeadroomMw: 1.9952623149688795,
    requiredVoltageRms: 0.25268239764376965,
    requiredCurrentMa: 7.896324926367802,
    statusLabel: 'Required power calculated · amplifier data incomplete',
  },
  prose:
    'For 32 Ω headphones rated 100 dB SPL/1 mW, reaching 100 dB SPL needs 1 mW (about 1.995 mW with 3 dB headroom), or roughly 0.253 Vrms and 7.90 mA.',
} as const;
