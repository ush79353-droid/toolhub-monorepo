/**
 * Shutter Speed Calculator — pure engine (no React / HTTP / Mongo).
 * Reuses exposure EV₁₀₀ helpers for consistent conventions.
 */

import {
  ev100,
  formatShutterSeconds,
  parseShutterSeconds,
  shutterStops,
} from '@/tools/calculators/exposure/calculation';
import {
  APERTURE_PRESETS,
  ISO_PRESETS,
  LIGHTING_PRESETS,
  STANDARD_SHUTTERS_S,
  type AperturePresetId,
  type CalcMode,
  type IsoPresetId,
  type LightingId,
  type ShutterSpeedResult,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export { ev100, formatShutterSeconds, parseShutterSeconds, shutterStops };

export function resolveLightingEv100(
  lighting: LightingId,
  customEv: number | null,
): number | null {
  if (lighting === 'custom') {
    if (customEv == null || !Number.isFinite(customEv)) return null;
    return customEv;
  }
  const found = LIGHTING_PRESETS.find((p) => p.id === lighting);
  return found?.ev100 ?? null;
}

export function resolveAperture(
  preset: AperturePresetId,
  custom: number | null,
): number | null {
  if (preset === 'custom') {
    if (custom == null || !(custom > 0)) return null;
    return custom;
  }
  return APERTURE_PRESETS.find((p) => p.id === preset)?.value ?? null;
}

export function resolveIso(
  preset: IsoPresetId,
  custom: number | null,
): number | null {
  if (preset === 'custom') {
    if (custom == null || !(custom > 0)) return null;
    return custom;
  }
  return ISO_PRESETS.find((p) => p.id === preset)?.value ?? null;
}

/**
 * Positive compensation → brighter image → longer shutter.
 * EV_used = EV_scene − compensation
 */
export function effectiveSceneEv(
  sceneEv100: number,
  compensationEv: number,
): number {
  if (!Number.isFinite(sceneEv100) || !Number.isFinite(compensationEv)) {
    return NaN;
  }
  return clean(sceneEv100 - compensationEv);
}

/** t = N² × 100 / (ISO × 2^EV_used) */
export function shutterFromEv(
  aperture: number,
  iso: number,
  evUsed: number,
): number {
  if (!(aperture > 0) || !(iso > 0) || !Number.isFinite(evUsed)) return NaN;
  const denom = iso * 2 ** evUsed;
  if (!(denom > 0)) return NaN;
  return clean((aperture * aperture * 100) / denom);
}

/** N = √(t × ISO × 2^EV / 100) */
export function apertureFromEv(
  shutterSeconds: number,
  iso: number,
  evUsed: number,
): number {
  if (!(shutterSeconds > 0) || !(iso > 0) || !Number.isFinite(evUsed)) {
    return NaN;
  }
  return clean(Math.sqrt((shutterSeconds * iso * 2 ** evUsed) / 100));
}

/** ISO = N² × 100 / (t × 2^EV) */
export function isoFromEv(
  aperture: number,
  shutterSeconds: number,
  evUsed: number,
): number {
  if (!(aperture > 0) || !(shutterSeconds > 0) || !Number.isFinite(evUsed)) {
    return NaN;
  }
  const denom = shutterSeconds * 2 ** evUsed;
  if (!(denom > 0)) return NaN;
  return clean((aperture * aperture * 100) / denom);
}

export function secondsToMs(seconds: number): number {
  if (!(seconds > 0)) return NaN;
  return clean(seconds * 1000);
}

export function secondsToUs(seconds: number): number {
  if (!(seconds > 0)) return NaN;
  return clean(seconds * 1_000_000);
}

export function nearestStandardShutter(seconds: number): {
  seconds: number;
  label: string;
  stopsFromExact: number;
} {
  if (!(seconds > 0)) {
    return { seconds: NaN, label: '—', stopsFromExact: NaN };
  }
  let best = STANDARD_SHUTTERS_S[0]!;
  let bestDist = Infinity;
  for (const s of STANDARD_SHUTTERS_S) {
    const dist = Math.abs(Math.log2(s / seconds));
    if (dist < bestDist) {
      bestDist = dist;
      best = s;
    }
  }
  return {
    seconds: best,
    label: formatShutterSeconds(best),
    stopsFromExact: clean(Math.log2(best / seconds)),
  };
}

export function formatNumberForInput(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '';
  return String(Number(n.toFixed(digits)));
}

export function formatShutterForInput(seconds: number): string {
  if (!(seconds > 0)) return '';
  if (seconds >= 1) return formatNumberForInput(seconds, 4);
  const inv = 1 / seconds;
  if (Math.abs(inv - Math.round(inv)) < 1e-4 && inv >= 2) {
    return `1/${Math.round(inv)}`;
  }
  return formatNumberForInput(seconds, 8);
}

export function formatResultSummary(
  result: ShutterSpeedResult,
  pageUrl: string,
): string {
  return [
    `${result.lightingLabel} · EV₁₀₀ ${result.sceneEv100}`,
    `f/${result.aperture} · ISO ${result.iso}`,
    `Exact ${result.shutterLabel} · nearest ${result.nearestStandardLabel}`,
    result.explanation,
    pageUrl,
  ].join('\n');
}

export function buildShutterSpeedResult(args: {
  mode: CalcMode;
  sceneEv100: number;
  compensationEv: number;
  aperture: number;
  iso: number;
  shutterSeconds: number;
  lightingLabel: string;
  lightingNote: string;
}): ShutterSpeedResult {
  const {
    mode,
    sceneEv100,
    compensationEv,
    aperture,
    iso,
    shutterSeconds,
    lightingLabel,
    lightingNote,
  } = args;

  const effectiveEv100 = effectiveSceneEv(sceneEv100, compensationEv);
  const nearest = nearestStandardShutter(shutterSeconds);
  const cameraEv100 = ev100(aperture, shutterSeconds);
  const shutterLabel = formatShutterSeconds(shutterSeconds);

  const explanation = `Based on ${lightingLabel} (EV₁₀₀ ≈ ${sceneEv100}${compensationEv !== 0 ? `, compensation ${compensationEv > 0 ? '+' : ''}${compensationEv}` : ''}), f/${aperture}, and ISO ${iso}, the calculated shutter speed is approximately ${shutterLabel} (exact ${shutterSeconds.toPrecision(6)} s; nearest standard ${nearest.label}).`;

  const summaryText = `${shutterLabel} · f/${aperture} · ISO ${iso} · EV ${sceneEv100}`;

  return {
    mode,
    sceneEv100,
    compensationEv,
    effectiveEv100,
    aperture,
    iso,
    shutterSeconds,
    shutterMs: secondsToMs(shutterSeconds),
    shutterUs: secondsToUs(shutterSeconds),
    shutterLabel,
    nearestStandardSeconds: nearest.seconds,
    nearestStandardLabel: nearest.label,
    stopsFromNearest: nearest.stopsFromExact,
    lightingLabel,
    lightingNote,
    cameraEv100,
    summaryText,
    explanation,
  };
}
