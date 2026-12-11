/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '70×14×14 in package at 40 lb (round-up)',
  inputs: {
    unitSystem: 'imperial' as const,
    length: 70,
    width: 14,
    height: 14,
    lengthUnit: 'in' as const,
    actualWeight: 40,
    weightUnit: 'lb' as const,
    upsFactor: 139,
    fedexFactor: 139,
    uspsFactor: 166,
    roundUp: true,
  },
  outputs: {
    volumeIn3: 13720,
    upsDimensionalDisplay: 99,
    upsBillableDisplay: 99,
    uspsDimensionalDisplay: 83,
    uspsEligible: true,
  },
  prose:
    'A 70×14×14 in package (13,720 in³) at 40 lb actual weight bills as 99 lb for UPS/FedEx (factor 139, rounded up) and 83 lb for USPS (factor 166).',
} as const;
