/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EUI from 200000 kBtu and 10000 ft²',
  inputs: {
    mode: 'eui' as const,
    annualEnergy: '200000',
    energyUnit: 'kBtu' as const,
    floorArea: '10000',
    areaUnit: 'ft2' as const,
    euiUnit: 'kBtu/ft2/year' as const,
  },
  outputs: {
    annualEnergyKWh: 58614.214036642246,
    floorAreaM2: 929.0304000000001,
    euiKWhPerM2: 63.09181490362666,
    euiKBtuPerFt2: 20,
    euiMJPerM2: 227.13053365305598,
    displayEui: 20,
    displayEuiUnit: 'kBtu/ft2/year',
    displayEnergy: 200000,
    displayEnergyUnit: 'kBtu',
    displayArea: 10000,
    displayAreaUnit: 'ft2',
  },
  prose:
    'With 200000 kBtu annual energy and 10000 ft² floor area, EUI is 20 kBtu/ft²/year (about 63.0918 kWh/m²/year).',
} as const;
