import {
  MEAT_FACTORS,
  PERIOD_FACTOR,
  SERVING_KG,
  type MeatFootprintInput,
  type MeatFootprintResult,
} from './types';

/**
 * Omni Meat Footprint (servings × 0.085 kg):
 * protein_g/week = Σ protein_frac × mass_kg × 1000
 * co2/water/land/feed scaled by period factor (week=1, month=4.4352, year=52)
 * reduce mode uses (current − target) masses when question=1
 * https://www.omnicalculator.com/ecology/meat-footprint
 */

export const SOURCE_NOTE =
  'Omni meat footprint LCA factors per kg edible meat; serving = 0.085 kg; period multipliers week/month/year.';

export const DISCLAIMER =
  'Educational food-footprint estimate — production boundaries follow Omni’s published factors, not a personal diet prescription.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parseNonNeg(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be zero or greater.`);
  }
  return n;
}

export function calculateMeatFootprint(
  input: MeatFootprintInput,
): MeatFootprintResult {
  const time = PERIOD_FACTOR[input.period];
  const q = input.mode === 'reduce' ? 1 : 0;

  const meats = [
    {
      key: 'chicken' as const,
      cur: parseNonNeg(input.chickenServings, 'chicken servings'),
      tgt: parseNonNeg(input.chickenTarget, 'chicken target servings'),
    },
    {
      key: 'beef' as const,
      cur: parseNonNeg(input.beefServings, 'beef servings'),
      tgt: parseNonNeg(input.beefTarget, 'beef target servings'),
    },
    {
      key: 'pork' as const,
      cur: parseNonNeg(input.porkServings, 'pork servings'),
      tgt: parseNonNeg(input.porkTarget, 'pork target servings'),
    },
    {
      key: 'lamb' as const,
      cur: parseNonNeg(input.lambServings, 'lamb servings'),
      tgt: parseNonNeg(input.lambTarget, 'lamb target servings'),
    },
    {
      key: 'fish' as const,
      cur: parseNonNeg(input.fishServings, 'fish servings'),
      tgt: parseNonNeg(input.fishTarget, 'fish target servings'),
    },
  ];

  let proteinWeekKg = 0;
  let co2 = 0;
  let water = 0;
  let land = 0;
  let feed = 0;

  for (const m of meats) {
    const f = MEAT_FACTORS[m.key];
    const massCur = m.cur * SERVING_KG;
    const massTgt = m.tgt * SERVING_KG;
    const mass = massCur - q * massTgt;
    proteinWeekKg += f.protein * massCur;
    co2 += f.co2 * mass;
    water += f.water * mass;
    land += f.land * mass;
    feed += f.feed * mass;
  }

  const proteinG = proteinWeekKg * 1000 * time;
  const co2Kg = co2 * time;
  const waterL = water * 1000 * time;
  const landUseM2 = land * time;
  const feedKg = feed * time;

  return {
    proteinG: round(proteinG, 1),
    co2Kg: round(co2Kg, 2),
    waterL: round(waterL, 1),
    landUseM2: round(landUseM2, 1),
    feedKg: round(feedKg, 2),
    interpretation: `${input.mode === 'actual' ? 'Actual' : 'Reduced'} meat footprint per ${input.period}: ≈ ${round(co2Kg, 1)} kg CO₂e, ${round(waterL, 0)} L water, ${round(landUseM2, 1)} m² land, ${round(proteinG, 0)} g protein.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
