/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 Ah Li-ion from 40% SOC at 20 A',
  inputs: {
    batteryCapacity: 100,
    capacityUnit: 'Ah' as const,
    chargingCurrent: 20,
    currentUnit: 'A' as const,
    stateOfCharge: 40,
    batteryType: 'lithium-ion' as const,
    timeDisplayUnit: 'hours-and-minutes' as const,
  },
  outputs: {
    remainingCapacityAh: 60,
    chargingEfficiency: 0.9,
    effectiveChargingCurrentA: 18,
    estimatedHours: 3.3333333333333335,
    formattedTime: '3 hours 20 minutes',
  },
  prose:
    'A 100 Ah lithium-ion battery at 40% charge with a 20 A charger (90% efficiency) needs about 3 hours 20 minutes to finish charging.',
} as const;
