/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2000 kg vehicle recovery on 10° incline',
  inputs: {
    calculationMode: 'vehicle-recovery' as const,
    massKg: 2000,
    resistanceCoefficient: 0.35,
    slopeDegrees: 10,
    safetyFactor: 1.5,
    resultUnit: 'lbf' as const,
    linePullPercent: 100,
    lineMultiplier: 1,
  },
  outputs: {
    totalPullingForceN: 10166.179268788823,
    adjustedPullingForceN: 15249.268903183234,
    adjustedInResultUnit: 3428.1720253686676,
    guidelineWinchRatingLbf: 6613.8678654000005,
    recommendedTierLbf: 8000,
    exceedsListedTiers: false,
    adjustedDisplay: '3428 lbf',
    guidelineDisplay: '6614 lbf',
    tierDisplay: '8,000 lb class (illustrative)',
  },
  prose:
    'A 2000 kg vehicle on a 10° incline with resistance 0.35 needs about 3428 lbf adjusted pull; the illustrative tier is 8,000 lb class (weight guideline ~6614 lbf).',
} as const;