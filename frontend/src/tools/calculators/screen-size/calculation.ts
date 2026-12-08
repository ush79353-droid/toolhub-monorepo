/**
 * Screen Size Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  ASPECT_PRESETS,
  CM_PER_INCH,
  CURVATURE_PRESETS,
  MM_PER_INCH,
  type AreaUnit,
  type AspectPresetId,
  type CalcMode,
  type CurvaturePresetId,
  type LengthUnit,
  type ScreenSizeResult,
  type ScreenType,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function inchesToCm(inches: number): number {
  return clean(inches * CM_PER_INCH);
}

export function cmToInches(cm: number): number {
  return clean(cm / CM_PER_INCH);
}

export function inchesToMm(inches: number): number {
  return clean(inches * MM_PER_INCH);
}

export function mmToInches(mm: number): number {
  return clean(mm / MM_PER_INCH);
}

export function toInches(value: number, unit: LengthUnit): number {
  if (!(value > 0)) return NaN;
  if (unit === 'in') return value;
  if (unit === 'cm') return cmToInches(value);
  return mmToInches(value);
}

export function fromInches(inches: number, unit: LengthUnit): number {
  if (!Number.isFinite(inches)) return NaN;
  if (unit === 'in') return inches;
  if (unit === 'cm') return inchesToCm(inches);
  return inchesToMm(inches);
}

export function areaFromIn2(areaIn2: number, unit: AreaUnit): number {
  if (!(areaIn2 > 0)) return NaN;
  if (unit === 'in2') return areaIn2;
  if (unit === 'cm2') return clean(areaIn2 * CM_PER_INCH * CM_PER_INCH);
  return clean(areaIn2 * MM_PER_INCH * MM_PER_INCH);
}

export function formatNumberForInput(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return '';
  return String(Number(n.toFixed(digits)));
}

export function resolveAspect(
  preset: AspectPresetId,
  customA: number | null,
  customB: number | null,
): { a: number; b: number; label: string; use: string } | null {
  if (preset === 'custom') {
    if (customA == null || customB == null || !(customA > 0) || !(customB > 0)) {
      return null;
    }
    return {
      a: customA,
      b: customB,
      label: `${customA}:${customB}`,
      use: 'Custom',
    };
  }
  const found = ASPECT_PRESETS.find((p) => p.id === preset);
  if (!found) return null;
  return {
    a: found.a,
    b: found.b,
    label: `${found.a}:${found.b}`,
    use: found.use,
  };
}

export function resolveCurvatureRadiusMm(
  preset: CurvaturePresetId,
  customMm: number | null,
): number | null {
  if (preset === 'custom') {
    if (customMm == null || !(customMm > 0)) return null;
    return customMm;
  }
  const found = CURVATURE_PRESETS.find((p) => p.id === preset);
  return found?.radiusMm ?? null;
}

/** W = D × a / √(a² + b²) */
export function screenWidthFromDiagonal(
  diagonal: number,
  a: number,
  b: number,
): number {
  if (!(diagonal > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((diagonal * a) / Math.sqrt(a * a + b * b));
}

/** H = D × b / √(a² + b²) */
export function screenHeightFromDiagonal(
  diagonal: number,
  a: number,
  b: number,
): number {
  if (!(diagonal > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((diagonal * b) / Math.sqrt(a * a + b * b));
}

export function screenDiagonal(width: number, height: number): number {
  if (!(width > 0) || !(height > 0)) return NaN;
  return clean(Math.sqrt(width * width + height * height));
}

export function screenArea(width: number, height: number): number {
  if (!(width > 0) || !(height > 0)) return NaN;
  return clean(width * height);
}

export function widthFromHeight(height: number, a: number, b: number): number {
  if (!(height > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((height * a) / b);
}

export function heightFromWidth(width: number, a: number, b: number): number {
  if (!(width > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((width * b) / a);
}

/** Height from diagonal and known width: H = √(D² − W²) */
export function heightFromDiagonalAndWidth(
  diagonal: number,
  width: number,
): number {
  if (!(diagonal > 0) || !(width > 0) || width >= diagonal) return NaN;
  return clean(Math.sqrt(diagonal * diagonal - width * width));
}

export function widthFromDiagonalAndHeight(
  diagonal: number,
  height: number,
): number {
  if (!(diagonal > 0) || !(height > 0) || height >= diagonal) return NaN;
  return clean(Math.sqrt(diagonal * diagonal - height * height));
}

/**
 * Central angle (radians) for chord C on circle radius R:
 * θ = 2 arcsin(C / (2R))
 */
export function centralAngleRad(chord: number, radius: number): number {
  if (!(chord > 0) || !(radius > 0) || chord > 2 * radius) return NaN;
  return clean(2 * Math.asin(chord / (2 * radius)));
}

/** C = 2 R sin(θ/2) */
export function chordLength(radius: number, thetaRad: number): number {
  if (!(radius > 0) || !(thetaRad > 0) || !(thetaRad < Math.PI * 2)) return NaN;
  return clean(2 * radius * Math.sin(thetaRad / 2));
}

/** L = R θ */
export function arcLength(radius: number, thetaRad: number): number {
  if (!(radius > 0) || !(thetaRad > 0)) return NaN;
  return clean(radius * thetaRad);
}

/** S = R − √(R² − (C/2)²) */
export function sagitta(radius: number, chord: number): number {
  if (!(radius > 0) || !(chord > 0) || chord > 2 * radius) return NaN;
  const half = chord / 2;
  const under = radius * radius - half * half;
  if (!(under >= 0)) return NaN;
  return clean(radius - Math.sqrt(under));
}

export function formatMeasure(value: number, unit: string, digits = 2): string {
  if (!Number.isFinite(value)) return '—';
  return `${value.toFixed(digits)} ${unit}`;
}

export function formatResultSummary(
  result: ScreenSizeResult,
  pageUrl: string,
): string {
  const lines = [
    `${result.aspectLabel} ${result.screenType} screen`,
    `Diagonal ${formatMeasure(result.diagonalIn, 'in')}`,
    `W×H ${formatMeasure(result.widthIn, 'in')} × ${formatMeasure(result.heightIn, 'in')}`,
    `Area ${formatMeasure(result.areaIn2, 'in²')}`,
  ];
  if (result.sagittaIn != null) {
    lines.push(
      `Curvature R=${result.curvatureRadiusMm} mm · sagitta ${formatMeasure(result.sagittaIn, 'in')}`,
    );
  }
  lines.push(pageUrl);
  return lines.join('\n');
}

export function buildScreenSizeResult(args: {
  aspectA: number;
  aspectB: number;
  aspectLabel: string;
  aspectUse: string;
  screenType: ScreenType;
  mode: CalcMode;
  diagonalIn: number;
  widthIn: number;
  heightIn: number;
  curvatureRadiusMm: number | null;
}): ScreenSizeResult {
  const {
    aspectA,
    aspectB,
    aspectLabel,
    aspectUse,
    screenType,
    mode,
    diagonalIn,
    widthIn,
    heightIn,
    curvatureRadiusMm,
  } = args;

  const areaIn2 = screenArea(widthIn, heightIn);
  const diagonalCm = inchesToCm(diagonalIn);
  const widthCm = inchesToCm(widthIn);
  const heightCm = inchesToCm(heightIn);
  const areaCm2 = areaFromIn2(areaIn2, 'cm2');
  const diagonalMm = inchesToMm(diagonalIn);
  const widthMm = inchesToMm(widthIn);
  const heightMm = inchesToMm(heightIn);
  const areaMm2 = areaFromIn2(areaIn2, 'mm2');

  let chordIn: number | null = null;
  let arcIn: number | null = null;
  let sagittaIn: number | null = null;
  let centralAngleDeg: number | null = null;

  if (
    screenType === 'curved' &&
    curvatureRadiusMm != null &&
    curvatureRadiusMm > 0
  ) {
    const rIn = mmToInches(curvatureRadiusMm);
    const chord = widthIn; // viewing chord ≈ rectangular width
    const theta = centralAngleRad(chord, rIn);
    if (Number.isFinite(theta)) {
      chordIn = chord;
      arcIn = arcLength(rIn, theta);
      sagittaIn = sagitta(rIn, chord);
      centralAngleDeg = clean((theta * 180) / Math.PI);
    }
  }

  const summaryText = `${diagonalIn.toFixed(1)}" ${aspectLabel} · ${widthIn.toFixed(2)}×${heightIn.toFixed(2)} in · ${areaIn2.toFixed(1)} in²`;

  const explanation = `D=${diagonalIn.toFixed(4)} in, W=${widthIn.toFixed(4)} in, H=${heightIn.toFixed(4)} in (${aspectLabel}). Area=${areaIn2.toFixed(4)} in².${
    sagittaIn != null
      ? ` Curved R=${curvatureRadiusMm} mm → sagitta ${sagittaIn.toFixed(4)} in, arc ${arcIn?.toFixed(4)} in.`
      : ''
  }`;

  return {
    aspectA,
    aspectB,
    aspectLabel,
    aspectUse,
    screenType,
    mode,
    diagonalIn,
    widthIn,
    heightIn,
    areaIn2,
    diagonalCm,
    widthCm,
    heightCm,
    areaCm2,
    diagonalMm,
    widthMm,
    heightMm,
    areaMm2,
    curvatureRadiusMm:
      screenType === 'curved' ? curvatureRadiusMm : null,
    chordIn,
    arcIn,
    sagittaIn,
    centralAngleDeg,
    summaryText,
    explanation,
  };
}
