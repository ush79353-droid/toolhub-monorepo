/**
 * Bathroom mirror sizing — pure math, mm internal.
 * Guidelines only — not building/electrical code.
 */

import type {
  BathroomMirrorResult,
  DoubleMirrorShape,
  LengthUnit,
  MirrorType,
} from './types';

export const MM_PER_CM = 10;
export const MM_PER_M = 1000;
export const MM_PER_IN = 25.4;
export const MM_PER_FT = 304.8;

export function convertLengthToMm(value: number, unit: LengthUnit): number {
  if (unit === 'mm') return value;
  if (unit === 'cm') return value * MM_PER_CM;
  if (unit === 'm') return value * MM_PER_M;
  if (unit === 'in') return value * MM_PER_IN;
  return value * MM_PER_FT;
}

export function convertMmToLength(mm: number, unit: LengthUnit): number {
  if (unit === 'mm') return mm;
  if (unit === 'cm') return mm / MM_PER_CM;
  if (unit === 'm') return mm / MM_PER_M;
  if (unit === 'in') return mm / MM_PER_IN;
  return mm / MM_PER_FT;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return convertMmToLength(convertLengthToMm(value, from), to);
}

export function calculateMirrorBottomHeight(
  vanityHeightMm: number,
  vanityGapMm: number,
): number {
  return vanityHeightMm + vanityGapMm;
}

export function calculateAvailableHeight(
  ceilingHeightMm: number,
  bottomHeightMm: number,
  ceilingClearanceMm: number,
): number {
  return ceilingHeightMm - bottomHeightMm - ceilingClearanceMm;
}

export function calculateSingleMirrorWidth(
  vanityWidthMm: number,
  sideMarginMm: number,
): number {
  return vanityWidthMm - 2 * sideMarginMm;
}

export function calculateRectangularMirrorHeight(
  widthMm: number,
  preferredAspectRatio: number,
  availableHeightMm: number,
): number {
  const preferred = preferredAspectRatio * widthMm;
  return Math.min(preferred, availableHeightMm);
}

export function calculateCircularMirrorDiameter(
  vanityWidthMm: number,
  sideMarginMm: number,
  availableHeightMm: number,
): number {
  return Math.min(vanityWidthMm - 2 * sideMarginMm, availableHeightMm);
}

export function calculateDoubleMirrorWidth(
  vanityWidthMm: number,
  sideMarginMm: number,
  gapBetweenMm: number,
): number {
  return (vanityWidthMm - 2 * sideMarginMm - gapBetweenMm) / 2;
}

export function calculateDoubleCircularDiameter(
  eachWidthMm: number,
  availableHeightMm: number,
): number {
  return Math.min(eachWidthMm, availableHeightMm);
}

export function calculateMirrorTopHeight(
  bottomHeightMm: number,
  mirrorExtentMm: number,
): number {
  return bottomHeightMm + mirrorExtentMm;
}

export function calculateMirrorCenterHeight(
  bottomHeightMm: number,
  mirrorExtentMm: number,
): number {
  return bottomHeightMm + mirrorExtentMm / 2;
}

export function calculateCeilingClearance(
  ceilingHeightMm: number,
  topHeightMm: number,
): number {
  return ceilingHeightMm - topHeightMm;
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
  const d =
    unit === 'm' ? 3 : unit === 'mm' ? 0 : unit === 'in' || unit === 'ft' ? 2 : 1;
  return `${fmt(convertMmToLength(mm, unit), digits ?? d)} ${unit}`;
}

export interface NumericBathroomMirrorInput {
  mirrorType: MirrorType;
  doubleMirrorShape: DoubleMirrorShape;
  unit: LengthUnit;
  vanityWidthMm: number;
  vanityHeightMm: number;
  ceilingHeightMm: number;
  sideMarginMm: number;
  vanityGapMm: number;
  ceilingClearanceMm: number;
  preferredAspectRatio: number;
  doubleMirrorGapMm: number;
  minMirrorWidthMm: number | null;
  maxMirrorWidthMm: number | null;
  useManual: boolean;
  manualWidthMm: number | null;
  manualHeightMm: number | null;
  manualDiameterMm: number | null;
  sinkCenters: number[] | null;
}

