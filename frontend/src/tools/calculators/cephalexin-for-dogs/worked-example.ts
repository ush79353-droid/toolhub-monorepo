/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 kg dog, chewable 150 mg',
  inputs: {
    weightKg: 10,
    drugType: 'chewable_150' as const,
  },
  outputs: {
    weightKg: 10,
    amountPerDoseMg: 150,
    dailyDosageMg: 300,
    medicinePerDose: 1,
    medicinePerDay: 2,
    medicineUnit: 'tablets',
    medicineLabel: 'Chewable tablets (150 mg)',
    interpretation:
      '≈ 150 mg per dose (15 mg/kg); ≈ 300 mg/day. Chewable tablets (150 mg): ≈ 1 tablets/dose (partial tablets are not automatically safe).',
  },
  prose:
    'A 10 kg dog at 15 mg/kg on chewable 150 mg tablets gets 150 mg per dose (1 tablet), or 300 mg/day.',
} as const;
