/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'HUNT ever-smoker 6- and 16-year risk',
  inputs: {
    sex: 'male' as const,
    ageYears: 65,
    weight: 80,
    weightUnit: 'kg' as const,
    height: 175,
    heightUnit: 'cm' as const,
    smokingYears: 40,
    cigarettesPerDay: 20,
    yearsSinceQuitting: 0,
    smokeRoomHours: 0,
    dailyCough: 'no' as const,
  },
  outputs: {
    bmi: 26.122448979591837,
    packYears: 40,
    risk6Percent: 2.1539472233830486,
    risk16Percent: 9.448544530838255,
    formattedRisk6: '2.15',
    formattedRisk16: '9.45',
    formattedBmi: '26.1',
  },
  prose:
    'A 65-year-old male ever-smoker (80 kg, 175 cm, 40 pack-years, still smoking) has a 6-year HUNT risk of 2.15% and a 16-year risk of 9.45%.',
} as const;
