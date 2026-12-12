/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Shock index from HR 100, SBP 100, DBP 70',
  inputs: {
    hr: 100,
    sbp: 100,
    dbp: 70,
    ageYears: null,
  },
  outputs: {
    si: 1,
    map: 80,
    msi: 1.25,
    ageSi: null,
  },
  prose:
    'With heart rate 100, systolic BP 100, and diastolic BP 70, the shock index is 1, MAP is 80, and the modified shock index is 1.25.',
} as const;
