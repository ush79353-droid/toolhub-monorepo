/**
 * SCORAD = A/5 + 7B/2 + C
 * A = whole-body % area (0–100) from rule-of-nines regional involvement
 * B = sum of six intensity items (0–3 each) → 0–18
 * C = pruritus + sleeplessness (0–10 each) → 0–20
 * Max = 100/5 + 7×18/2 + 20 = 103
 *
 * Each regional input is % of that region affected (0–100), not raw whole-body %.
 * Weights (adult rule of nines): head/neck 9, upper limbs 18, anterior trunk 18,
 * back 18, lower limbs 36, genitals 1.
 */

export const REGION_WEIGHTS = {
  headNeck: 9,
  upperLimbs: 18,
  anteriorTrunk: 18,
  back: 18,
  lowerLimbs: 36,
  genitals: 1,
} as const;

export function areaFromRegions(regions: {
  headNeck: number;
  upperLimbs: number;
  anteriorTrunk: number;
  back: number;
  lowerLimbs: number;
  genitals: number;
}): number {
  const a =
    (regions.headNeck / 100) * REGION_WEIGHTS.headNeck +
    (regions.upperLimbs / 100) * REGION_WEIGHTS.upperLimbs +
    (regions.anteriorTrunk / 100) * REGION_WEIGHTS.anteriorTrunk +
    (regions.back / 100) * REGION_WEIGHTS.back +
    (regions.lowerLimbs / 100) * REGION_WEIGHTS.lowerLimbs +
    (regions.genitals / 100) * REGION_WEIGHTS.genitals;
  return Math.min(100, Math.max(0, a));
}

export function calculateScorad(params: {
  regions: {
    headNeck: number;
    upperLimbs: number;
    anteriorTrunk: number;
    back: number;
    lowerLimbs: number;
    genitals: number;
  };
  intensities: readonly [
    number,
    number,
    number,
    number,
    number,
    number,
  ];
  pruritus: number;
  sleeplessness: number;
}): {
  scorad: number;
  areaA: number;
  intensityB: number;
  symptomsC: number;
  severity: 'mild' | 'moderate' | 'severe';
  severityLabel: string;
  formulaNote: string;
  disclaimer: string;
} {
  const areaA = areaFromRegions(params.regions);
  const intensityB = params.intensities.reduce((s, v) => s + v, 0);
  const symptomsC = params.pruritus + params.sleeplessness;
  const scorad = areaA / 5 + (7 * intensityB) / 2 + symptomsC;
  const rounded = Math.round(scorad * 10) / 10;
  const severity =
    rounded <= 25 ? 'mild' : rounded <= 50 ? 'moderate' : 'severe';
  return {
    scorad: rounded,
    areaA: Math.round(areaA * 10) / 10,
    intensityB,
    symptomsC,
    severity,
    severityLabel:
      severity === 'mild'
        ? 'mild form of atopic dermatitis'
        : severity === 'moderate'
          ? 'moderate form of atopic dermatitis'
          : 'severe form of atopic dermatitis',
    formulaNote:
      'SCORAD = A/5 + 7B/2 + C. A from rule-of-nines regional %×weights (no double-counting). B = six 0–3 signs. C = pruritus + sleeplessness (0–10). Max 103.',
    disclaimer:
      'Educational eczema severity index for clinicians — not a diagnosis or treatment plan.',
  };
}
