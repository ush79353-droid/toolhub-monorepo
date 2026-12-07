/**
 * Wood beam checks (Omni construction/wood-beam-span / AWC NDS).
 * δ=5wL⁴/(384EI); M=wL²/8; fb=M/S; fv=wL/(2bd); δmax=L/N
 * Adjusted allowables F' = F × NDS factors (defaults 1.0 for dry normal use).
 * Source: https://www.omnicalculator.com/construction/wood-beam-span
 */

import {
  BEAM_SIZES,
  getDesignValues,
  PSI_TO_MPA,
  type BeamSize,
  type LumberGrade,
  type WoodSpecies,
} from './design-values';

export const SOURCE_NOTE =
  'Omni/AWC NDS: uniform-load simply-supported beam δ, fb, fv vs adjusted Fb′, Fv′, E.';

export const DISCLAIMER =
  'Educational wood-beam check only — not a substitute for licensed structural engineering or full NDS analysis.';

export interface AdjustmentFactors {
  Cd: number;
  Cm_b: number;
  Cm_v: number;
  Cm_E: number;
  Ct: number;
  CL: number;
  CF: number;
  Ci_b: number;
  Ci_v: number;
  Ci_E: number;
}

export const DEFAULT_FACTORS: AdjustmentFactors = {
  Cd: 1,
  Cm_b: 1,
  Cm_v: 1,
  Cm_E: 1,
  Ct: 1,
  CL: 1,
  CF: 1,
  Ci_b: 1,
  Ci_v: 1,
  Ci_E: 1,
};

export interface WoodBeamSpanResult {
  deflectionCm: number;
  deflectionMaxCm: number;
  deflectionOk: boolean;
  FbPrimeMpa: number;
  FvPrimeMpa: number;
  EminPrimeMpa: number;
  fbMpa: number;
  fvMpa: number;
  bendingOk: boolean;
  shearOk: boolean;
  factors: AdjustmentFactors;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateWoodBeamSpan(input: {
  species: WoodSpecies;
  grade: LumberGrade;
  size: BeamSize;
  spanM: number;
  loadNpm: number;
  deflectionDivisor: number;
  factors?: AdjustmentFactors;
}): WoodBeamSpanResult {
  const { species, grade, size, spanM, loadNpm, deflectionDivisor } = input;
  if (!(spanM > 0)) throw new Error('Span must be positive.');
  if (!(loadNpm > 0)) throw new Error('Load must be positive.');
  if (!(deflectionDivisor > 0)) throw new Error('Invalid deflection criteria.');

  const factors = input.factors ?? DEFAULT_FACTORS;
  const { bIn, dIn } = BEAM_SIZES[size];
  const ref = getDesignValues(species, grade);

  const FbPrimePsi =
    ref.Fb *
    factors.Cd *
    factors.Cm_b *
    factors.Ct *
    factors.CL *
    factors.CF *
    factors.Ci_b;
  const FvPrimePsi =
    ref.Fv * factors.Cd * factors.Cm_v * factors.Ct * factors.Ci_v;
  const EminPrimePsi = ref.Emin * factors.Cm_E * factors.Ct * factors.Ci_E;
  const Epsi = ref.E * factors.Cm_E * factors.Ct * factors.Ci_E;

  const b = bIn * 0.0254;
  const d = dIn * 0.0254;
  const I = (b * d ** 3) / 12;
  const S = (b * d ** 2) / 6;
  const E_pa = Epsi * 6894.75729;

  const deltaM = (5 * loadNpm * spanM ** 4) / (384 * E_pa * I);
  const deltaMaxM = spanM / deflectionDivisor;
  const M = (loadNpm * spanM ** 2) / 8;
  const fbPa = M / S;
  const fvPa = (loadNpm * spanM) / (2 * b * d);

  const fbMpa = fbPa / 1e6;
  const fvMpa = fvPa / 1e6;
  const FbPrimeMpa = FbPrimePsi * PSI_TO_MPA;
  const FvPrimeMpa = FvPrimePsi * PSI_TO_MPA;
  const EminPrimeMpa = EminPrimePsi * PSI_TO_MPA;

  const deflectionOk = deltaM <= deltaMaxM + 1e-12;
  const bendingOk = fbMpa <= FbPrimeMpa + 1e-12;
  const shearOk = fvMpa <= FvPrimeMpa + 1e-12;

  const checks = [
    deflectionOk ? 'deflection OK' : 'deflection FAIL',
    bendingOk ? 'bending OK' : 'bending FAIL',
    shearOk ? 'shear OK' : 'shear FAIL',
  ].join(' · ');

  return {
    deflectionCm: round(deltaM * 100, 6),
    deflectionMaxCm: round(deltaMaxM * 100, 6),
    deflectionOk,
    FbPrimeMpa: round(FbPrimeMpa, 6),
    FvPrimeMpa: round(FvPrimeMpa, 6),
    EminPrimeMpa: round(EminPrimeMpa, 6),
    fbMpa: round(fbMpa, 6),
    fvMpa: round(fvMpa, 6),
    bendingOk,
    shearOk,
    factors,
    interpretation: checks,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
