/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '70 kg adult at 15 mL/kg with 200 mL units',
  inputs: {
    weightText: '70',
    weightUnit: 'kg' as const,
    unitVolumeText: '200',
    volumeUnit: 'mL' as const,
    doseMlPerKgText: '15',
  },
  outputs: {
    totalPlasmaDoseMl: 1050,
    equivalentUnits: 5.25,
    weightKg: 70,
    doseMlPerKg: 15,
    unitVolumeMl: 200,
  },
  prose:
    'A 70 kg patient ordered 15 mL/kg with 200 mL FFP units needs 1050 mL total plasma, or 5.25 equivalent units.',
} as const;
