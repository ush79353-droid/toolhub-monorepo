/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single 10 cm port in 50 L at 35 Hz',
  inputs: {
    portCount: '1',
    diameter: '10',
    diameterUnit: 'cm' as const,
    volume: '50',
    volumeUnit: 'L' as const,
    tuningHz: '35',
    endCorrection: '0.732',
    lengthUnit: 'cm' as const,
  },
  outputs: {
    lengthCm: 31.14938775510204,
    lengthLabel: '31.15 cm',
    portCount: 1,
    diameterCm: 10,
    volumeL: 50,
    tuningHz: 35,
    endCorrection: 0.732,
  },
  prose:
    'One 10 cm diameter port in a 50 L enclosure tuned to 35 Hz (K = 0.732) needs about 31.15 cm of port length (31.14938775510204 cm).',
} as const;
