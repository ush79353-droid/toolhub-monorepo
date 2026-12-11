/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '16 US fl oz of water to pounds',
  inputs: {
    source: 'volume' as const,
    substanceId: 'water',
    densityValue: 1000,
    densityUnit: 'kgPerM3' as const,
    volume: 16,
    mass: null,
    volumeUnit: 'usFlOz' as const,
    massUnit: 'lb' as const,
  },
  outputs: {
    mass: 1.0431755565024166,
    massKg: 0.47317647300000004,
    volumeM3: 0.000473176473,
    formattedMass: '1.043175556502',
  },
  prose:
    '16 US fl oz of water (density 1000 kg/m³) has volume 0.000473176473 m³ and mass 1.0431755565024166 lb (0.47317647300000004 kg).',
} as const;
