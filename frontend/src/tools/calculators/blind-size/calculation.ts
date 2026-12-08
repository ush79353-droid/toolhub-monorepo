/**
 * Blind size ordering math — pure functions, inches internal.
 * Never invent universal manufacturer deductions.
 */

import {
  ILLUSTRATIVE_READY_MADE,
  type BlindMountType,
  type BlindSizeResult,
  type BlindType,
  type BlindUnit,
  type DeductionMode,
  type RecessStatus,
  type SizingMethod,
} from './types';

export const IN_PER_CM = 1 / 2.54;
export const IN_PER_MM = 1 / 25.4;
export const CM_PER_IN = 2.54;
export const MM_PER_IN = 25.4;

const FRACTION_MAP: Record<string, number> = {
  '1/16': 1 / 16,
  '1/8': 1 / 8,
  '3/16': 3 / 16,
  '1/4': 1 / 4,
  '5/16': 5 / 16,
  '3/8': 3 / 8,
  '7/16': 7 / 16,
  '1/2': 1 / 2,
  '9/16': 9 / 16,
  '5/8': 5 / 8,
  '11/16': 11 / 16,
  '3/4': 3 / 4,
  '13/16': 13 / 16,
  '7/8': 7 / 8,
  '15/16': 15 / 16,
};