export function calculateMirrorLayout(
  input: NumericBathroomMirrorInput,
): BathroomMirrorResult | null {
  const {
    mirrorType,
    doubleMirrorShape,
    unit,
    vanityWidthMm,
    vanityHeightMm,
    ceilingHeightMm,
    sideMarginMm,
    vanityGapMm,
    ceilingClearanceMm,
    preferredAspectRatio,
    doubleMirrorGapMm,
    minMirrorWidthMm,
    maxMirrorWidthMm,
    useManual,
    manualWidthMm,
    manualHeightMm,
    manualDiameterMm,
    sinkCenters,
  } = input;

  if (
    !(vanityWidthMm > 0) ||
    !(vanityHeightMm > 0) ||
    !(ceilingHeightMm > 0) ||
    sideMarginMm < 0 ||
    vanityGapMm < 0 ||
    ceilingClearanceMm < 0 ||
    !(preferredAspectRatio > 0)
  ) {
    return null;
  }
  if (!(ceilingHeightMm > vanityHeightMm)) return null;

  const warnings: string[] = [];
  const formulaSteps: string[] = [];

  const bottomHeightMm = calculateMirrorBottomHeight(
    vanityHeightMm,
    vanityGapMm,
  );
  const availableHeightMm = calculateAvailableHeight(
    ceilingHeightMm,
    bottomHeightMm,
    ceilingClearanceMm,
  );

  formulaSteps.push(
    `Bottom Bm = Hv + G = ${fmt(vanityHeightMm, 2)} + ${fmt(vanityGapMm, 2)} = ${fmt(bottomHeightMm, 2)} mm.`,
  );
  formulaSteps.push(
    `Available Hmax = Hc − Bm − C = ${fmt(availableHeightMm, 2)} mm.`,
  );

  if (!(availableHeightMm > 0)) {
    return null;
  }

  let mirrorCount = 1;
  let recommendedWidthMm: number | null = null;
  let recommendedHeightMm: number | null = null;
  let recommendedDiameterMm: number | null = null;
  let doubleGapOut: number | null = null;
  let totalLayoutWidthMm = 0;
  let usedManual = false;
  let doubleShapeOut: DoubleMirrorShape | null = null;

  if (mirrorType === 'rectangular') {
    let width = calculateSingleMirrorWidth(vanityWidthMm, sideMarginMm);
    formulaSteps.push(
      `Wm = Wv − 2M = ${fmt(vanityWidthMm, 2)} − 2×${fmt(sideMarginMm, 2)} = ${fmt(width, 2)} mm.`,
    );
    if (!(width > 0)) return null;

    if (useManual && manualWidthMm != null && manualHeightMm != null) {
      width = manualWidthMm;
      recommendedHeightMm = manualHeightMm;
      usedManual = true;
      formulaSteps.push('Manual rectangular dimensions override guideline.');
    } else {
      if (minMirrorWidthMm != null) width = Math.max(width, minMirrorWidthMm);
      if (maxMirrorWidthMm != null) width = Math.min(width, maxMirrorWidthMm);
      const preferred = preferredAspectRatio * width;
      recommendedHeightMm = calculateRectangularMirrorHeight(
        width,
        preferredAspectRatio,
        availableHeightMm,
      );
      formulaSteps.push(
        `H preferred = R×Wm = ${fmt(preferredAspectRatio, 2)}×${fmt(width, 2)} = ${fmt(preferred, 2)}; Hm = min(preferred, Hmax) = ${fmt(recommendedHeightMm, 2)} mm.`,
      );
    }
    recommendedWidthMm = width;
    if (!(recommendedHeightMm > 0)) return null;
    if (recommendedHeightMm > availableHeightMm + 1e-6) {
      warnings.push(
        'Manual or preferred height exceeds available vertical space.',
      );
      return null;
    }
    totalLayoutWidthMm = width + 2 * sideMarginMm;
  } else if (mirrorType === 'circular') {
    let diameter = calculateCircularMirrorDiameter(
      vanityWidthMm,
      sideMarginMm,
      availableHeightMm,
    );
    formulaSteps.push(
      `D = min(Wv−2M, Hmax) = ${fmt(diameter, 2)} mm.`,
    );
    if (useManual && manualDiameterMm != null) {
      diameter = manualDiameterMm;
      usedManual = true;
      formulaSteps.push('Manual diameter override.');
    }
    if (!(diameter > 0)) return null;
    if (diameter > availableHeightMm + 1e-6) {
      warnings.push('Diameter exceeds available vertical space.');
      return null;
    }
    if (diameter > vanityWidthMm - 2 * sideMarginMm + 1e-6) {
      warnings.push('Diameter exceeds vanity width minus side margins.');
      return null;
    }
    recommendedDiameterMm = diameter;
    recommendedWidthMm = diameter;
    recommendedHeightMm = diameter;
    totalLayoutWidthMm = diameter + 2 * sideMarginMm;
    if (vanityWidthMm - 2 * sideMarginMm > availableHeightMm) {
      warnings.push(
        'Recommended diameter is limited by available height (ceiling/gap/clearance), not vanity width.',
      );
    } else {
      warnings.push(
        'Recommended diameter is limited by vanity width minus side margins.',
      );
    }
  } else {
    // double
    mirrorCount = 2;
    doubleShapeOut = doubleMirrorShape;
    doubleGapOut = doubleMirrorGapMm;
    if (!(doubleMirrorGapMm >= 0)) return null;
    let each = calculateDoubleMirrorWidth(
      vanityWidthMm,
      sideMarginMm,
      doubleMirrorGapMm,
    );
    formulaSteps.push(
      `Each width = (Wv − 2M − Gh)/2 = ${fmt(each, 2)} mm.`,
    );
    if (!(each > 0)) return null;

    if (doubleMirrorShape === 'rectangular') {
      if (useManual && manualWidthMm != null && manualHeightMm != null) {
        each = manualWidthMm;
        recommendedHeightMm = manualHeightMm;
        usedManual = true;
      } else {
        if (minMirrorWidthMm != null) each = Math.max(each, minMirrorWidthMm);
        if (maxMirrorWidthMm != null) each = Math.min(each, maxMirrorWidthMm);
        recommendedHeightMm = calculateRectangularMirrorHeight(
          each,
          preferredAspectRatio,
          availableHeightMm,
        );
      }
      recommendedWidthMm = each;
      if (!(recommendedHeightMm! > 0)) return null;
      if (recommendedHeightMm! > availableHeightMm + 1e-6) return null;
      totalLayoutWidthMm =
        2 * each + doubleMirrorGapMm + 2 * sideMarginMm;
    } else {
      let diameter = calculateDoubleCircularDiameter(each, availableHeightMm);
      if (useManual && manualDiameterMm != null) {
        diameter = manualDiameterMm;
        usedManual = true;
      }
      if (!(diameter > 0)) return null;
      if (diameter > availableHeightMm + 1e-6) return null;
      recommendedDiameterMm = diameter;
      recommendedWidthMm = diameter;
      recommendedHeightMm = diameter;
      totalLayoutWidthMm =
        2 * diameter + doubleMirrorGapMm + 2 * sideMarginMm;
    }
    if (!sinkCenters) {
      warnings.push(
        'Double layout centers each mirror in equal halves unless sink centers are provided.',
      );
    }
  }

  const extentMm =
    mirrorType === 'circular' ||
    (mirrorType === 'double' && doubleMirrorShape === 'circular')
      ? recommendedDiameterMm!
      : recommendedHeightMm!;

  const topHeightMm = calculateMirrorTopHeight(bottomHeightMm, extentMm);
  const centerHeightMm = calculateMirrorCenterHeight(bottomHeightMm, extentMm);
  const actualCeilingClearanceMm = calculateCeilingClearance(
    ceilingHeightMm,
    topHeightMm,
  );

  if (actualCeilingClearanceMm < 0) return null;

  formulaSteps.push(
    `Top Tm = Bm + extent = ${fmt(topHeightMm, 2)} mm; actual clearance = ${fmt(actualCeilingClearanceMm, 2)} mm.`,
  );

  warnings.push(
    'Sizing recommendations are design guidelines, not mandatory building standards.',
  );

  let sizeLabel: string;
  if (mirrorType === 'circular') {
    sizeLabel = `${formatMeasurement(recommendedDiameterMm!, unit, 1)} diameter`;
  } else if (mirrorType === 'double') {
    if (doubleMirrorShape === 'circular') {
      sizeLabel = `Two × ${formatMeasurement(recommendedDiameterMm!, unit, 1)} diameter`;
    } else {
      sizeLabel = `Two × ${formatMeasurement(recommendedWidthMm!, unit, 1)} × ${formatMeasurement(recommendedHeightMm!, unit, 1)}`;
    }
  } else {
    sizeLabel = `${formatMeasurement(recommendedWidthMm!, unit, 1)} × ${formatMeasurement(recommendedHeightMm!, unit, 1)}`;
  }

  const explanation =
    mirrorType === 'circular'
      ? `Circular diameter is the lesser of vanity width minus side margins and available vertical space above the vanity gap.`
      : mirrorType === 'double'
        ? `Each of two mirrors shares the vanity after outer margins and the gap between mirrors.`
        : `Rectangular width uses vanity width minus side margins; height is preferred aspect × width, capped by available height.`;

  return {
    mirrorType,
    doubleMirrorShape: doubleShapeOut,
    mirrorCount,
    unit,
    vanityWidthMm,
    vanityHeightMm,
    ceilingHeightMm,
    sideMarginMm,
    vanityGapMm,
    desiredCeilingClearanceMm: ceilingClearanceMm,
    preferredAspectRatio,
    recommendedWidthMm,
    recommendedHeightMm,
    recommendedDiameterMm,
    availableHeightMm,
    bottomHeightMm,
    topHeightMm,
    centerHeightMm,
    actualCeilingClearanceMm,
    doubleMirrorGapMm: doubleGapOut,
    totalLayoutWidthMm,
    sizeLabel,
    explanation,
    warnings,
    formulaSteps,
    usedManual,
    sinkCenters,
  };
}
