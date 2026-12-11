/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lead-acid pack for a 120 W / 12 V load',
  inputs: {
    batteryType: 'lead-acid' as const,
    applicationLoadW: 120,
    voltageV: 12,
    requiredDurationH: 5,
    reservePercent: 20,
    nominalCapacityAh: null,
  },
  outputs: {
    loadCurrentA: 10,
    idealCapacityAh: 50,
    requiredCapacityAh: 62.5,
    usableDischargePercent: 80,
    displayRequiredAh: '62.5 Ah',
    displayLoadCurrent: '10 A',
  },
  prose:
    'A 120 W load at 12 V draws 10 A for 5 hours with a 20% reserve, so the required lead-acid capacity Bn is 62.5 Ah.',
} as const;
