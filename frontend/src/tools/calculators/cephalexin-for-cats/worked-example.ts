/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2 lb cat, 15 mg/kg liquid 125 mg/5 mL',
  inputs: {
    weightLb: 2,
    doseBaseMgPerKg: 15,
    drugType: 'liquid_125' as const,
  },
  outputs: {
    weightKg: 0.907185,
    doseBaseMgPerKg: 15,
    amountPerDoseMg: 13.6078,
    dailyDosageMg: 27.2155,
    medicinePerDose: 0.5443,
    medicinePerDay: 1.0886,
    medicineUnit: 'mL',
    medicineLabel: 'Liquid (125 mg/5 mL)',
    rangeWarning: null,
    interpretation:
      '≈ 13.61 mg per dose; ≈ 27.22 mg/day (×2). Liquid (125 mg/5 mL): ≈ 0.54 mL/dose.',
  },
  prose:
    'A 2 lb cat at 15 mg/kg on liquid 125 mg/5 mL gets about 13.6078 mg per dose (≈0.5443 mL), or 27.2155 mg/day.',
} as const;
