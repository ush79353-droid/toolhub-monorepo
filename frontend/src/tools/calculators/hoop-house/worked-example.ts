/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Gabled hoop house cover and heat loss',
  inputs: {
    greenhouseType: 'gabled' as const,
    sidewallHeightM: 7.5,
    gableHeightM: 2.5,
    widthM: 8,
    lengthM: 10,
    heatLossCoefficient: 6.525,
    insideTempC: 30,
    outsideTempC: 10,
    heaterEfficiencyPercent: 80,
    materialPricePerM2: 0.5,
  },
  outputs: {
    totalHeightM: 10,
    surfaceAreaM2: 384.3398,
    heatLossCoefficient: 6.525,
    conductiveHeatLossW: 50156.35,
    heaterCapacityW: 62695.43,
    materialCost: 192.17,
    interpretation: 'Cover 384.34 m² · conductive loss 50.16 kW.',
  },
  prose:
    'A gabled hoop house 7.5 m sidewall, 2.5 m gable, 8 m wide and 10 m long with U=6.525 needs 384.3398 m² of cover and loses 50156.35 W (heater capacity 62695.43 W at 80% efficiency).',
} as const;
