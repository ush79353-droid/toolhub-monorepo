/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Post-op Metacam dose for a 5 kg cat',
  inputs: {
    weightKg: 5,
    indication: 'postOp' as const,
  },
  outputs: {
    weightKg: 5,
    indicationMgPerKg: 0.2001,
    firstDayMg: 1.0005,
    firstDayMl: 0.5003,
    laterMg: 0.25,
    laterDrops: 15,
    interpretation:
      'First 24h ≈ 1.001 mg (0.5 mL of 2 mg/mL). Then ≈ 0.25 mg (~15 drops of oral suspension) at 0.05 mg/kg.',
  },
  prose:
    'For a 5 kg cat after surgery, the first 24 hours are about 1.0005 mg (0.5003 mL of 2 mg/mL injectable), then about 0.25 mg (~15 drops of oral suspension) at 0.05 mg/kg.',
} as const;
