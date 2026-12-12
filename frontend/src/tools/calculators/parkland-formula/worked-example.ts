/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult 70 kg, 36% TBSA Parkland',
  inputs: {
    ageGroup: 'adult' as const,
    weightText: '70',
    weightUnit: 'kg' as const,
    head: 'entire' as const,
    torso: 'front' as const,
    arm: 'entire' as const,
    leg: 'none' as const,
    groin: 'none' as const,
    additionalArm: 'none' as const,
    additionalLeg: 'none' as const,
  },
  outputs: {
    tbsaPercent: 36,
    totalMl24h: 10080,
    first8Ml: 5040,
    next16Ml: 5040,
    first8MlPerHour: 630,
    next16MlPerHour: 315,
  },
  prose:
    'For a 70 kg adult with 36% TBSA, Parkland estimates 10,080 mL over 24 h (5,040 mL in the first 8 h at 630 mL/h, then 5,040 mL over 16 h at 315 mL/h).',
} as const;
