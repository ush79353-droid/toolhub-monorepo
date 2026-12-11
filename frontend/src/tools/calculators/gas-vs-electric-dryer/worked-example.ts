/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default weekly loads: gas vs electric dryer cost',
  inputs: {
    cycleDuration: '60',
    cycleUnit: 'min' as const,
    loadsPerWeek: '5',
    electricPower: '3',
    electricPowerUnit: 'kW' as const,
    electricityPrice: '0.12',
    gasElectricalPower: '0.3',
    gasThermalPower: '6.448',
    gasPrice: '0.03',
    gasPriceUnit: 'per-kWh' as const,
  },
  outputs: {
    cyclesPerYear: 260.8875,
    electricTotalCostPerLoad: 0.36,
    gasTotalCostPerLoad: 0.22944,
    electricAnnualCost: 93.9195,
    gasAnnualCost: 59.858028,
    annualCostDifference: 34.061472,
    cheaperDryer: 'gas',
  },
  prose:
    'At 5 loads/week, an electric dryer costs about 0.36 per load (93.9195/year) while a gas dryer costs about 0.22944 per load (59.858028/year), so gas saves 34.061472 per year.',
} as const;
