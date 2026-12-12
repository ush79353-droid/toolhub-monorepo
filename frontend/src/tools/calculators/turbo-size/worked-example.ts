/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '400 hp on 2 L at 10 hp per lb/min',
  inputs: {
    capacity: 2,
    capacityUnit: 'L' as const,
    power: 400,
    powerUnit: 'hp' as const,
    hpPerLbMin: 10,
  },
  outputs: {
    requiredAirflowLbMin: 40,
    requiredAirflowKgMin: 18.1436948,
    horsepowerPerLiter: 200,
    requiredAirflowDisplay: '40 lb/min',
    powerDensityDisplay: '200 hp/L',
  },
  prose:
    'A 2 L engine targeting 400 hp at 10 hp per lb/min needs about 40 lb/min compressor airflow and 200 hp/L power density.',
} as const;