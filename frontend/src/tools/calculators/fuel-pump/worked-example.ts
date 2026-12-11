/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '300 hp naturally aspirated gasoline pump flow',
  inputs: {
    power: '300',
    powerUnit: 'hp' as const,
    inductionType: 'naturallyAspirated' as const,
    fuelType: 'gasoline' as const,
    bsfc: '0.5',
    bsfcManual: false,
    fuelDensity: '0.745',
    densityManual: false,
    baseFuelPressure: '3',
    boostPressure: '0',
    pressureUnit: 'bar' as const,
    fuelSystemType: 'return' as const,
    pressureControlMode: 'manifoldReferenced' as const,
    pressureModeManual: false,
    pressureLoss: '0',
    safetyMarginPercent: '0',
    resultFlowUnit: 'L/hr' as const,
    resultPressureUnit: 'bar' as const,
    pumpCurveRaw: '',
  },
  outputs: {
    horsepower: 300,
    bsfcUsed: 0.5,
    densityUsed: 0.745,
    fuelMassFlowLbPerHour: 150,
    fuelMassFlowKgPerHour: 68.0388555,
    requiredFuelFlowLitersPerHour: 91.32732281879194,
    targetPumpFlowLitersPerHour: 91.32732281879194,
    formattedFlow: '91.3273 L/hr',
    fuelRailPressureBar: 3,
    estimatedPumpOutletPressureBar: 3,
    formattedRailPressure: '3 bar',
    formattedOutletPressure: '3 bar',
  },
  prose:
    'A 300 hp naturally aspirated gasoline engine at BSFC 0.5 and density 0.745 kg/L needs about 91.32732281879194 L/hr of fuel flow (150 lb/hr) at 3 bar rail pressure.',
} as const;
