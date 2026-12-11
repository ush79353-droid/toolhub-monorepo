/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male 50y, 80 kg, SCr 1 mg/dL, target AUC 5',
  inputs: {
    sex: 'male' as const,
    ageYearsText: '50',
    weightText: '80',
    weightUnit: 'kg' as const,
    scrMgDlText: '1',
    targetAucText: '5',
  },
  outputs: {
    gfrMlMin: 100,
    carboplatinDoseMg: 625,
    maximumDoseMg: 625,
    gfrUsedForMax: 100,
    statusDetail:
      'GFR 100 mL/min → dose 625 mg. Maximum uses GFR capped at 125 mL/min → 625 mg.',
  },
  prose:
    'A 50-year-old male at 80 kg with SCr 1 mg/dL and target AUC 5 has Cockcroft–Gault GFR 100 mL/min and a Calvert carboplatin dose of 625 mg.',
} as const;
