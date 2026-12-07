/**
 * Exposure Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  REF_APERTURE,
  REF_ISO,
  REF_SHUTTER_S,
  type ExposureResult,
} from './types';

const LN2 = Math.LN2;
const LOG2_10 = Math.log2(10);

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

/** Parse "1/125", "0.008", "2" → seconds. */
export function parseShutterSeconds(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '').replace(/\s*s$/i, '');
  if (!t) return null;
  if (t.includes('/')) {
    const [a, b] = t.split('/');
    const num = Number(a);
    const den = Number(b);
    if (!(num > 0) || !(den > 0) || !Number.isFinite(num) || !Number.isFinite(den)) {
      return null;
    }
    return clean(num / den);
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return clean(n);
}

export function formatShutterSeconds(t: number): string {
  if (!Number.isFinite(t) || t <= 0) return '—';
  if (t >= 1) return `${Number(t.toPrecision(4))} s`;
  const inv = 1 / t;
  if (Math.abs(inv - Math.round(inv)) < 1e-6) return `1/${Math.round(inv)} s`;
  return `${Number(t.toPrecision(4))} s`;
}

export function formatStops(stops: number, digits = 3): string {
  if (!Number.isFinite(stops)) return '—';
  const v = Number(stops.toPrecision(digits));
  const sign = v > 0 ? '+' : '';
  return `${sign}${v} EV`;
}

/** EV₁₀₀ = log₂(N² / t) */
export function ev100(aperture: number, shutterSeconds: number): number {
  if (!(aperture > 0) || !(shutterSeconds > 0)) return NaN;
  return clean(Math.log2((aperture * aperture) / shutterSeconds));
}

/** EV = EV₁₀₀ − log₂(ISO/100) */
export function evAtIso(ev100Value: number, iso: number): number {
  if (!Number.isFinite(ev100Value) || !(iso > 0)) return NaN;
  return clean(ev100Value - Math.log2(iso / 100));
}

/** S_N = 2 · log₂(N₂ / N₁) — positive = less light than reference. */
export function apertureStops(n2: number, n1: number = REF_APERTURE): number {
  if (!(n2 > 0) || !(n1 > 0)) return NaN;
  return clean(2 * Math.log2(n2 / n1));
}

/** S_t = log₂(t₂ / t₁) — positive = more light than reference. */
export function shutterStops(
  t2: number,
  t1: number = REF_SHUTTER_S,
): number {
  if (!(t2 > 0) || !(t1 > 0)) return NaN;
  return clean(Math.log2(t2 / t1));
}

/** S_ISO = log₂(ISO₂ / ISO₁) */
export function isoStops(iso2: number, iso1: number = REF_ISO): number {
  if (!(iso2 > 0) || !(iso1 > 0)) return NaN;
  return clean(Math.log2(iso2 / iso1));
}

/** S_ND = −OD · log₂(10) = log₂(T) when T = 10^(−OD). */
export function ndStopsFromOpticalDensity(od: number): number {
  if (!Number.isFinite(od) || od < 0) return NaN;
  if (od === 0) return 0;
  return clean(-od * LOG2_10);
}

export function ndStopsFromTransmission(t: number): number {
  if (!(t > 0) || t > 1) return NaN;
  return clean(Math.log2(t));
}

/**
 * Combined stop change vs reference (more light = positive):
 * ΔEV = S_t − S_N + S_ISO
 */
export function combinedDeltaEv(
  apertureStop: number,
  shutterStop: number,
  isoStop: number,
): number {
  if (
    !Number.isFinite(apertureStop) ||
    !Number.isFinite(shutterStop) ||
    !Number.isFinite(isoStop)
  ) {
    return NaN;
  }
  return clean(shutterStop - apertureStop + isoStop);
}

export function exposureBiasLabel(
  finalAdjustmentEv: number,
): ExposureResult['exposureBias'] {
  if (finalAdjustmentEv > 0.25) return 'overexposed';
  if (finalAdjustmentEv < -0.25) return 'underexposed';
  return 'balanced';
}

export function buildExposureResult(params: {
  aperture: number;
  focalLengthMm: number | null;
  shutterSeconds: number;
  iso: number;
  ndOpticalDensity: number;
  compensationEv: number;
}): ExposureResult {
  const {
    aperture,
    focalLengthMm,
    shutterSeconds,
    iso,
    ndOpticalDensity,
    compensationEv,
  } = params;

  const ev100Value = ev100(aperture, shutterSeconds);
  const evIso = evAtIso(ev100Value, iso);
  const aStops = apertureStops(aperture);
  const sStops = shutterStops(shutterSeconds);
  const iStops = isoStops(iso);
  const nStops = ndStopsFromOpticalDensity(ndOpticalDensity);
  const delta = combinedDeltaEv(aStops, sStops, iStops);
  const finalAdj = clean(delta + compensationEv + nStops);
  const bias = exposureBiasLabel(finalAdj);

  // Equivalent exposure hint: one stop less from stopping down → double t or ISO.
  const nextFullStopAperture = aperture * Math.SQRT2;
  const equivalentHint = `Closing from f/${aperture} toward ~f/${Number(nextFullStopAperture.toPrecision(3))} is about −1 stop of light — compensate with ~2× shutter time (${formatShutterSeconds(shutterSeconds * 2)}) or ~2× ISO (${Math.round(iso * 2)}).`;

  const explanation = `EV₁₀₀ ≈ ${Number(ev100Value.toPrecision(5))}; EV @ ISO ${iso} ≈ ${Number(evIso.toPrecision(5))}. Vs f/${REF_APERTURE} · ${formatShutterSeconds(REF_SHUTTER_S)} · ISO ${REF_ISO}: aperture ${formatStops(aStops)}, shutter ${formatStops(sStops)}, ISO ${formatStops(iStops)}, ND ${formatStops(nStops)}, compensation ${formatStops(compensationEv)} → net ${formatStops(finalAdj)} (${bias} vs reference).`;

  const summaryText = [
    `f/${aperture}`,
    formatShutterSeconds(shutterSeconds),
    `ISO ${iso}`,
    `EV100 ${Number(ev100Value.toPrecision(5))}`,
    `EV ${Number(evIso.toPrecision(5))}`,
    `Δ ${formatStops(finalAdj)}`,
  ].join(' · ');

  return {
    aperture,
    focalLengthMm,
    shutterSeconds,
    iso,
    ndOpticalDensity,
    compensationEv,
    ev100: ev100Value,
    evIso,
    apertureStops: aStops,
    shutterStops: sStops,
    isoStops: iStops,
    ndStops: nStops,
    deltaEv: delta,
    finalAdjustmentEv: finalAdj,
    exposureBias: bias,
    equivalentHint,
    summaryText,
    explanation,
  };
}

export function formatResultSummary(
  result: ExposureResult,
  pageUrl: string,
): string {
  return `${result.explanation}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { DISCLAIMER, MODEL_NOTE, LN2 };
