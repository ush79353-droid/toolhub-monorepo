/**
 * Slope percentage — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  LENGTH_TO_M,
  MODEL_NOTE,
  type LengthUnit,
  type SlopeDriver,
  type SlopePercentageResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export type SlopePath =
  | 'rise-run'
  | 'angle'
  | 'percent'
  | 'rise-percent'
  | 'run-percent'
  | 'rise-angle'
  | 'run-angle';

const SNAP = 1e12;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function snap(n: number): number {
  if (!Number.isFinite(n)) return n;
  const v = Math.round(n * SNAP) / SNAP;
  return Object.is(v, -0) ? 0 : v;
}

export function formatFixed(value: number, precision = 2): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** precision;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  const normalized = Object.is(rounded, -0) ? 0 : rounded;
  return normalized.toFixed(precision);
}

/** Compact display without ugly trailing zeros. */
export function formatDisplay(value: number, maxDecimals = 6): string {
  if (!Number.isFinite(value)) return '';
  if (Object.is(value, -0) || value === 0) return '0';
  const rounded = snap(value);
  const fixed = rounded.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, '') || '0';
}

export function toMeters(value: number, unit: LengthUnit): number {
  return value * LENGTH_TO_M[unit];
}

export function fromMeters(meters: number, unit: LengthUnit): number {
  return meters / LENGTH_TO_M[unit];
}

export function calculateSlopePercentage(rise: number, run: number): number | null {
  if (!Number.isFinite(rise) || !Number.isFinite(run) || run === 0) return null;
  const v = (rise / run) * 100;
  return Number.isFinite(v) ? snap(v) : null;
}

export function calculateSlopeAngleDegrees(
  rise: number,
  run: number,
): number | null {
  if (!Number.isFinite(rise) || !Number.isFinite(run) || run === 0) return null;
  const v = (Math.atan(rise / run) * 180) / Math.PI;
  return Number.isFinite(v) ? snap(v) : null;
}

export function calculateSlopePercentageFromAngle(
  angleDeg: number,
): number | null {
  if (!Number.isFinite(angleDeg)) return null;
  if (Math.abs(angleDeg) >= 90) return null;
  const rad = (angleDeg * Math.PI) / 180;
  const v = Math.tan(rad) * 100;
  return Number.isFinite(v) ? snap(v) : null;
}

export function calculateAngleFromSlopePercent(
  percent: number,
): number | null {
  if (!Number.isFinite(percent)) return null;
  const v = (Math.atan(percent / 100) * 180) / Math.PI;
  return Number.isFinite(v) ? snap(v) : null;
}

export function calculateRiseFromSlope(
  percent: number,
  run: number,
): number | null {
  if (!Number.isFinite(percent) || !Number.isFinite(run)) return null;
  const v = (percent * run) / 100;
  return Number.isFinite(v) ? snap(v) : null;
}

export function calculateRunFromSlope(
  rise: number,
  percent: number,
): number | null {
  if (!Number.isFinite(rise) || !Number.isFinite(percent) || percent === 0) {
    return null;
  }
  const v = (rise * 100) / percent;
  return Number.isFinite(v) ? snap(v) : null;
}

export function formatSlopeRatio(rise: number, run: number): string {
  if (!Number.isFinite(rise) || !Number.isFinite(run)) return '—';
  if (rise === 0) return '0 : 1';
  const n = Math.abs(run / rise);
  if (!Number.isFinite(n)) return '—';
  return `1 : ${formatFixed(n, 2)}`;
}

export function pickSlopePath(args: {
  hasRise: boolean;
  hasRun: boolean;
  hasAngle: boolean;
  hasPercent: boolean;
  lastEdited: SlopeDriver;
}): SlopePath | null {
  const { hasRise, hasRun, hasAngle, hasPercent, lastEdited } = args;

  if (lastEdited === 'angle' && hasAngle) {
    if (hasRise) return 'rise-angle';
    if (hasRun) return 'run-angle';
    return 'angle';
  }
  if (lastEdited === 'percent' && hasPercent) {
    if (hasRise) return 'rise-percent';
    if (hasRun) return 'run-percent';
    return 'percent';
  }
  if ((lastEdited === 'rise' || lastEdited === 'run') && hasRise && hasRun) {
    return 'rise-run';
  }
  if (lastEdited === 'rise' && hasRise && hasPercent) return 'rise-percent';
  if (lastEdited === 'rise' && hasRise && hasAngle) return 'rise-angle';
  if (lastEdited === 'run' && hasRun && hasPercent) return 'run-percent';
  if (lastEdited === 'run' && hasRun && hasAngle) return 'run-angle';

  if (hasRise && hasRun) return 'rise-run';
  if (hasAngle && hasRise) return 'rise-angle';
  if (hasAngle && hasRun) return 'run-angle';
  if (hasPercent && hasRise) return 'rise-percent';
  if (hasPercent && hasRun) return 'run-percent';
  if (hasAngle) return 'angle';
  if (hasPercent) return 'percent';
  return null;
}

