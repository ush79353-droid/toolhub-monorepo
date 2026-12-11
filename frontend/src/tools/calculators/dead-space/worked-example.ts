/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bohr dead space from PACO₂, PECO₂, and tidal volume',
  inputs: {
    alveolarCo2: 40,
    exhaledCo2: 28,
    pressureUnit: 'mmHg' as const,
    tidalVolume: 500,
    tidalUnit: 'mL' as const,
    resultUnit: 'mL' as const,
  },
  outputs: {
    deadSpaceMl: 150,
    vdVtRatio: 0.3,
    formattedDeadSpace: '150 mL',
  },
  prose:
    'With PACO₂ 40 mmHg, PECO₂ 28 mmHg, and tidal volume 500 mL, Bohr dead space is 150 mL (VD/VT = 0.3).',
} as const;
