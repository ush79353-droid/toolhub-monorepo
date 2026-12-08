/**
 * Omni MLVSS Calculator.
 * Laboratory: MLSS=(residue−filter)/V; FS=(ash−crucible)/V; MLVSS_mg/L=(MLSS−FS)×1000
 * Industrial: COD/F:M/aeration volume path → MLVSS mg/L
 * https://www.omnicalculator.com/biology/mlvss
 */

import type { MlvssResult } from './types';

export const SOURCE_NOTE =
  'Omni MLVSS: lab MLSS−fixed solids (g/L→mg/L); industrial COD ÷ F/M over aeration volume.';

export const DISCLAIMER =
  'Educational wastewater estimate only — verify sampling and lab SOP before process control use.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateMlvssLaboratory(input: {
  mlssSampleDm3: number;
  mlssFilterG: number;
  mlssFilterResidueG: number;
  fsSampleDm3: number;
  fsCrucibleG: number;
  fsCrucibleAshG: number;
}): MlvssResult {
  const {
    mlssSampleDm3,
    mlssFilterG,
    mlssFilterResidueG,
    fsSampleDm3,
    fsCrucibleG,
    fsCrucibleAshG,
  } = input;

  if (!(mlssSampleDm3 > 0) || !(fsSampleDm3 > 0)) {
    throw new Error('Sample volumes must be positive (dm³).');
  }
  if (mlssFilterResidueG < mlssFilterG) {
    throw new Error('Filter + residue must be ≥ filter paper mass.');
  }
  if (fsCrucibleAshG < fsCrucibleG) {
    throw new Error('Crucible + ash must be ≥ crucible mass.');
  }

  const mlssGL = (mlssFilterResidueG - mlssFilterG) / mlssSampleDm3;
  const fixedSolidsGL = (fsCrucibleAshG - fsCrucibleG) / fsSampleDm3;
  const mlvssGL = mlssGL - fixedSolidsGL;
  if (mlvssGL < 0) {
    throw new Error('Fixed solids exceed MLSS — check masses and volumes.');
  }
  const mlvssMgL = mlvssGL * 1000;

  return {
    method: 'laboratory',
    mlssGL: round(mlssGL, 6),
    fixedSolidsGL: round(fixedSolidsGL, 6),
    mlvssMgL: round(mlvssMgL, 4),
    primaryEffluentCod: null,
    codLbDay: null,
    aerationVolMg: null,
    hrtHours: null,
    mlvssLbs: null,
    interpretation: `MLSS ${round(mlssGL, 4)} g/L; fixed solids ${round(fixedSolidsGL, 4)} g/L; MLVSS ${round(mlvssMgL, 2)} mg/L.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateMlvssIndustrial(input: {
  untreatedCodMgL: number;
  primaryTreatedCodMgL: number;
  flowMgd: number;
  fMRatio: number;
  lengthFt: number;
  widthFt: number;
  sideWallDepthFt: number;
  freeBoardFt: number;
}): MlvssResult {
  const {
    untreatedCodMgL,
    primaryTreatedCodMgL,
    flowMgd,
    fMRatio,
    lengthFt,
    widthFt,
    sideWallDepthFt,
    freeBoardFt,
  } = input;

  if (!(flowMgd > 0) || !(fMRatio > 0)) {
    throw new Error('Flow and F/M ratio must be positive.');
  }
  if (!(lengthFt > 0) || !(widthFt > 0)) {
    throw new Error('Aeration basin length and width must be positive.');
  }
  if (!(sideWallDepthFt > freeBoardFt)) {
    throw new Error('Side wall depth must exceed free board.');
  }
  if (primaryTreatedCodMgL > untreatedCodMgL) {
    throw new Error('Primary treated COD cannot exceed untreated influent COD.');
  }

  const primaryEffluentCod = untreatedCodMgL - primaryTreatedCodMgL;
  const codLbDay = (flowMgd * primaryEffluentCod * 8.34) / 1000;
  const aerationVolMg =
    lengthFt * widthFt * (sideWallDepthFt - freeBoardFt) * 7.48;
  if (!(aerationVolMg > 0)) {
    throw new Error('Aeration volume must be positive.');
  }
  const hrtHours = aerationVolMg / (flowMgd / 24);
  const mlvssLbs = codLbDay / fMRatio;
  const mlvssMgL = mlvssLbs / ((aerationVolMg * 8.34) / 1_000_000);

  return {
    method: 'industrial',
    mlssGL: null,
    fixedSolidsGL: null,
    mlvssMgL: round(mlvssMgL, 4),
    primaryEffluentCod: round(primaryEffluentCod, 4),
    codLbDay: round(codLbDay, 4),
    aerationVolMg: round(aerationVolMg, 4),
    hrtHours: round(hrtHours, 4),
    mlvssLbs: round(mlvssLbs, 4),
    interpretation: `Industrial MLVSS ≈ ${round(mlvssMgL, 2)} mg/L (COD ${round(codLbDay, 2)} lb/d; F/M ${fMRatio}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
