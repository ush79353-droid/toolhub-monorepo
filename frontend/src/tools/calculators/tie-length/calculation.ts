/**
 * Tie length heuristics — pure functions, mm base.
 * Quick mode: height + collar + knot → retail category band.
 * Measurement mode: L ≈ 2·torso + neck + knot + tip (+ fabric/width nudge).
 * All numerical knot allowances are Omega heuristics, not universal constants.
 */

import type {
  CollarSize,
  EstimateMethod,
  LengthUnit,
  TieCategory,
  TieKnot,
  TieLengthResult,
  TipPosition,
} from './types';
import {
  CATEGORY_LABELS,
  CATEGORY_RANGES_MM,
  COLLAR_NECK_MM,
  KNOT_LABELS,
  TIP_LABELS,
} from './types';

export const MM_PER_CM = 10;
export const MM_PER_METER = 1000;
export const MM_PER_INCH = 25.4;
export const MM_PER_FOOT = 304.8;

/** Heuristic knot fabric consumption relative to Four-in-Hand (mm). */
export const KNOT_ALLOWANCE_MM: Record<TieKnot, number> = {
  'four-in-hand': 0,
  'half-windsor': 30,
  'full-windsor': 60,
};

export function convertLengthToMm(value: number, unit: LengthUnit): number {
  if (unit === 'mm') return value;
  if (unit === 'cm') return value * MM_PER_CM;
  if (unit === 'm') return value * MM_PER_METER;
  if (unit === 'in') return value * MM_PER_INCH;
  return value * MM_PER_FOOT;
}

export function convertMmToLength(mm: number, unit: LengthUnit): number {
  if (unit === 'mm') return mm;
  if (unit === 'cm') return mm / MM_PER_CM;
  if (unit === 'm') return mm / MM_PER_METER;
  if (unit === 'in') return mm / MM_PER_INCH;
  return mm / MM_PER_FOOT;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return convertMmToLength(convertLengthToMm(value, from), to);
}

/** Feet + leftover inches → mm. */
export function feetAndInchesToMm(feet: number, inches: number): number {
  return convertLengthToMm(feet, 'ft') + convertLengthToMm(inches, 'in');
}

