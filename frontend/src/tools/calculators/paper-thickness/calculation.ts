/**
 * Paper Thickness — pure engine (canonical mm; paper caliper pt = 1 mil).
 */

import type {
  CaliperUnit,
  PaperThicknessResult,
  SheetUnit,
  StackUnit,
} from './types';

export const MM_PER_INCH = 25.4;
export const MM_PER_FOOT = 304.8;
/** Paper caliper: 1 pt = 0.001 in = 0.0254 mm (not typographic points). */
export const MM_PER_CALIPER_POINT = 0.0254;

export function roundN(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function stackToMm(value: number, unit: StackUnit): number {
  if (!Number.isFinite(value) || value < 0) throw new Error('Invalid stack');
  switch (unit) {
    case 'µm':
      return value / 1000;
    case 'mm':
      return value;
    case 'cm':
      return value * 10;
    case 'm':
      return value * 1000;
    case 'in':
      return value * MM_PER_INCH;
    case 'ft':
      return value * MM_PER_FOOT;
  }
}

export function sheetToMm(value: number, unit: SheetUnit): number {
  if (!Number.isFinite(value) || value < 0) throw new Error('Invalid sheet');
  switch (unit) {
    case 'µm':
      return value / 1000;
    case 'mm':
      return value;
    case 'cm':
      return value * 10;
    case 'in':
      return value * MM_PER_INCH;
    case 'mil':
      return value * 0.001 * MM_PER_INCH;
  }
}

export function caliperToMm(value: number, unit: CaliperUnit): number {
  if (!Number.isFinite(value) || value < 0) throw new Error('Invalid caliper');
  switch (unit) {
    case 'pt':
      return value * MM_PER_CALIPER_POINT;
    case 'mil':
      return value * 0.001 * MM_PER_INCH;
    case 'mm':
      return value;
    case 'µm':
      return value / 1000;
  }
}

export function mmToSheetEquivalents(mm: number) {
  return {
    µm: mm * 1000,
    mm,
    cm: mm / 10,
    in: mm / MM_PER_INCH,
    mil: (mm / MM_PER_INCH) * 1000,
    pt: mm / MM_PER_CALIPER_POINT,
  };
}

export function mmToStackEquivalents(mm: number) {
  return {
    mm,
    cm: mm / 10,
    in: mm / MM_PER_INCH,
    ft: mm / MM_PER_FOOT,
  };
}

export function calculateSheetThickness(stackMm: number, sheets: number): number {
  if (!(sheets > 0) || !Number.isFinite(stackMm) || stackMm < 0) {
    throw new Error('Invalid inputs for sheet thickness');
  }
  return stackMm / sheets;
}

export function calculateStackThickness(sheetMm: number, sheets: number): number {
  if (!(sheets > 0) || !(sheetMm > 0)) {
    throw new Error('Invalid inputs for stack thickness');
  }
  return sheets * sheetMm;
}

export function calculateSheetCount(stackMm: number, sheetMm: number): number {
  if (!(sheetMm > 0) || !(stackMm >= 0)) {
    throw new Error('Invalid inputs for sheet count');
  }
  return stackMm / sheetMm;
}

export function estimateThicknessFromGsm(
  gsm: number,
  densityGPerCm3: number
): number {
  if (!(gsm > 0) || !(densityGPerCm3 > 0)) {
    throw new Error('Invalid GSM inputs');
  }
  // t_mm = GSM / (1000 * ρ)
  return gsm / (1000 * densityGPerCm3);
}

export function calculateReamStack(
  reams: number,
  sheetsPerReam: number,
  sheetMm: number
): { totalSheets: number; stackMm: number } {
  if (
    !Number.isSafeInteger(reams) ||
    reams < 0 ||
    !Number.isSafeInteger(sheetsPerReam) ||
    sheetsPerReam <= 0 ||
    !(sheetMm > 0)
  ) {
    throw new Error('Invalid ream inputs');
  }
  const totalSheets = reams * sheetsPerReam;
  return { totalSheets, stackMm: totalSheets * sheetMm };
}

export function computePaperThickness(args: {
  mode: PaperThicknessResult['mode'];
  stackMm?: number;
  sheets?: number;
  sheetMm?: number;
  caliperMm?: number;
  gsm?: number | null;
  density?: number | null;
  ream?: { reams: number; sheetsPerReam: number; sheetMm: number } | null;
}): PaperThicknessResult {
  let stackMm: number | null = args.stackMm ?? null;
  let sheets: number | null = args.sheets ?? null;
  let sheetMm: number | null = args.sheetMm ?? null;
  let caliperPt: number | null = null;
  let sheetCountExact: number | null = null;
  let sheetCountWhole: number | null = null;
  let sheetCountIsEstimate = false;
  let explanation = '';
  let consistencyOk: boolean | null = null;
  let consistencyMessage: string | null = null;

  if (args.mode === 'caliperConvert') {
    const mm = args.caliperMm ?? args.sheetMm;
    if (mm == null || !(mm >= 0)) {
      throw new Error('Enter a caliper or thickness value');
    }
    sheetMm = mm;
    const eq = mmToSheetEquivalents(mm);
    caliperPt = eq.pt;
    explanation = `Paper caliper uses 1 pt = 0.001 in = ${MM_PER_CALIPER_POINT} mm (not font points).`;
    return {
      mode: args.mode,
      stackMm: null,
      sheets: null,
      sheetMm,
      caliperPt,
      sheetCountExact: null,
      sheetCountWhole: null,
      sheetCountIsEstimate: false,
      equivalents: eq,
      stackEquivalents: null,
      gsmEstimateMm:
        args.gsm != null && args.density != null
          ? estimateThicknessFromGsm(args.gsm, args.density)
          : null,
      ream: args.ream
        ? calculateReamStack(
            args.ream.reams,
            args.ream.sheetsPerReam,
            args.ream.sheetMm
          )
        : null,
      consistencyOk: null,
      consistencyMessage: null,
      explanation,
    };
  }

  if (args.mode === 'sheetThickness') {
    if (stackMm == null || sheets == null) {
      throw new Error('Need stack thickness and sheet count');
    }
    sheetMm = calculateSheetThickness(stackMm, sheets);
    caliperPt = mmToSheetEquivalents(sheetMm).pt;
    explanation = `t = T / N = ${roundN(stackMm, 6)} mm / ${sheets} = ${roundN(sheetMm, 6)} mm.`;
  } else if (args.mode === 'stackThickness') {
    if (sheetMm == null || sheets == null) {
      throw new Error('Need sheet thickness and sheet count');
    }
    stackMm = calculateStackThickness(sheetMm, sheets);
    caliperPt = mmToSheetEquivalents(sheetMm).pt;
    explanation = `T = N × t = ${sheets} × ${roundN(sheetMm, 6)} mm = ${roundN(stackMm, 6)} mm.`;
  } else {
    if (stackMm == null || sheetMm == null) {
      throw new Error('Need stack and sheet thickness');
    }
    sheetCountExact = calculateSheetCount(stackMm, sheetMm);
    sheets = sheetCountExact;
    sheetCountWhole = Math.round(sheetCountExact);
    sheetCountIsEstimate = !Number.isInteger(sheetCountExact);
    caliperPt = mmToSheetEquivalents(sheetMm).pt;
    explanation = sheetCountIsEstimate
      ? `N = T / t ≈ ${roundN(sheetCountExact, 4)} sheets (physical stacks use whole sheets; nearest ${sheetCountWhole}).`
      : `N = T / t = ${sheetCountExact} sheets.`;
  }

  // Consistency when all three provided conceptually matches T ≈ N×t
  if (stackMm != null && sheets != null && sheetMm != null && sheets > 0) {
    const predicted = sheets * sheetMm;
    const rel =
      Math.abs(predicted - stackMm) / Math.max(stackMm, predicted, 1e-12);
    consistencyOk = rel < 1e-6;
    if (!consistencyOk) {
      consistencyMessage = `Entered values are inconsistent: N×t = ${roundN(predicted, 6)} mm vs stack ${roundN(stackMm, 6)} mm.`;
    }
  }

  const eq = sheetMm != null ? mmToSheetEquivalents(sheetMm) : null;

  return {
    mode: args.mode,
    stackMm,
    sheets,
    sheetMm,
    caliperPt,
    sheetCountExact,
    sheetCountWhole,
    sheetCountIsEstimate,
    equivalents: eq,
    stackEquivalents: stackMm != null ? mmToStackEquivalents(stackMm) : null,
    gsmEstimateMm:
      args.gsm != null && args.density != null
        ? estimateThicknessFromGsm(args.gsm, args.density)
        : null,
    ream: args.ream
      ? calculateReamStack(
          args.ream.reams,
          args.ream.sheetsPerReam,
          args.ream.sheetMm
        )
      : null,
    consistencyOk,
    consistencyMessage,
    explanation,
  };
}

export function formatLength(mm: number, unit: 'µm' | 'mm' | 'cm' | 'in' | 'pt' | 'mil' | 'ft'): string {
  const eq = mmToSheetEquivalents(mm);
  const stack = mmToStackEquivalents(mm);
  switch (unit) {
    case 'µm':
      return `${roundN(eq.µm, 4)} µm`;
    case 'mm':
      return `${roundN(eq.mm, 6)} mm`;
    case 'cm':
      return `${roundN(eq.cm, 6)} cm`;
    case 'in':
      return `${roundN(eq.in, 6)} in`;
    case 'pt':
      return `${roundN(eq.pt, 4)} pt`;
    case 'mil':
      return `${roundN(eq.mil, 4)} mil`;
    case 'ft':
      return `${roundN(stack.ft, 6)} ft`;
  }
}

export function formatResultSummary(
  result: PaperThicknessResult,
  pageUrl: string
): string {
  return [
    'Omega Calculators',
    'Paper Thickness Calculator',
    '',
    result.stackMm != null
      ? `Stack Thickness: ${roundN(result.stackMm, 6)} mm`
      : null,
    result.sheets != null ? `Paper Sheets: ${roundN(result.sheets, 4)}` : null,
    result.sheetMm != null
      ? `Sheet Thickness: ${roundN(result.sheetMm, 6)} mm`
      : null,
    result.caliperPt != null
      ? `Paper Caliper: ${roundN(result.caliperPt, 4)} pt`
      : null,
    '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
