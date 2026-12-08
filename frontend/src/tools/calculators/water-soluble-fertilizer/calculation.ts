import {
  K2O_PER_K,
  P2O5_PER_P,
  type DesiredElement,
} from './presets';
import type {
  WaterSolubleFertilizerInput,
  WaterSolubleFertilizerResult,
} from './types';

/**
 * Omni Water-soluble fertilizer:
 * elemental P = P₂O₅ / 2.29133490476819; elemental K = K₂O / 1.2045996884775
 * fertilizer_rate (mg/L) = (ppm / %element) × 100
 * fertilizer_weight = rate × volume_L  (mg → display g)
 * https://www.omnicalculator.com/biology/water-soluble-fertilizer
 */

function round(n: number, d = 4): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePct(raw: string, label: string, required = false): number {
  const t = raw.trim();
  if (!t) {
    if (required) throw new Error(`Enter ${label}.`);
    return 0;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be ≥ 0.`);
  }
  return n;
}

function elementalFromLabel(
  labelType: 'npk' | 'elemental',
  labelN: number,
  labelP: number,
  labelK: number,
): { n: number; p: number; k: number } {
  if (labelType === 'elemental') {
    return { n: labelN, p: labelP, k: labelK };
  }
  return {
    n: labelN,
    p: labelP / P2O5_PER_P,
    k: labelK / K2O_PER_K,
  };
}

function elementPercent(
  el: DesiredElement,
  elemental: { n: number; p: number; k: number },
  micros: Record<string, number>,
): number {
  switch (el) {
    case 'N':
      return elemental.n;
    case 'P':
      return elemental.p;
    case 'K':
      return elemental.k;
    case 'Ca':
      return micros.ca;
    case 'Mg':
      return micros.mg;
    case 'Fe':
      return micros.fe;
    case 'S':
      return micros.s;
    case 'Mn':
      return micros.mn;
    case 'Zn':
      return micros.zn;
    case 'Cu':
      return micros.cu;
    case 'Mo':
      return micros.mo;
    case 'B':
      return micros.b;
    default:
      return 0;
  }
}

export function calculateWaterSolubleFertilizer(
  input: WaterSolubleFertilizerInput,
): WaterSolubleFertilizerResult {
  const labelN = parsePct(input.labelN, 'N', true);
  const labelP = parsePct(input.labelP, 'P / P₂O₅', true);
  const labelK = parsePct(input.labelK, 'K / K₂O', true);
  const micros = {
    ca: parsePct(input.ca, 'Ca'),
    mg: parsePct(input.mg, 'Mg'),
    fe: parsePct(input.fe, 'Fe'),
    s: parsePct(input.s, 'S'),
    mn: parsePct(input.mn, 'Mn'),
    zn: parsePct(input.zn, 'Zn'),
    cu: parsePct(input.cu, 'Cu'),
    mo: parsePct(input.mo, 'Mo'),
    b: parsePct(input.b, 'B'),
  };

  const elemental = elementalFromLabel(
    input.labelType,
    labelN,
    labelP,
    labelK,
  );
  const elementalSum = round(
    elemental.n +
      elemental.p +
      elemental.k +
      micros.ca +
      micros.mg +
      micros.fe +
      micros.s +
      micros.mn +
      micros.zn +
      micros.cu +
      micros.mo +
      micros.b,
    2,
  );
  const impossibleComposition = elementalSum > 100;

  let fertilizerRateMgPerL: number | null = null;
  let fertilizerWeightG: number | null = null;
  const parts = [
    `Elemental nutrients ≈ ${elementalSum}%` +
      (impossibleComposition ? ' (sum > 100% is impossible)' : ''),
  ];

  if (input.desiredElement) {
    const pct = elementPercent(input.desiredElement, elemental, micros);
    if (!(pct > 0)) {
      throw new Error(
        `Selected element is 0% in this fertilizer — choose another element.`,
      );
    }
    const ppm = parsePct(input.targetPpm, 'target concentration', true);
    if (!(ppm > 0)) throw new Error('Target concentration must be positive.');
    const volume = parsePct(input.volumeL, 'solution volume', true);
    if (!(volume > 0)) throw new Error('Solution volume must be positive.');

    fertilizerRateMgPerL = round((ppm / pct) * 100);
    const weightMg = fertilizerRateMgPerL * volume;
    fertilizerWeightG = round(weightMg / 1000, 4);
    parts.push(
      `Rate ${fertilizerRateMgPerL} mg/L; for ${volume} L use ≈ ${fertilizerWeightG} g fertilizer`,
    );
  }

  return {
    elementalN: round(elemental.n, 4),
    elementalP: round(elemental.p, 4),
    elementalK: round(elemental.k, 4),
    elementalSum,
    impossibleComposition,
    fertilizerRateMgPerL,
    fertilizerWeightG,
    interpretation: parts.join('. '),
    sourceNote:
      'Omni water-soluble fertilizer: P=P₂O₅/2.29133, K=K₂O/1.2046; rate=(ppm/%)×100 mg/L.',
    disclaimer:
      'Label conversion estimate — follow product directions and local agronomy guidance.',
  };
}
