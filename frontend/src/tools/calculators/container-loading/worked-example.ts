/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5×5×5 inch cubes in a 20ft container',
  inputs: {
    containerPreset: '20ft',
    containerLength: 5.9,
    containerWidth: 2.35,
    containerHeight: 2.39,
    containerLengthUnit: 'm',
    payloadKg: 21700,
    packages: [
      {
        id: '1',
        name: 'Cube',
        length: 5,
        width: 5,
        height: 5,
        lengthUnit: 'in',
        weight: 0.5,
        weightUnit: 'kg',
        quantity: 1000000,
        lockOrientation: false,
        stackable: true,
        maxStackLayers: null,
      },
    ],
  },
  outputs: {
    containerLabel: 'Standard 20ft',
    containerLengthM: 5.9,
    containerWidthM: 2.35,
    containerHeightM: 2.39,
    containerVolumeM3: 33.137350000000005,
    containerVolumeFt3: 1170.234470571245,
    payloadLimitKg: 21700,
    totalLoaded: 14904,
    totalRequested: 1000000,
    totalUnloaded: 985096,
    usedVolumeM3: 30.529100232,
    remainingVolumeM3: 2.608249768000004,
    utilizationPct: 92.12897299271063,
    theoreticalVolumeCap: 16177,
    totalCargoWeightKg: 7452,
    remainingPayloadKg: 14248,
    overPayload: false,
    packageLoaded: 14904,
    arrangementAlongL: 46,
    arrangementAlongW: 18,
    arrangementAlongH: 18,
    arrangementTotal: 14904,
    summaryText:
      'Standard 20ft · 33.137 m³ · loaded 14904/1000000 · util 92.1% · grid 46×18×18',
  },
  prose:
    'A Standard 20ft container (5.9×2.35×2.39 m, 33.13735 m³) can physically load 14904 of the 5×5×5 inch cubes on a 46×18×18 grid at 92.128973% volume utilization, well under the 21700 kg payload limit.',
} as const;
