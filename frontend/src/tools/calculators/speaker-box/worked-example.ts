/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '300×400×350 mm external box with displacements',
  inputs: {
    assembly: 'sides-outer' as const,
    dimensionMode: 'external' as const,
    height: '300',
    width: '400',
    depth: '350',
    thickness: '18',
    lengthUnit: 'mm' as const,
    volumeUnit: 'L' as const,
    ported: 'yes' as const,
    hasDriver: 'yes' as const,
    driverDisplacement: '1',
    portDisplacement: '0.5',
    bracingDisplacement: '0.25',
    displacementUnit: 'L' as const,
  },
  outputs: {
    internalMm: { h: 264, w: 364, d: 314 },
    grossVolumeMm3: 30174144,
    grossVolumeLabel: '30.174 L',
    driverMm3: 1000000,
    portMm3: 500000,
    bracingMm3: 250000,
    netVolumeMm3: 28424144,
    netVolumeLabel: '28.424 L',
    interpretation:
      'Internal cavity 264 mm × 364 mm × 314 mm → gross 30.174 L; net 28.424 L after displacements.',
  },
  prose:
    'A 300×400×350 mm external speaker box with 18 mm walls has an internal cavity of 264×364×314 mm (gross 30.174 L); after 1 L driver, 0.5 L port, and 0.25 L bracing displacements the net volume is 28.424 L.',
} as const;
