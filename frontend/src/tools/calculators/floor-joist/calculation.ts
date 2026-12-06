/**
 * Floor joist cost + deflection-limited span.
 *
 * Cost: n = ceil(1 + (L_perp − w)/s); end joists = 2.
 * Joists span floor length; spaced across width (prompt).
 *
 * Span: I = w h³/12; u = P × s; δ = L/N = 5 u L⁴/(384 E I)
 * → L = ∛(384 E I / (5 N u))
 *
 * E from AWC Design Values for Joists and Rafters (2021) as tabulated by Omni.
 */

import type {
  DeflectionLimit,
  FloorJoistCostResult,
  FloorJoistSpanResult,
  LumberGrade,
  NominalJoist,
  WoodSpeciesId,
} from './types';

export const SOURCE_NOTE_COST =
  'Joist count n = ceil(1 + (perpendicular floor dim − thickness)/spacing); two end joists.';

export const SOURCE_NOTE_SPAN =
  'Deflection-limited span from δ=L/N and δ=5uL⁴/(384EI). E from AWC 2021 Design Values (via Omni table).';

export const DISCLAIMER =
  'Estimate only — not engineered approval. Real joist design needs loads, species, grade, supports, and local code review.';

/** Actual cm for common nominal sizes (surfacing-dry). */
export const NOMINAL_ACTUAL_CM: Record<
  Exclude<NominalJoist, 'custom'>,
  { thicknessCm: number; heightCm: number }
> = {
  '2x4': { thicknessCm: 3.81, heightCm: 8.89 },
  '2x6': { thicknessCm: 3.81, heightCm: 13.97 },
  '2x8': { thicknessCm: 3.81, heightCm: 18.415 },
  '2x10': { thicknessCm: 3.81, heightCm: 23.495 },
  '2x12': { thicknessCm: 3.81, heightCm: 28.575 },
};

/** E × 10⁶ psi — AWC 2021 values as published on Omni Floor Joist. */
export const E_TABLE: Record<
  Exclude<WoodSpeciesId, 'custom'>,
  Record<LumberGrade, number>
> = {
  'douglas-fir-larch': {
    select: 1.9,
    no1: 1.7,
    no2: 1.6,
    no3: 1.4,
    stud: 1.4,
    construction: 1.5,
    standard: 1.4,
    utility: 1.3,
  },
  'hem-fir': {
    select: 1.6,
    no1: 1.5,
    no2: 1.5,
    no3: 1.3,
    stud: 1.2,
    construction: 1.3,
    standard: 1.2,
    utility: 1.1,
  },
  'southern-pine': {
    select: 1.8,
    no1: 1.6,
    no2: 1.4,
    no3: 1.3,
    stud: 1.3,
    construction: 1.4,
    standard: 1.2,
    utility: 1.2,
  },
  'spruce-pine-fir': {
    select: 1.5,
    no1: 1.4,
    no2: 1.4,
    no3: 1.2,
    stud: 1.2,
    construction: 1.3,
    standard: 1.2,
    utility: 1.1,
  },
};

const CM_PER_IN = 2.54;
const M_PER_FT = 0.3048;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function joistQuantity(
  perpDim: number,
  thickness: number,
  spacing: number,
): number {
  if (!(perpDim > 0) || !(thickness > 0) || !(spacing > 0)) {
    throw new Error('Dimensions and spacing must be positive');
  }
  if (spacing < thickness) {
    throw new Error('Spacing must be at least the joist thickness');
  }
  return Math.ceil(1 + (perpDim - thickness) / spacing);
}

export function calculateFloorJoistCost(input: {
  lengthM: number;
  widthM: number;
  thicknessCm: number;
  spacingCm: number;
  priceFloor: number;
  priceEnd: number;
  wastePct: number;
}): FloorJoistCostResult {
  const thicknessM = input.thicknessCm / 100;
  const spacingM = input.spacingCm / 100;
  const qty = joistQuantity(input.widthM, thicknessM, spacingM);
  const endQty = 2;
  const purchaseJoists = Math.ceil(qty * (1 + input.wastePct / 100));
  const purchaseEnds = Math.ceil(endQty * (1 + input.wastePct / 100));
  const totalCost =
    purchaseJoists * input.priceFloor + purchaseEnds * input.priceEnd;

  return {
    kind: 'cost',
    joistLengthM: round(input.lengthM, 4),
    joistQty: qty,
    endJoistLengthM: round(input.widthM, 4),
    endJoistQty: endQty,
    purchaseJoists,
    purchaseEnds,
    totalCost: round(totalCost, 2),
    interpretation: `${qty} floor joists × ${round(input.lengthM, 3)} m; ${endQty} end joists × ${round(input.widthM, 3)} m; purchase ${purchaseJoists}+${purchaseEnds} with ${input.wastePct}% waste.`,
    sourceNote: SOURCE_NOTE_COST,
    disclaimer: DISCLAIMER,
  };
}

export function momentOfInertiaCm4(thicknessCm: number, heightCm: number): number {
  return (thicknessCm * heightCm ** 3) / 12;
}

export function resolveEPsi(
  species: WoodSpeciesId,
  grade: LumberGrade,
  customEPsi: number | null,
): number {
  if (species === 'custom') {
    if (customEPsi === null || !(customEPsi > 0)) {
      throw new Error('Enter a positive custom E (psi)');
    }
    return customEPsi;
  }
  return E_TABLE[species][grade] * 1e6;
}

export function calculateFloorJoistSpan(input: {
  thicknessCm: number;
  heightCm: number;
  spacingCm: number;
  ePsi: number;
  deflection: DeflectionLimit;
  loadPsf: number;
}): FloorJoistSpanResult {
  if (!(input.thicknessCm > 0) || !(input.heightCm > 0)) {
    throw new Error('Joist dimensions must be positive');
  }
  if (!(input.spacingCm > 0) || !(input.loadPsf > 0) || !(input.ePsi > 0)) {
    throw new Error('Spacing, load, and E must be positive');
  }

  const I_cm4 = momentOfInertiaCm4(input.thicknessCm, input.heightCm);
  const I_in4 = I_cm4 / CM_PER_IN ** 4;
  const s_in = input.spacingCm / CM_PER_IN;
  // Tributary: w (plf) = psf × spacing_ft; for L in inches use u = w/12 (lb/in).
  const w_plf = input.loadPsf * (s_in / 12);
  const u_lb_per_in = w_plf / 12;
  const N = input.deflection;
  // δ = 5uL⁴/(384EI) = L/N  →  L³ = 384EI/(5Nu) with L inches, E psi, I in⁴
  const L_in = Math.cbrt(
    (384 * input.ePsi * I_in4) / (5 * N * u_lb_per_in),
  );
  const maxSpanFt = L_in / 12;
  const maxSpanM = maxSpanFt * M_PER_FT;

  return {
    kind: 'span',
    maxSpanM: round(maxSpanM, 4),
    maxSpanFt: round(maxSpanFt, 3),
    ePsi: input.ePsi,
    iCm4: round(I_cm4, 4),
    interpretation: `Deflection-limited span ≈ ${round(maxSpanM, 3)} m (${round(maxSpanFt, 2)} ft) at L/${N}.`,
    sourceNote: SOURCE_NOTE_SPAN,
    disclaimer: DISCLAIMER,
  };
}
