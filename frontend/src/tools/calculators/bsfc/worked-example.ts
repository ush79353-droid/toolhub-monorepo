/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Gasoline BSFC 250 g/kWh at 100 kW',
  inputs: {
    mode: 'efficiency',
    power: '100',
    powerUnit: 'kW',
    bsfc: '250',
    bsfcUnit: 'g/kWh',
    fuelType: 'gasoline',
    customLHV: '',
    lhvUnit: 'MJ/kg',
    efficiency: '',
    fuelMassFlow: '',
    massFlowUnit: 'kg/h',
    customDensity: '',
    densityUnit: 'kg/L',
    enableVolume: false,
  },
  outputs: {
    mode: 'efficiency',
    powerKW: 100,
    bsfcGPerKWh: 250,
    fuelType: 'gasoline',
    fuelLHV_MJPerKg: 43.4,
    brakeThermalEfficiencyPercent: 33.17972350230415,
    fuelConsumptionKgPerHour: 25,
    fuelEnergyInputMJPerHour: 1085,
    usefulEnergyOutputMJPerHour: 360,
    volumetricConsumptionLPerHour: null,
    efficiencyWarning: null,
    formattedPrimary: '33.18%',
    primaryLabel: 'Brake Thermal Efficiency',
  },
  prose:
    'At 100 kW with gasoline BSFC of 250 g/kWh (LHV 43.4 MJ/kg), brake thermal efficiency is 33.18% and fuel use is 25 kg/h.',
} as const;
