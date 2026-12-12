/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3650 kWh/year wattage at 5 sun-hours',
  inputs: {
    kwhPerYear: 3650,
    solarHoursPerDay: 5,
    billOffsetPct: 90,
    efficiencyPct: 85,
  },
  outputs: {
    arraySizeKw: 2.118,
    solarHoursUsed: 5,
  },
  prose:
    'Offsetting 90% of 3650 kWh/year at 5 peak sun-hours and 85% efficiency requires about 2.118 kW of solar panel wattage.',
} as const;
