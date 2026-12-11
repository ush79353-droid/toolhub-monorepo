/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Quadcopter weight-estimate flight time',
  inputs: {
    capacityAh: 5,
    dischargePercent: 80,
    voltageV: 36,
    auwKg: 2.5,
    measuredFlightMin: null,
    powerWPerKg: 170,
  },
  outputs: {
    ampDrawSource: 'weight-estimate' as const,
    usableCapacityAh: 4,
    batteryEnergyWh: 180,
    usableEnergyWh: 144,
    averageAmpDrawA: 11.8055555556,
    estimatedFlightMin: 20.3294117646,
    estimatedEnergyWh: 144,
    estimatedPowerW: 425,
    displayUsableAh: '4 Ah',
    displayAmpDraw: '11.8056 A',
    displayFlightMin: '20.3294 min',
    displayEnergyWh: '180 Wh',
  },
  prose:
    'A 5 Ah, 36 V pack at 80% discharge on a 2.5 kg drone (170 W/kg) draws about 11.8056 A and estimates roughly 20.3294 min of flight.',
} as const;