/** Parse "34 7/8", "35-1/4", "36.5", "36" → decimal inches (or unit value). */
export function parseFractionalInches(raw: string): number | null {
  // Allow "35-1/4" separators without stripping a leading minus sign.
  const cleaned = raw
    .trim()
    .replace(/,/g, '')
    .replace(/(\d)-(\d)/g, '$1 $2');
  if (cleaned === '') return null;
  if (/infinity|nan/i.test(cleaned)) return null;

  const mixed = cleaned.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixed) {
    const whole = Number(mixed[1]);
    const num = Number(mixed[2]);
    const den = Number(mixed[3]);
    if (
      !Number.isFinite(whole) ||
      !Number.isFinite(num) ||
      !Number.isFinite(den) ||
      den === 0
    ) {
      return null;
    }
    const frac = num / den;
    return whole < 0 ? whole - frac : whole + frac;
  }

  const onlyFrac = cleaned.match(/^(-?)(\d+)\s*\/\s*(\d+)$/);
  if (onlyFrac) {
    const sign = onlyFrac[1] === '-' ? -1 : 1;
    const num = Number(onlyFrac[2]);
    const den = Number(onlyFrac[3]);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    return (sign * num) / den;
  }

  const n = Number(cleaned);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatFractionalInches(valueIn: number, maxDen = 16): string {
  if (!Number.isFinite(valueIn)) return '—';
  const sign = valueIn < 0 ? '-' : '';
  const abs = Math.abs(valueIn);
  const whole = Math.floor(abs + 1e-12);
  const frac = abs - whole;
  if (frac < 1e-9) return `${sign}${whole}`;

  let bestN = 1;
  let bestD = maxDen;
  let bestErr = Infinity;
  for (let d = 1; d <= maxDen; d++) {
    const n = Math.round(frac * d);
    const err = Math.abs(frac - n / d);
    if (err < bestErr - 1e-12 || (Math.abs(err - bestErr) < 1e-12 && d < bestD)) {
      bestErr = err;
      bestN = n;
      bestD = d;
    }
  }
  if (bestN === 0) return `${sign}${whole}`;
  if (bestN === bestD) return `${sign}${whole + 1}`;
  // reduce
  const g = gcd(bestN, bestD);
  bestN /= g;
  bestD /= g;
  if (whole === 0) return `${sign}${bestN}/${bestD}`;
  return `${sign}${whole} ${bestN}/${bestD}`;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function convertBlindUnits(
  value: number,
  from: BlindUnit,
  to: BlindUnit,
): number {
  if (from === to) return value;
  const inches =
    from === 'in' ? value : from === 'cm' ? value * IN_PER_CM : value * IN_PER_MM;
  if (to === 'in') return inches;
  if (to === 'cm') return inches * CM_PER_IN;
  return inches * MM_PER_IN;
}

export function convertToInches(value: number, unit: BlindUnit): number {
  return convertBlindUnits(value, unit, 'in');
}

export function convertFromInches(inches: number, unit: BlindUnit): number {
  return convertBlindUnits(inches, 'in', unit);
}

export function fmt(n: number, digits = 3): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatBlindMeasure(inches: number, unit: BlindUnit): string {
  if (unit === 'in') {
    return `${formatFractionalInches(inches)} in (${fmt(inches, 3)} in)`;
  }
  const v = convertFromInches(inches, unit);
  return `${fmt(v, unit === 'mm' ? 1 : 2)} ${unit}`;
}

export function calculateInsideMountWidth(
  top: number,
  middle: number,
  bottom: number,
): number {
  return Math.min(top, middle, bottom);
}

export function calculateInsideMountHeight(
  left: number,
  center: number,
  right: number,
): number {
  return Math.max(left, center, right);
}

export function calculateOutsideMountWidth(
  opening: number,
  leftOverlap: number,
  rightOverlap: number,
): number {
  return opening + leftOverlap + rightOverlap;
}

export function calculateOutsideMountHeight(
  opening: number,
  topOverlap: number,
  bottomOverlap: number,
): number {
  return opening + topOverlap + bottomOverlap;
}

export function calculateWidthVariation(
  top: number,
  middle: number,
  bottom: number,
): number {
  return Math.max(top, middle, bottom) - Math.min(top, middle, bottom);
}

export function calculateHeightVariation(
  left: number,
  center: number,
  right: number,
): number {
  return Math.max(left, center, right) - Math.min(left, center, right);
}

export function calculateDiagonalDifference(d1: number, d2: number): number {
  return Math.abs(d1 - d2);
}

export function calculateManufacturedWidth(
  measuredWidth: number,
  deduction: number,
): number {
  return measuredWidth - deduction;
}

export function checkRecessDepth(
  available: number | null,
  required: number | null,
): { status: RecessStatus; note: string } {
  if (available == null && required == null) {
    return { status: null, note: '' };
  }
  if (required == null) {
    return {
      status: 'unknown',
      note: 'Cannot verify without product-required recess depth.',
    };
  }
  if (available == null) {
    return {
      status: 'unknown',
      note: 'Enter available recess depth to compare against the requirement.',
    };
  }
  if (available + 1e-9 >= required) {
    return {
      status: 'meets',
      note: 'Available recess depth meets the entered requirement.',
    };
  }
  return {
    status: 'insufficient',
    note: 'Available recess depth is less than the entered requirement.',
  };
}

export function average3(a: number, b: number, c: number): number {
  return (a + b + c) / 3;
}

export function findIllustrativeReadyMade(
  orderingWidthIn: number,
  orderingHeightIn: number,
): string | null {
  // Prefer ready-made that is >= ordering dims (never too narrow for inside).
  const fits = ILLUSTRATIVE_READY_MADE.filter(
    (s) =>
      s.widthIn + 1e-9 >= orderingWidthIn &&
      s.heightIn + 1e-9 >= orderingHeightIn,
  );
  if (fits.length === 0) return null;
  fits.sort(
    (a, b) =>
      a.widthIn * a.heightIn - b.widthIn * b.heightIn ||
      a.widthIn - b.widthIn,
  );
  return `${fits[0]!.label} (illustrative — not a stock guarantee)`;
}

export interface NumericBlindInput {
  mountType: BlindMountType;
  unit: BlindUnit;
  blindType: BlindType;
  sizingMethod: SizingMethod;
  topWidthIn: number;
  middleWidthIn: number;
  bottomWidthIn: number;
  leftHeightIn: number;
  centerHeightIn: number;
  rightHeightIn: number;
  openingWidthIn: number;
  openingHeightIn: number;
  overlapLeftIn: number;
  overlapRightIn: number;
  overlapTopIn: number;
  overlapBottomIn: number;
  deductionMode: DeductionMode;
  manualDeductionIn: number | null;
  recessDepthIn: number | null;
  requiredRecessDepthIn: number | null;
  diagonal1In: number | null;
  diagonal2In: number | null;
  manufacturerToleranceIn: number | null;
}

export function calculateBlindOrderingSize(
  input: NumericBlindInput,
): BlindSizeResult | null {
  const warnings: string[] = [];
  const formulaSteps: string[] = [];
  const { mountType, unit, blindType, sizingMethod, deductionMode } = input;

  let measuredWidthIn: number;
  let measuredHeightIn: number;
  let averageWidthIn: number;
  let averageHeightIn: number;
  let widthVariationIn: number;
  let heightVariationIn: number;
  let orderingWidthIn: number;
  let orderingHeightIn: number;
  let manufacturedWidthIn: number | null = null;
  let manualDeductionIn: number | null = null;

  if (mountType === 'inside') {
    const { topWidthIn: wt, middleWidthIn: wm, bottomWidthIn: wb } = input;
    const { leftHeightIn: hl, centerHeightIn: hc, rightHeightIn: hr } = input;
    if (!(wt > 0 && wm > 0 && wb > 0 && hl > 0 && hc > 0 && hr > 0)) return null;

    measuredWidthIn = calculateInsideMountWidth(wt, wm, wb);
    measuredHeightIn = calculateInsideMountHeight(hl, hc, hr);
    averageWidthIn = average3(wt, wm, wb);
    averageHeightIn = average3(hl, hc, hr);
    widthVariationIn = calculateWidthVariation(wt, wm, wb);
    heightVariationIn = calculateHeightVariation(hl, hc, hr);

    formulaSteps.push(
      `Wmin = min(${fmt(wt)}, ${fmt(wm)}, ${fmt(wb)}) = ${fmt(measuredWidthIn)} in.`,
    );
    formulaSteps.push(
      `Hmax = max(${fmt(hl)}, ${fmt(hc)}, ${fmt(hr)}) = ${fmt(measuredHeightIn)} in.`,
    );
    formulaSteps.push(
      `ΔW = ${fmt(widthVariationIn)} in; ΔH = ${fmt(heightVariationIn)} in.`,
    );

    orderingHeightIn = measuredHeightIn;

    if (deductionMode === 'manufacturer') {
      orderingWidthIn = measuredWidthIn;
      formulaSteps.push(
        'Manufacturer deduction mode: order the measured recess width; do not subtract a universal clearance.',
      );
      warnings.push(
        'Confirm the manufacturer’s inside-mount deduction rules before ordering. Fabric width can be narrower than the headrail.',
      );
    } else {
      if (input.manualDeductionIn == null || !(input.manualDeductionIn >= 0)) {
        return null;
      }
      if (input.manualDeductionIn >= measuredWidthIn) return null;
      manualDeductionIn = input.manualDeductionIn;
      manufacturedWidthIn = calculateManufacturedWidth(
        measuredWidthIn,
        manualDeductionIn,
      );
      orderingWidthIn = manufacturedWidthIn;
      formulaSteps.push(
        `Manufactured width = ${fmt(measuredWidthIn)} − ${fmt(manualDeductionIn)} = ${fmt(manufacturedWidthIn)} in.`,
      );
      warnings.push(
        'Manual deduction uses your entered value only — not a universal 1/8, 1/4, or 1/2 in rule.',
      );
    }

    if (widthVariationIn > 0.5) {
      warnings.push(
        'Width variation exceeds ½ in — the opening may be uneven; follow product guidance for out-of-square windows.',
      );
    }
  } else {
    const {
      openingWidthIn,
      openingHeightIn,
      overlapLeftIn,
      overlapRightIn,
      overlapTopIn,
      overlapBottomIn,
    } = input;
    if (
      !(
        openingWidthIn > 0 &&
        openingHeightIn > 0 &&
        overlapLeftIn >= 0 &&
        overlapRightIn >= 0 &&
        overlapTopIn >= 0 &&
        overlapBottomIn >= 0
      )
    ) {
      return null;
    }

    measuredWidthIn = openingWidthIn;
    measuredHeightIn = openingHeightIn;
    averageWidthIn = openingWidthIn;
    averageHeightIn = openingHeightIn;
    widthVariationIn = 0;
    heightVariationIn = 0;
    orderingWidthIn = calculateOutsideMountWidth(
      openingWidthIn,
      overlapLeftIn,
      overlapRightIn,
    );
    orderingHeightIn = calculateOutsideMountHeight(
      openingHeightIn,
      overlapTopIn,
      overlapBottomIn,
    );
    formulaSteps.push(
      `Wblind = ${fmt(openingWidthIn)} + ${fmt(overlapLeftIn)} + ${fmt(overlapRightIn)} = ${fmt(orderingWidthIn)} in.`,
    );
    formulaSteps.push(
      `Hblind = ${fmt(openingHeightIn)} + ${fmt(overlapTopIn)} + ${fmt(overlapBottomIn)} = ${fmt(orderingHeightIn)} in.`,
    );
    warnings.push(
      'Outside overlaps are preferences, not mandatory universal values. Check wall/obstruction clearances.',
    );
  }

  let diagonalDifferenceIn: number | null = null;
  if (input.diagonal1In != null && input.diagonal2In != null) {
    if (!(input.diagonal1In > 0 && input.diagonal2In > 0)) return null;
    diagonalDifferenceIn = calculateDiagonalDifference(
      input.diagonal1In,
      input.diagonal2In,
    );
    formulaSteps.push(`ΔD = |D1 − D2| = ${fmt(diagonalDifferenceIn)} in.`);
    if (
      input.manufacturerToleranceIn != null &&
      diagonalDifferenceIn > input.manufacturerToleranceIn + 1e-9
    ) {
      warnings.push(
        'Diagonal difference exceeds your entered manufacturer tolerance.',
      );
    } else {
      warnings.push(
        'Equal diagonals help assess squareness but do not prove perfect right angles for every irregular opening.',
      );
    }
  }

  const recess = checkRecessDepth(
    input.recessDepthIn,
    input.requiredRecessDepthIn,
  );

  let readyMadeMatch: string | null = null;
  if (sizingMethod === 'ready-made') {
    readyMadeMatch = findIllustrativeReadyMade(
      orderingWidthIn,
      orderingHeightIn,
    );
    warnings.push(
      'Ready-made sizes shown are illustrative comparisons only — not live inventory.',
    );
    if (!readyMadeMatch) {
      warnings.push(
        'No illustrative ready-made size is large enough; consider a custom order.',
      );
    }
  }

  warnings.push(
    `Guidance notes for ${blindType.replace(/-/g, ' ')} blinds are general — enter product-specific depths and deductions from the manufacturer.`,
  );

  // Known fraction label for common test case display
  void FRACTION_MAP;

  const explanation =
    mountType === 'inside'
      ? `Inside mount uses the smallest width (${fmt(measuredWidthIn)} in) and largest height (${fmt(measuredHeightIn)} in) from three measurements. Ordering width follows ${deductionMode === 'manufacturer' ? 'manufacturer deduction mode (order measured width)' : 'your manual manufactured-width deduction'}.`
      : `Outside mount adds left/right and top/bottom overlaps to the opening for a nominal ${fmt(orderingWidthIn)} × ${fmt(orderingHeightIn)} in ordering size.`;

  return {
    mountType,
    unit,
    blindType,
    sizingMethod,
    measuredWidthIn,
    measuredHeightIn,
    averageWidthIn,
    averageHeightIn,
    widthVariationIn,
    heightVariationIn,
    orderingWidthIn,
    orderingHeightIn,
    manufacturedWidthIn,
    deductionMode,
    manualDeductionIn,
    diagonalDifferenceIn,
    recessStatus: recess.status,
    recessNote: recess.note || null,
    readyMadeMatch,
    explanation,
    warnings,
    formulaSteps,
  };
}
