/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Custom eDPI at 800 DPI × 0.5',
  inputs: {
    game: 'custom' as const,
    dpi: 800,
    sensitivity: 0.5,
  },
  outputs: {
    edpi: 400,
    displayEdpi: '400 eDPI',
    displayDpi: '800 DPI',
    displaySensitivity: '0.5',
  },
  prose:
    'At 800 DPI with a custom sensitivity of 0.5, eDPI is 400 (400 eDPI).',
} as const;