export function buildSlopePercentageResult(args: {
  riseM: number | null;
  runM: number | null;
  angleDeg: number | null;
  percent: number | null;
  riseUnit: LengthUnit;
  runUnit: LengthUnit;
  path: SlopePath;
}): SlopePercentageResult | null {
  const { riseUnit, runUnit, path } = args;
  let riseM = args.riseM;
  let runM = args.runM;
  let angleDeg = args.angleDeg;
  let percent = args.percent;

  if (path === 'rise-run') {
    if (riseM == null || runM == null || runM === 0) return null;
    percent = calculateSlopePercentage(riseM, runM);
    angleDeg = calculateSlopeAngleDegrees(riseM, runM);
  } else if (path === 'angle') {
    if (angleDeg == null) return null;
    percent = calculateSlopePercentageFromAngle(angleDeg);
  } else if (path === 'percent') {
    if (percent == null) return null;
    angleDeg = calculateAngleFromSlopePercent(percent);
  } else if (path === 'rise-percent') {
    if (riseM == null || percent == null || percent === 0) return null;
    runM = calculateRunFromSlope(riseM, percent);
    angleDeg = calculateAngleFromSlopePercent(percent);
  } else if (path === 'run-percent') {
    if (runM == null || percent == null) return null;
    riseM = calculateRiseFromSlope(percent, runM);
    angleDeg = calculateAngleFromSlopePercent(percent);
  } else if (path === 'rise-angle') {
    if (riseM == null || angleDeg == null) return null;
    percent = calculateSlopePercentageFromAngle(angleDeg);
    if (percent == null || percent === 0) return null;
    const rad = (angleDeg * Math.PI) / 180;
    const t = Math.tan(rad);
    if (!Number.isFinite(t) || t === 0) return null;
    runM = snap(riseM / t);
  } else if (path === 'run-angle') {
    if (runM == null || angleDeg == null) return null;
    percent = calculateSlopePercentageFromAngle(angleDeg);
    if (percent == null) return null;
    const rad = (angleDeg * Math.PI) / 180;
    const t = Math.tan(rad);
    if (!Number.isFinite(t)) return null;
    riseM = snap(runM * t);
  }

  if (percent == null || angleDeg == null || !Number.isFinite(percent) || !Number.isFinite(angleDeg)) {
    return null;
  }

  // Reference rise/run for ratio when only angle/% known
  let riseDisp: number;
  let runDisp: number;
  if (riseM != null && runM != null) {
    riseDisp = fromMeters(riseM, riseUnit);
    runDisp = fromMeters(runM, runUnit);
  } else {
    // Unitless ratio: rise = % , run = 100 (same abstract unit)
    riseDisp = percent;
    runDisp = 100;
  }

  const ratio =
    riseM != null && runM != null
      ? formatSlopeRatio(riseM, runM)
      : formatSlopeRatio(percent, 100);

  const fRise = formatDisplay(riseDisp);
  const fRun = formatDisplay(runDisp);
  const fAngle = formatFixed(angleDeg, 2);
  const fPct = formatFixed(percent, 2);

  const derived: SlopePercentageResult['derived'] = {
    angle: fAngle,
    percent: fPct,
  };
  if (riseM != null) derived.rise = fRise;
  if (runM != null) derived.run = fRun;

  const hasLengths = riseM != null && runM != null;

  return {
    rise: riseDisp,
    run: runDisp,
    riseUnit,
    runUnit,
    angleDeg,
    slopePercent: percent,
    slopeRatio: ratio,
    formattedRise: fRise,
    formattedRun: fRun,
    formattedAngle: fAngle,
    formattedPercent: fPct,
    path,
    secondaryLines: [
      hasLengths
        ? `Rise: ${fRise} ${riseUnit}`
        : `Rise/run ratio (reference): ${ratio}`,
      hasLengths ? `Run: ${fRun} ${runUnit}` : `Slope ratio: ${ratio}`,
      `Angle: ${fAngle}°`,
      `Slope percentage: ${fPct}%`,
      `Slope ratio: ${ratio}`,
    ],
    steps:
      path === 'rise-run' && hasLengths
        ? [
            `Step 1: Slope % = (${fRise} ${riseUnit} ÷ ${fRun} ${runUnit}) × 100 = ${fPct}%`,
            `Step 2: θ = arctan(rise ÷ run) = ${fAngle}°`,
            `Step 3: Ratio = ${ratio}`,
          ]
        : path === 'angle' || path === 'rise-angle' || path === 'run-angle'
          ? [
              `Step 1: Slope % = tan(${fAngle}°) × 100 = ${fPct}%`,
              `Step 2: Ratio = ${ratio}`,
              ...(hasLengths
                ? [`Step 3: Rise ${fRise} ${riseUnit}, run ${fRun} ${runUnit}`]
                : []),
            ]
          : [
              `Step 1: θ = arctan(${fPct} / 100) = ${fAngle}°`,
              `Step 2: Ratio = ${ratio}`,
              ...(hasLengths
                ? [`Step 3: Rise ${fRise} ${riseUnit}, run ${fRun} ${runUnit}`]
                : []),
            ],
    explanation: hasLengths
      ? `Slope ${fPct}% (${fAngle}°) for rise ${fRise} ${riseUnit} over run ${fRun} ${runUnit} (${ratio}).`
      : `Slope ${fPct}% corresponds to ${fAngle}° (${ratio}).`,
    derived,
  };
}

export function formatResultSummary(
  result: SlopePercentageResult,
  pageUrl: string,
): string {
  return [
    `Slope percentage: ${result.formattedPercent}%`,
    `Angle: ${result.formattedAngle}°`,
    `Slope ratio: ${result.slopeRatio}`,
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
