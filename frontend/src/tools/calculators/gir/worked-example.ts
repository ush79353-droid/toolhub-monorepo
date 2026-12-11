/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GIR for D10 at 6 mL/hr in a 2 kg infant',
  inputs: {
    weightKg: 2,
    streams: [{ concentrationPercent: 10, rateMlHr: 6 }],
  },
  outputs: {
    girMgPerKgPerMin: 5,
    streamsUsed: 1,
  },
  prose:
    'A 2 kg infant receiving D10 at 6 mL/hr has a glucose infusion rate of 5 mg/kg/min.',
} as const;