export function fmt(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMeasurement(
  mm: number,
  unit: LengthUnit,
  digits = 1,
): string {
  return `${fmt(convertMmToLength(mm, unit), digits)} ${unit}`;
}

export function formatRangeMm(
  minMm: number,
  maxMm: number,
  unit: LengthUnit,
): string {
  return `${fmt(convertMmToLength(minMm, unit), 0)}–${fmt(convertMmToLength(maxMm, unit), 0)} ${unit}`;
}

export function getKnotAllowance(knot: TieKnot): number {
  return KNOT_ALLOWANCE_MM[knot];
}

export function getTipPositionAdjustment(tip: TipPosition): number {
  if (tip === 'top-buckle') return -15;
  if (tip === 'bottom-buckle') return 15;
  if (tip === 'custom') return 0; // offset applied separately
  return 0;
}

export function resolveNeckMm(
  collarSize: CollarSize,
  customNeckMm: number | null,
): number {
  if (collarSize === 'custom' && customNeckMm != null) return customNeckMm;
  if (collarSize === 'custom') return COLLAR_NECK_MM.average;
  return COLLAR_NECK_MM[collarSize];
}

/**
 * Collar bias vs average neck (~395 mm): larger necks need a bit more length.
 * Heuristic ±40 mm at extremes.
 */
export function getCollarBiasMm(neckMm: number): number {
  return Math.max(-40, Math.min(40, (neckMm - 395) * 0.5));
}

/**
 * Height → baseline category (before knot/collar nudge).
 */
export function categoryFromHeight(heightMm: number): TieCategory {
  if (heightMm < 1650) return 'shorter';
  if (heightMm < 1850) return 'standard';
  if (heightMm < 1950) return 'extra-long';
  return 'extra-extra-long';
}

const CATEGORY_ORDER: TieCategory[] = [
  'shorter',
  'standard',
  'extra-long',
  'extra-extra-long',
];

export function nudgeCategory(
  base: TieCategory,
  steps: number,
): TieCategory {
  const i = CATEGORY_ORDER.indexOf(base);
  const next = Math.max(0, Math.min(CATEGORY_ORDER.length - 1, i + steps));
  return CATEGORY_ORDER[next]!;
}

/**
 * Map a continuous score (mm-ish) into retail category.
 * Score ≈ mid of standard (1475) + height/collar/knot deltas.
 */
export function getTieCategoryFromScore(scoreMm: number): TieCategory {
  if (scoreMm < 1435) return 'shorter';
  if (scoreMm < 1525) return 'standard';
  if (scoreMm < 1625) return 'extra-long';
  return 'extra-extra-long';
}

export function getTieCategory(category: TieCategory): {
  min: number;
  max: number;
  label: string;
} {
  const r = CATEGORY_RANGES_MM[category];
  return { min: r.min, max: r.max, label: CATEGORY_LABELS[category] };
}

/**
 * Quick estimate score from height + collar + knot + tip.
 * Height mapping: 1750 mm → ~1475 (standard mid).
 */
export function estimateQuickScoreMm(args: {
  heightMm: number;
  neckMm: number;
  knot: TieKnot;
  tipPosition: TipPosition;
  tipOffsetMm: number;
}): number {
  const { heightMm, neckMm, knot, tipPosition, tipOffsetMm } = args;
  // Linear-ish map: 1600→1380, 1750→1475, 1900→1570, 2000→1650
  const heightScore = 1475 + (heightMm - 1750) * 0.65;
  const collar = getCollarBiasMm(neckMm);
  const knotA = getKnotAllowance(knot);
  const tip =
    getTipPositionAdjustment(tipPosition) +
    (tipPosition === 'custom' ? tipOffsetMm : 0);
  return heightScore + collar + knotA + tip;
}

/**
 * Measurement-based budget (documented heuristic):
 * L ≈ 2·(collar→waist) + neck + knot + tip + fabric/width nudge
 * Assumes front ≈ back path ≈ collar-to-waistband.
 */
export function calculateMeasuredTieLength(args: {
  collarToWaistMm: number;
  neckMm: number;
  knot: TieKnot;
  tipPosition: TipPosition;
  tipOffsetMm: number;
  fabricThickness: 'thin' | 'medium' | 'thick';
  tieWidthMm: number | null;
}): number {
  const {
    collarToWaistMm,
    neckMm,
    knot,
    tipPosition,
    tipOffsetMm,
    fabricThickness,
    tieWidthMm,
  } = args;
  const front = collarToWaistMm;
  const back = collarToWaistMm;
  const neck = neckMm;
  const knotA = getKnotAllowance(knot) + 80; // base knot loop/consumption heuristic
  const tip =
    getTipPositionAdjustment(tipPosition) +
    (tipPosition === 'custom' ? tipOffsetMm : 0);
  let fabric = 0;
  if (fabricThickness === 'thin') fabric = -10;
  if (fabricThickness === 'thick') fabric = 20;
  let width = 0;
  if (tieWidthMm != null) {
    // Wider ties / denser folds → slight extra (heuristic around 80 mm classic)
    width = (tieWidthMm - 80) * 0.15;
  }
  return front + back + neck + knotA + tip + fabric + width;
}

export function estimateTieLength(args: {
  heightMm: number;
  collarSize: CollarSize;
  customNeckMm: number | null;
  knot: TieKnot;
  tipPosition: TipPosition;
  tipOffsetMm: number;
  showAdvanced: boolean;
  collarToWaistMm: number | null;
  fabricThickness: 'thin' | 'medium' | 'thick';
  tieWidthMm: number | null;
}): TieLengthResult {
  const neckMm = resolveNeckMm(args.collarSize, args.customNeckMm);
  const knotAllowanceMm = getKnotAllowance(args.knot);
  const tipOffsetMm =
    args.tipPosition === 'custom' ? args.tipOffsetMm : 0;

  const warnings: string[] = [
    'Tie length depends on torso, fabric, knot construction, and preference — treat results as starting guidance.',
  ];
  const fitNotes: string[] = [
    'After tying, the tip should generally finish at the belt buckle / waistband.',
    'Adjust starting blade position to fine-tune without changing the tie.',
  ];
  const formulaSteps: string[] = [];

  let estimateMethod: EstimateMethod = 'quick';
  let measuredEstimateMm: number | null = null;
  let scoreMm: number;

  if (args.showAdvanced && args.collarToWaistMm != null && args.collarToWaistMm > 0) {
    estimateMethod = 'measurement-based';
    measuredEstimateMm = calculateMeasuredTieLength({
      collarToWaistMm: args.collarToWaistMm,
      neckMm,
      knot: args.knot,
      tipPosition: args.tipPosition,
      tipOffsetMm,
      fabricThickness: args.fabricThickness,
      tieWidthMm: args.tieWidthMm,
    });
    scoreMm = measuredEstimateMm;
    formulaSteps.push(
      'L ≈ 2·(collar→waist) + neck + knot + tip (+ fabric/width nudge)',
    );
    formulaSteps.push(
      `2×${fmt(args.collarToWaistMm, 0)} + ${fmt(neckMm, 0)} + knot≈${fmt(knotAllowanceMm + 80, 0)} + tip → ~${fmt(measuredEstimateMm, 0)} mm`,
    );
  } else {
    scoreMm = estimateQuickScoreMm({
      heightMm: args.heightMm,
      neckMm,
      knot: args.knot,
      tipPosition: args.tipPosition,
      tipOffsetMm,
    });
    formulaSteps.push(
      `Quick score from height ${fmt(args.heightMm, 0)} mm, neck ~${fmt(neckMm, 0)} mm, ${KNOT_LABELS[args.knot]}`,
    );
    formulaSteps.push(`Score ≈ ${fmt(scoreMm, 0)} mm → nearest retail band`);
  }

  // Also consider height baseline so very tall/short stay in sensible bands
  const heightCat = categoryFromHeight(args.heightMm);
  let category = getTieCategoryFromScore(scoreMm);
  // Soft blend: if measurement/score lands 2+ categories away from height, pull one step
  const hi = CATEGORY_ORDER.indexOf(heightCat);
  const ci = CATEGORY_ORDER.indexOf(category);
  if (Math.abs(hi - ci) >= 2) {
    category = nudgeCategory(heightCat, Math.sign(ci - hi));
    formulaSteps.push(
      `Blended with height band (${CATEGORY_LABELS[heightCat]}) for sanity`,
    );
  }

  if (args.knot === 'full-windsor') {
    fitNotes.push(
      'Full-Windsor usually consumes more fabric — consider the next longer retail band if the tip sits high.',
    );
  }
  if (args.knot === 'half-windsor') {
    fitNotes.push(
      'Half-Windsor is mid-size; many wearers stay on a standard tie if torso is average.',
    );
  }
  if (neckMm >= 450) {
    fitNotes.push(
      'Larger neck circumference uses more length in the collar loop.',
    );
  }

  const band = getTieCategory(category);
  const standardCompatible =
    category === 'shorter' || category === 'standard';
  const extraLongSuggested =
    category === 'extra-long' || category === 'extra-extra-long';

  if (extraLongSuggested) {
    fitNotes.push(
      'Extra-long (or longer) retail ties may fit better with taller torsos or larger knots.',
    );
  } else if (category === 'shorter') {
    fitNotes.push(
      'Shorter retail ties or careful knot choice help avoid excess blade below the belt.',
    );
  }

  const confidence =
    estimateMethod === 'measurement-based'
      ? 'Measurement-based estimate'
      : 'Quick estimate';

  const explanation = `${confidence}: ${CATEGORY_LABELS[category]} (~${formatRangeMm(band.min, band.max, 'cm')}; ~${formatRangeMm(band.min, band.max, 'in')}). Knot: ${KNOT_LABELS[args.knot]}; tip: ${TIP_LABELS[args.tipPosition]}.`;

  warnings.push(
    'Knot allowances are Omega heuristics for relative comparison — not scientifically fixed fabric consumptions.',
  );

  return {
    estimateMethod,
    category,
    recommendedMinMm: band.min,
    recommendedMaxMm: band.max,
    heightMm: args.heightMm,
    neckMm,
    knot: args.knot,
    tipPosition: args.tipPosition,
    tipOffsetMm,
    knotAllowanceMm,
    measuredEstimateMm,
    standardCompatible,
    extraLongSuggested,
    confidence,
    explanation,
    fitNotes,
    warnings,
    formulaSteps,
  };
}
