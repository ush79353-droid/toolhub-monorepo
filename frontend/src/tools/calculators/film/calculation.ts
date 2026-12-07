/**
 * Film Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  FILM_FORMATS,
  FT_TO_M,
  M_TO_FT,
  MODEL_NOTE,
  ROLL_1000_FT,
  ROLL_400_FT,
  type FilmFormatId,
  type FilmResult,
  type LengthUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function getFormat(id: FilmFormatId) {
  return FILM_FORMATS.find((f) => f.id === id) ?? null;
}

export function framesPerMeter(framesPerFoot: number): number {
  if (!(framesPerFoot > 0)) return NaN;
  return clean(framesPerFoot * M_TO_FT);
}

export function feetToMeters(ft: number): number {
  if (!Number.isFinite(ft)) return NaN;
  return clean(ft * FT_TO_M);
}

export function metersToFeet(m: number): number {
  if (!Number.isFinite(m)) return NaN;
  return clean(m * M_TO_FT);
}

export function toFeet(value: number, unit: LengthUnit): number {
  if (unit === 'ft') return clean(value);
  return metersToFeet(value);
}

export function fromFeet(ft: number, unit: LengthUnit): number {
  if (unit === 'ft') return clean(ft);
  return feetToMeters(ft);
}

export function runtimeToSeconds(
  hours: number,
  minutes: number,
  seconds: number,
): number {
  if (
    !Number.isFinite(hours) ||
    !Number.isFinite(minutes) ||
    !Number.isFinite(seconds)
  ) {
    return NaN;
  }
  if (hours < 0 || minutes < 0 || seconds < 0) return NaN;
  return clean(3600 * hours + 60 * minutes + seconds);
}

export function secondsToHms(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  if (!(totalSeconds >= 0) || !Number.isFinite(totalSeconds)) {
    return { hours: NaN, minutes: NaN, seconds: NaN };
  }
  const hours = Math.floor(totalSeconds / 3600);
  const rem = totalSeconds - hours * 3600;
  const minutes = Math.floor(rem / 60);
  const seconds = clean(rem - minutes * 60);
  return { hours, minutes, seconds };
}

export function formatRuntime(totalSeconds: number): string {
  if (!(totalSeconds >= 0) || !Number.isFinite(totalSeconds)) return '—';
  const { hours, minutes, seconds } = secondsToHms(totalSeconds);
  const secLabel = Number(seconds.toPrecision(6));
  if (hours > 0) {
    return `${hours} h ${minutes} min ${secLabel} s`;
  }
  if (minutes > 0) {
    return `${minutes} min ${secLabel} s`;
  }
  return `${secLabel} s`;
}

export function framesFromRuntime(totalSeconds: number, fps: number): number {
  if (!(totalSeconds >= 0) || !(fps > 0)) return NaN;
  return clean(totalSeconds * fps);
}

export function lengthFtFromFrames(
  frames: number,
  framesPerFoot: number,
): number {
  if (!(frames >= 0) || !(framesPerFoot > 0)) return NaN;
  return clean(frames / framesPerFoot);
}

export function lengthFtFromRuntime(
  totalSeconds: number,
  fps: number,
  framesPerFoot: number,
): number {
  return lengthFtFromFrames(
    framesFromRuntime(totalSeconds, fps),
    framesPerFoot,
  );
}

export function runtimeFromLengthFt(
  lengthFt: number,
  fps: number,
  framesPerFoot: number,
): number {
  if (!(lengthFt >= 0) || !(fps > 0) || !(framesPerFoot > 0)) return NaN;
  return clean((lengthFt * framesPerFoot) / fps);
}

export function framesFromLengthFt(
  lengthFt: number,
  framesPerFoot: number,
): number {
  if (!(lengthFt >= 0) || !(framesPerFoot > 0)) return NaN;
  return clean(lengthFt * framesPerFoot);
}

export function rollsRequired(lengthFt: number, rollFt: number): number {
  if (!(lengthFt >= 0) || !(rollFt > 0)) return NaN;
  if (lengthFt === 0) return 0;
  return Math.ceil(lengthFt / rollFt);
}

export function remainingFilmFt(lengthFt: number, rollFt: number): number {
  const rolls = rollsRequired(lengthFt, rollFt);
  if (!Number.isFinite(rolls)) return NaN;
  return clean(rolls * rollFt - lengthFt);
}

export function buildFilmResult(params: {
  formatId: FilmFormatId;
  fps: number;
  totalSeconds: number;
  frames: number;
  lengthFt: number;
}): FilmResult {
  const format = getFormat(params.formatId)!;
  const fpf = format.framesPerFoot;
  const fpm = framesPerMeter(fpf);
  const lengthM = feetToMeters(params.lengthFt);
  const rolls1000 = rollsRequired(params.lengthFt, ROLL_1000_FT);
  const rolls400 = rollsRequired(params.lengthFt, ROLL_400_FT);
  const purchased1000Ft = rolls1000 * ROLL_1000_FT;
  const purchased400Ft = rolls400 * ROLL_400_FT;
  const remaining1000Ft = remainingFilmFt(params.lengthFt, ROLL_1000_FT);
  const remaining400Ft = remainingFilmFt(params.lengthFt, ROLL_400_FT);
  const runtimeLabel = formatRuntime(params.totalSeconds);

  const explanation = `${format.label} @ ${params.fps} fps · FPF ${Number(fpf.toPrecision(6))} · ${Number(params.frames.toPrecision(8))} frames · ${Number(params.lengthFt.toPrecision(8))} ft (${Number(lengthM.toPrecision(8))} m) · runtime ${runtimeLabel} · ⌈1000⌉ ${rolls1000} rolls · ⌈400⌉ ${rolls400} rolls.`;

  const summaryText = [
    format.label,
    `${params.fps} fps`,
    `${Number(params.lengthFt.toPrecision(6))} ft`,
    `${Number(params.frames.toPrecision(8))} fr`,
    runtimeLabel,
    `1000ft×${rolls1000}`,
    `400ft×${rolls400}`,
  ].join(' · ');

  return {
    formatId: params.formatId,
    formatLabel: format.label,
    framesPerFoot: fpf,
    framesPerMeter: fpm,
    fps: params.fps,
    totalSeconds: params.totalSeconds,
    frames: params.frames,
    lengthFt: params.lengthFt,
    lengthM,
    rolls1000,
    rolls400,
    purchased1000Ft,
    purchased400Ft,
    remaining1000Ft,
    remaining400Ft,
    runtimeLabel,
    summaryText,
    explanation,
  };
}

export function formatResultSummary(
  result: FilmResult,
  pageUrl: string,
): string {
  return `${result.explanation}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { DISCLAIMER, MODEL_NOTE, FT_TO_M, M_TO_FT };
