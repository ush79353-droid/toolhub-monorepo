/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NEC copper 3 AWG, 500 m, 1 A at 120 V',
  inputs: {
    mode: 'nec' as const,
    material: 'copper' as const,
    wireSize: '3',
    conduit: 'steel' as const,
    powerFactor: '0.85',
    voltage: '120',
    phase: 'single' as const,
    conductorSets: '1',
    distance: '500',
    distanceUnit: 'm' as const,
    loadCurrent: '1',
    temperatureC: '75',
    customResistance: '0.25',
    customReactance: '0.05',
    impedanceUnit: 'ohm_1000ft' as const,
    customDescription: 'Custom conductor',
  },
  outputs: {
    voltageDropV: 0.7991475674898804,
    voltageDropPercent: 0.6659563062415669,
    sourceVoltage: 120,
    receivingVoltage: 119.20085243251012,
    primaryValue: '0.799148 V',
  },
  prose:
    'NEC Table 9 on 3 AWG copper over 500 m at 1 A on 120 V single-phase yields about 0.799 V drop (0.666%) and 119.2 V at the load.',
} as const;