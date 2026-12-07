/**
 * Magnification of a Lens — pure thin-lens engine (real-is-positive).
 * No React / HTTP / Mongo.
 */

import {
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  type ImageOrientation,
  type ImageType,
  type LengthUnit,
  type MagnificationLensResult,
  type SizeClass,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function unitToMm(value: number, unit: LengthUnit): number {
  const row = LENGTH_UNITS.find((u) => u.id === unit);
  if (!row) return NaN;
  return clean(value * row.toMm);
}

export function mmToUnit(mm: number, unit: LengthUnit): number {
  const row = LENGTH_UNITS.find((u) => u.id === unit);
  if (!row || !(row.toMm > 0)) return NaN;
  return clean(mm / row.toMm);
}

export function formatLengthMm(
  mm: number | null,
  unit: LengthUnit,
  digits = 5,
): string {
  if (mm == null || !Number.isFinite(mm)) return '—';
  const v = mmToUnit(mm, unit);
  if (!Number.isFinite(v)) return '—';
  return `${Number(v.toPrecision(digits))} ${unit}`;
}

/** v = f·u / (u − f). Rejects u = f (image at infinity). */
export function imageDistanceFromFu(f: number, u: number): number | null {
  if (!Number.isFinite(f) || !Number.isFinite(u) || f === 0) return null;
  const den = u - f;
  if (Math.abs(den) < 1e-12) return null;
  return clean((f * u) / den);
}

/** u = f·v / (v − f). */
export function objectDistanceFromFv(f: number, v: number): number | null {
  if (!Number.isFinite(f) || !Number.isFinite(v) || f === 0) return null;
  const den = v - f;
  if (Math.abs(den) < 1e-12) return null;
  return clean((f * v) / den);
}

/** m = −v / u */
export function magnificationFromDistances(v: number, u: number): number {
  if (!Number.isFinite(v) || !Number.isFinite(u) || u === 0) return NaN;
  return clean(-v / u);
}

/** m = −f / (u − f) */
export function magnificationFromFu(f: number, u: number): number | null {
  if (!Number.isFinite(f) || !Number.isFinite(u)) return null;
  const den = u - f;
  if (Math.abs(den) < 1e-12) return null;
  return clean(-f / den);
}

/** m = hi / ho (signed heights) */
export function magnificationFromHeights(hi: number, ho: number): number {
  if (!Number.isFinite(hi) || !Number.isFinite(ho) || ho === 0) return NaN;
  return clean(hi / ho);
}

export function imageHeightFromM(m: number, ho: number): number {
  if (!Number.isFinite(m) || !Number.isFinite(ho)) return NaN;
  return clean(m * ho);
}

export function objectHeightFromM(m: number, hi: number): number {
  if (!Number.isFinite(m) || !Number.isFinite(hi) || m === 0) return NaN;
  return clean(hi / m);
}

/** From m = −v/u and thin lens: v = −m·u when u known. */
export function imageDistanceFromMu(m: number, u: number): number {
  if (!Number.isFinite(m) || !Number.isFinite(u)) return NaN;
  return clean(-m * u);
}

export function classifyOrientation(m: number): ImageOrientation {
  if (!Number.isFinite(m)) return 'same-line';
  if (Math.abs(m) < 1e-12) return 'same-line';
  return m > 0 ? 'upright' : 'inverted';
}

export function classifyImageType(v: number): ImageType {
  if (!Number.isFinite(v)) return 'at-infinity';
  if (Math.abs(v) < 1e-12) return 'at-infinity';
  return v > 0 ? 'real' : 'virtual';
}

export function classifySize(m: number): SizeClass {
  const a = Math.abs(m);
  if (!Number.isFinite(a)) return 'same-size';
  if (Math.abs(a - 1) < 1e-9) return 'same-size';
  return a > 1 ? 'enlarged' : 'reduced';
}

export function buildMagnificationResult(params: {
  fMm: number;
  uMm: number;
  vMm: number;
  m: number;
  hoMm: number | null;
  hiMm: number | null;
  method: string;
  displayUnit: LengthUnit;
}): MagnificationLensResult {
  const { fMm, uMm, vMm, m, hoMm, hiMm, method, displayUnit } = params;
  const orientation = classifyOrientation(m);
  const imageType = classifyImageType(vMm);
  const sizeClass = classifySize(m);
  const magnificationAbs = Math.abs(m);

  const explanation = [
    `f=${formatLengthMm(fMm, displayUnit)}`,
    `u=${formatLengthMm(uMm, displayUnit)}`,
    `v=${formatLengthMm(vMm, displayUnit)}`,
    `m=${Number(m.toPrecision(6))}`,
    `${imageType} · ${orientation} · ${sizeClass}`,
  ].join(' · ');

  const summaryText = [
    'Magnification of a Lens Calculator',
    `Focal length: ${formatLengthMm(fMm, displayUnit)}`,
    `Object distance: ${formatLengthMm(uMm, displayUnit)}`,
    `Image distance: ${formatLengthMm(vMm, displayUnit)}`,
    `Magnification: ${Number(m.toPrecision(8))} (|m|=${Number(magnificationAbs.toPrecision(8))})`,
    `Image: ${imageType}, ${orientation}, ${sizeClass}`,
    hoMm != null ? `Object height: ${formatLengthMm(hoMm, displayUnit)}` : null,
    hiMm != null ? `Image height: ${formatLengthMm(hiMm, displayUnit)}` : null,
    `Method: ${method}`,
    SIGN_LINE,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    focalLengthMm: fMm,
    objectDistanceMm: uMm,
    imageDistanceMm: vMm,
    magnification: m,
    magnificationAbs,
    objectHeightMm: hoMm,
    imageHeightMm: hiMm,
    orientation,
    imageType,
    sizeClass,
    method,
    displayUnit,
    summaryText,
    explanation,
  };
}

const SIGN_LINE =
  'Convention: real-is-positive thin lens (m = −v/u).';

export function formatNumberForInput(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
  return String(clean(n));
}

export function formatResultSummary(
  result: MagnificationLensResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { DISCLAIMER, MODEL_NOTE, LENGTH_UNITS };
