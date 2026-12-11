/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '400 hp target with 8 injectors at 80% duty',
  inputs: {
    fuelType: 'gasoline' as const,
    aspiration: 'naturallyAspirated' as const,
    engineHorsepower: '300',
    targetHorsepower: '400',
    horsepowerUnit: 'hp' as const,
    numberOfCylinders: '8',
    numberOfInjectors: '8',
    injectorCountLockedToCylinders: true,
    fuelPressure: '3',
    fuelPressureUnit: 'bar' as const,
    maxDutyCycle: '80',
    bsfc: '0.5',
    bsfcManual: false,
    fuelDensity: '0.745',
    densityManual: false,
    referenceDifferentialPressure: '3',
    actualDifferentialPressure: '3',
    pressureUnit: 'bar' as const,
    existingInjectorFlow: '',
    existingInjectorFlowUnit: 'lb/hr' as const,
    resultFlowUnit: 'lb/hr' as const,
  },
  outputs: {
    horsepowerUsed: 400,
    horsepowerSource: 'target' as const,
    bsfcUsed: 0.5,
    injectorCount: 8,
    dutyCycleDecimal: 0.8,
    totalFuelMassFlowLbPerHour: 200,
    requiredFlowLbPerHour: 31.25,
    requiredFlowDisplay: '31.25 lb/hr',
    requiredFlowCcPerMinute: 317.108759787472,
    densityUsed: 0.745,
    pressureAdjustedFlowLbPerHour: 31.25,
  },
  prose:
    'For a 400 hp target with BSFC 0.5, 8 injectors, and 80% max duty cycle, the required injector flow is 31.25 lb/hr (about 317.108759787472 cc/min).',
} as const;
