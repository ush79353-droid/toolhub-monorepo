/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Dam turbine at 20 m head and 20 m³/s',
  inputs: {
    turbineType: 'dam' as const,
    areaM2: '10',
    velocityMs: '2',
    dischargeM3s: '20',
    headM: '20',
    efficiencyPercent: '40',
    operatingDays: '365',
    tariffPkrPerKwh: '25',
  },
  outputs: {
    dischargeM3s: 20,
    powerKw: 1565.982,
    revenuePkrPerYear: 342950005,
    interpretation:
      'Dam: ≈ 1565.98 kW → PKR 342,950,005/year at 25 PKR/kWh.',
  },
  prose:
    'A dam with 20 m head, 20 m³/s discharge, and 40% efficiency produces about 1565.982 kW and about PKR 342,950,005 per year at 25 PKR/kWh over 365 days.',
} as const;
