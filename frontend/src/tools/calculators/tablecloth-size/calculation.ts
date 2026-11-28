/**
 * Tablecloth sizing — pure functions, mm base.
 * Rect/square/oval: L_c = L_t + 2D, W_c = W_t + 2D
 * Round: D_c = D_t + 2H
 * Floor drop: D = H − C
 * Oval area uses ellipse formula; drop is a practical bounding approximation.
 */

import type {
  DropStyle,
  LengthUnit,
  TableShape,
  TableclothResult,
} from './types';
import { DROP_PRESETS_MM, DROP_STYLE_LABELS, SHAPE_LABELS } from './types';

export const MM_PER_CM = 10;
export const MM_PER_METER = 1000;
export const MM_PER_INCH = 25.4;
export const MM_PER_FOOT = 304.8;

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

export function convertAreaMm2ToUnit(
  areaMm2: number,
  unit: LengthUnit,
): number {
  const factor = convertMmToLength(1, unit);
  return areaMm2 * factor * factor;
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

export function formatArea(areaMm2: number, unit: LengthUnit): string {
  const a = convertAreaMm2ToUnit(areaMm2, unit);
  const digits = unit === 'm' ? 4 : unit === 'ft' || unit === 'in' ? 2 : 0;
  return `${fmt(a, digits)} ${unit}²`;
}

export function calculateFloorLengthDrop(
  heightMm: number,
  clearanceMm: number,
): number {
  return heightMm - clearanceMm;
}

export function resolveDropMm(args: {
  dropStyle: DropStyle;
  customDropMm: number | null;
  heightMm: number | null;
  floorClearanceMm: number;
}): number | null {
  const { dropStyle, customDropMm, heightMm, floorClearanceMm } = args;
  if (dropStyle === 'short' || dropStyle === 'standard' || dropStyle === 'formal') {
    return DROP_PRESETS_MM[dropStyle];
  }
  if (dropStyle === 'custom') {
    return customDropMm;
  }
  // floor-length
  if (heightMm == null || heightMm <= 0) return null;
  return calculateFloorLengthDrop(heightMm, Math.max(0, floorClearanceMm));
}

export function calculateRectangularTablecloth(
  lengthMm: number,
  widthMm: number,
  dropMm: number,
): { lengthMm: number; widthMm: number; areaMm2: number } {
  const finishedLengthMm = lengthMm + 2 * dropMm;
  const finishedWidthMm = widthMm + 2 * dropMm;
  return {
    lengthMm: finishedLengthMm,
    widthMm: finishedWidthMm,
    areaMm2: finishedLengthMm * finishedWidthMm,
  };
}

export function calculateSquareTablecloth(
  sideMm: number,
  dropMm: number,
): { sideMm: number; areaMm2: number } {
  const finished = sideMm + 2 * dropMm;
  return { sideMm: finished, areaMm2: finished * finished };
}

export function calculateRoundTablecloth(
  diameterMm: number,
  dropMm: number,
): { diameterMm: number; areaMm2: number } {
  const finished = diameterMm + 2 * dropMm;
  const r = finished / 2;
  return { diameterMm: finished, areaMm2: Math.PI * r * r };
}

export function calculateOvalTablecloth(
  lengthMm: number,
  widthMm: number,
  dropMm: number,
): { lengthMm: number; widthMm: number; areaMm2: number } {
  const finishedLengthMm = lengthMm + 2 * dropMm;
  const finishedWidthMm = widthMm + 2 * dropMm;
  // Ellipse area of finished bounding axes (practical sizing approx).
  const areaMm2 =
    (Math.PI * finishedLengthMm * finishedWidthMm) / 4;
  return {
    lengthMm: finishedLengthMm,
    widthMm: finishedWidthMm,
    areaMm2,
  };
}

export function calculateCutDimensions(
  finishedMm: number,
  hemAllowanceMm: number,
): number {
  return finishedMm + 2 * Math.max(0, hemAllowanceMm);
}

/**
 * Fabric length along bolt when cut width fits fabric width.
 * With shrinkage s%: buyLength = cutLength / (1 − s/100).
 */
export function calculateFabricRequirements(args: {
  cutLengthMm: number;
  cutWidthMm: number;
  fabricWidthMm: number;
  shrinkagePercent: number;
}): { fabricLengthRequiredMm: number; fits: boolean } {
  const { cutLengthMm, cutWidthMm, fabricWidthMm, shrinkagePercent } = args;
  const s = Math.max(0, Math.min(50, shrinkagePercent));
  const factor = 1 - s / 100;
  if (fabricWidthMm <= 0 || factor <= 0) {
    return { fabricLengthRequiredMm: 0, fits: false };
  }
  if (cutWidthMm <= fabricWidthMm + 1e-9) {
    return {
      fabricLengthRequiredMm: cutLengthMm / factor,
      fits: true,
    };
  }
  if (cutLengthMm <= fabricWidthMm + 1e-9) {
    // Rotate piece 90° on the bolt
    return {
      fabricLengthRequiredMm: cutWidthMm / factor,
      fits: true,
    };
  }
  return { fabricLengthRequiredMm: 0, fits: false };
}

export function calculateTablecloth(args: {
  shape: TableShape;
  dropStyle: DropStyle;
  dropMm: number;
  lengthMm: number | null;
  widthMm: number | null;
  diameterMm: number | null;
  heightMm: number | null;
  floorClearanceMm: number | null;
  hemAllowanceMm: number | null;
  fabricWidthMm: number | null;
  shrinkagePercent: number;
  showFabric: boolean;
}): TableclothResult {
  const {
    shape,
    dropStyle,
    dropMm,
    lengthMm,
    widthMm,
    diameterMm,
    heightMm,
    floorClearanceMm,
    hemAllowanceMm,
    fabricWidthMm,
    shrinkagePercent,
    showFabric,
  } = args;

  const warnings: string[] = [];
  const formulaSteps: string[] = [
    `Shape: ${SHAPE_LABELS[shape]}`,
    `Drop style: ${DROP_STYLE_LABELS[dropStyle]}`,
    `Drop D = ${fmt(dropMm, 1)} mm`,
  ];

  let finishedLengthMm: number | null = null;
  let finishedWidthMm: number | null = null;
  let finishedDiameterMm: number | null = null;
  let finishedAreaMm2 = 0;
  let sizeLabel = '—';

  if (shape === 'rectangle' && lengthMm != null && widthMm != null) {
    const r = calculateRectangularTablecloth(lengthMm, widthMm, dropMm);
    finishedLengthMm = r.lengthMm;
    finishedWidthMm = r.widthMm;
    finishedAreaMm2 = r.areaMm2;
    sizeLabel = `${fmt(r.lengthMm, 1)} × ${fmt(r.widthMm, 1)} mm`;
    formulaSteps.push(
      `L_c = L_t + 2D = ${fmt(lengthMm, 1)} + 2×${fmt(dropMm, 1)} = ${fmt(r.lengthMm, 1)} mm`,
    );
    formulaSteps.push(
      `W_c = W_t + 2D = ${fmt(widthMm, 1)} + 2×${fmt(dropMm, 1)} = ${fmt(r.widthMm, 1)} mm`,
    );
  } else if (shape === 'square' && lengthMm != null) {
    const r = calculateSquareTablecloth(lengthMm, dropMm);
    finishedLengthMm = r.sideMm;
    finishedWidthMm = r.sideMm;
    finishedAreaMm2 = r.areaMm2;
    sizeLabel = `${fmt(r.sideMm, 1)} × ${fmt(r.sideMm, 1)} mm`;
    formulaSteps.push(
      `S_c = S_t + 2D = ${fmt(lengthMm, 1)} + 2×${fmt(dropMm, 1)} = ${fmt(r.sideMm, 1)} mm`,
    );
  } else if (shape === 'round' && diameterMm != null) {
    const r = calculateRoundTablecloth(diameterMm, dropMm);
    finishedDiameterMm = r.diameterMm;
    finishedAreaMm2 = r.areaMm2;
    sizeLabel = `${fmt(r.diameterMm, 1)} mm diameter`;
    formulaSteps.push(
      `D_c = D_t + 2D = ${fmt(diameterMm, 1)} + 2×${fmt(dropMm, 1)} = ${fmt(r.diameterMm, 1)} mm`,
    );
  } else if (shape === 'oval' && lengthMm != null && widthMm != null) {
    const r = calculateOvalTablecloth(lengthMm, widthMm, dropMm);
    finishedLengthMm = r.lengthMm;
    finishedWidthMm = r.widthMm;
    finishedAreaMm2 = r.areaMm2;
    sizeLabel = `${fmt(r.lengthMm, 1)} × ${fmt(r.widthMm, 1)} mm oval`;
    formulaSteps.push(
      `L_c = L_t + 2D = ${fmt(r.lengthMm, 1)} mm; W_c = ${fmt(r.widthMm, 1)} mm`,
    );
    formulaSteps.push('A = π·L_c·W_c/4 (ellipse of finished axes)');
    warnings.push(
      'Oval sizing adds 2D to major/minor axes — a practical bounding approximation, not a perfectly uniform perpendicular drop around the ellipse.',
    );
  }

  formulaSteps.push(`Finished area ≈ ${fmt(finishedAreaMm2, 0)} mm²`);

  let cutLengthMm: number | null = null;
  let cutWidthMm: number | null = null;
  let cutDiameterMm: number | null = null;
  let fabricLengthRequiredMm: number | null = null;
  let fabricFitsWidth: boolean | null = null;

  const hem = hemAllowanceMm ?? 0;
  if (showFabric && hem >= 0) {
    if (finishedDiameterMm != null) {
      cutDiameterMm = calculateCutDimensions(finishedDiameterMm, hem);
      // Round cloth cut as square of cut diameter for simple layout
      cutLengthMm = cutDiameterMm;
      cutWidthMm = cutDiameterMm;
      formulaSteps.push(
        `Cut diameter = D_c + 2H_a = ${fmt(cutDiameterMm, 1)} mm`,
      );
    } else if (finishedLengthMm != null && finishedWidthMm != null) {
      cutLengthMm = calculateCutDimensions(finishedLengthMm, hem);
      cutWidthMm = calculateCutDimensions(finishedWidthMm, hem);
      formulaSteps.push(
        `Cut = finished + 2H_a → ${fmt(cutLengthMm, 1)} × ${fmt(cutWidthMm, 1)} mm`,
      );
    }

    if (
      cutLengthMm != null &&
      cutWidthMm != null &&
      fabricWidthMm != null &&
      fabricWidthMm > 0
    ) {
      const fab = calculateFabricRequirements({
        cutLengthMm,
        cutWidthMm,
        fabricWidthMm,
        shrinkagePercent,
      });
      fabricFitsWidth = fab.fits;
      if (fab.fits) {
        fabricLengthRequiredMm = fab.fabricLengthRequiredMm;
        formulaSteps.push(
          `Fabric along bolt ≈ ${fmt(fab.fabricLengthRequiredMm, 1)} mm (shrink ${fmt(shrinkagePercent, 1)}%)`,
        );
      } else {
        warnings.push(
          'Cut piece does not fit the selected fabric width in either orientation — seam layout or wider fabric needed; yardage not estimated.',
        );
      }
    }
  }

  if (dropStyle === 'floor-length') {
    warnings.push(
      'Floor-length drop uses D = table height − clearance. Watch trip hazards and fabric bulk.',
    );
  }

  const explanation =
    `Finished ${SHAPE_LABELS[shape].toLowerCase()} tablecloth ${sizeLabel} with ${DROP_STYLE_LABELS[dropStyle].toLowerCase()} drop (${fmt(dropMm, 1)} mm per side).`;

  return {
    shape,
    dropMm,
    dropStyle,
    tableLengthMm: lengthMm,
    tableWidthMm: widthMm,
    tableDiameterMm: diameterMm,
    tableHeightMm: heightMm,
    floorClearanceMm,
    finishedLengthMm,
    finishedWidthMm,
    finishedDiameterMm,
    finishedAreaMm2,
    cutLengthMm,
    cutWidthMm,
    cutDiameterMm,
    fabricLengthRequiredMm,
    fabricFitsWidth,
    sizeLabel,
    explanation,
    warnings,
    formulaSteps,
  };
}
