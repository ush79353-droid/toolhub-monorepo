/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20 kg child Holliday–Segar fluids',
  inputs: {
    weightKg: 20,
  },
  outputs: {
    dailyMl: 1500,
    hourly421Ml: 60,
    dailyDividedBy24: 62.5,
    bolus20MlPerKg: 400,
  },
  prose:
    'For a 20 kg child, Holliday–Segar maintenance is 1500 mL/day, the 4–2–1 hourly rate is 60 mL/h, and a 20 mL/kg bolus estimate is 400 mL.',
} as const;
