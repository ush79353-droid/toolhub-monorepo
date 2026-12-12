/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'HAWT 3.5 m blade at 10 m/s',
  inputs: {
    turbineType: 'hawt' as const,
    bladeLengthM: 3.5,
    vawtDiameterM: 1,
    vawtHeightM: 1.5,
    windSpeedMs: 10,
    turbineEfficiencyPct: 30,
    wakeLossesPct: 5,
    mechanicalLossesPct: 0.2,
    electricalTurbineLossesPct: 1.5,
    electricalTransmissionLossesPct: 5,
    timeOutOfOrderPct: 3,
    tipSpeedRatio: 6,
    pricePerKwhPkr: 20,
    airDensity: 1.225,
  },
  outputs: {
    sweepAreaM2: 38.4845,
    availableWindPowerKw: 23.5718,
    powerBeforeLossesKw: 6.718,
    realEfficiencyPct: 25.8171,
    powerWithLossesKw: 6.0855,
    rpm: 163.7022,
    torqueNm: 354.9898,
    revenuePkrPerHour: 121.7108,
  },
  prose:
    'A HAWT with 3.5 m blades at 10 m/s delivers about 6.0855 kW net (~25.8171% real efficiency) and ~121.7108 PKR/h at 20 PKR/kWh.',
} as const;