/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3650 kWh/year at 5 peak sun-hours',
  inputs: {
    kwhPerYear: 3650,
    solarHoursPerDay: 5,
    billOffsetPct: 90,
    efficiencyPct: 85,
    panelAreaM2: 1.4,
    powerPerPanelW: 300,
    roofAreaM2: 50,
  },
  outputs: {
    arraySizeKw: 2.118,
    panelsNeeded: 8,
    requiredAreaM2: 11.2,
    roofFits: true,
    solarHoursUsed: 5,
  },
  prose:
    'Offsetting 90% of 3650 kWh/year at 5 peak sun-hours and 85% system efficiency needs about 2.118 kW (8 × 300 W panels, 11.2 m²), which fits a 50 m² roof.',
} as const;
