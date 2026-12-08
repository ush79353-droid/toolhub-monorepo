/**
 * Time Lapse Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  BYTES_PER_GB,
  BYTES_PER_KB,
  BYTES_PER_MB,
  DISCLAIMER,
  FPS_PRESETS,
  MODEL_NOTE,
  type ClipTimeUnit,
  type FpsPresetId,
  type IntervalTimeUnit,
  type StorageUnit,
  type TimeLapseResult,
  type TimeUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function toSeconds(value: number, unit: TimeUnit | ClipTimeUnit): number {
  if (!(value > 0)) return NaN;
  if (unit === 's') return value;
  if (unit === 'min') return clean(value * 60);
  if (unit === 'h') return clean(value * 3600);
  return clean(value * 86400); // days
}

export function fromSeconds(
  seconds: number,
  unit: TimeUnit | ClipTimeUnit | IntervalTimeUnit,
): number {
  if (!Number.isFinite(seconds)) return NaN;
  if (unit === 's') return seconds;
  if (unit === 'min') return clean(seconds / 60);
  if (unit === 'h') return clean(seconds / 3600);
  return clean(seconds / 86400);
}

export function storageToBytes(value: number, unit: StorageUnit): number {
  if (!(value > 0)) return NaN;
  if (unit === 'KB') return clean(value * BYTES_PER_KB);
  if (unit === 'MB') return clean(value * BYTES_PER_MB);
  return clean(value * BYTES_PER_GB);
}

export function bytesToStorage(bytes: number, unit: StorageUnit): number {
  if (!(bytes >= 0) || !Number.isFinite(bytes)) return NaN;
  if (unit === 'KB') return clean(bytes / BYTES_PER_KB);
  if (unit === 'MB') return clean(bytes / BYTES_PER_MB);
  return clean(bytes / BYTES_PER_GB);
}

export function resolveFps(
  preset: FpsPresetId,
  custom: number | null,
): number | null {
  if (preset === 'custom') {
    if (custom == null || !(custom > 0)) return null;
    return custom;
  }
  return FPS_PRESETS.find((p) => p.id === preset)?.value ?? null;
}

/** N = D × FPS (exact product before ceiling). */
export function frameCount(clipSeconds: number, fps: number): number {
  if (!(clipSeconds > 0) || !(fps > 0)) return NaN;
  return clean(clipSeconds * fps);
}

/** P = ⌈D × FPS⌉ — whole photographs. */
export function photoCount(clipSeconds: number, fps: number): number {
  const n = frameCount(clipSeconds, fps);
  if (!(n > 0)) return NaN;
  return Math.ceil(n - 1e-12);
}

/**
 * I = R / P — interval spanning the full recording window by photo count.
 * (Not P−1 gaps; matches Omni-style 1800/720 = 2.5 s.)
 */
export function captureIntervalSeconds(
  recordingSeconds: number,
  photos: number,
): number {
  if (!(recordingSeconds > 0) || !(photos > 0)) return NaN;
  return clean(recordingSeconds / photos);
}

export function memoryBytes(photos: number, imageBytes: number): number {
  if (!(photos > 0) || !(imageBytes > 0)) return NaN;
  return clean(photos * imageBytes);
}

/** D = P / FPS */
export function clipSecondsFromPhotos(photos: number, fps: number): number {
  if (!(photos > 0) || !(fps > 0)) return NaN;
  return clean(photos / fps);
}

/** R = P × I */
export function recordingFromInterval(
  photos: number,
  intervalSeconds: number,
): number {
  if (!(photos > 0) || !(intervalSeconds > 0)) return NaN;
  return clean(photos * intervalSeconds);
}

export function formatDurationLabel(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '—';
  if (seconds < 60) return `${Number(seconds.toPrecision(4))} s`;
  if (seconds < 3600) {
    return `${Number((seconds / 60).toPrecision(4))} min`;
  }
  if (seconds < 86400) {
    return `${Number((seconds / 3600).toPrecision(4))} h`;
  }
  return `${Number((seconds / 86400).toPrecision(4))} d`;
}

export function formatMemoryLabel(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  const gb = bytes / BYTES_PER_GB;
  const mb = bytes / BYTES_PER_MB;
  if (gb >= 1) return `${gb.toFixed(2)} GB (${mb.toFixed(0)} MB)`;
  if (mb >= 1) return `${mb.toFixed(2)} MB`;
  return `${(bytes / BYTES_PER_KB).toFixed(1)} KB`;
}

export function formatResultSummary(
  result: TimeLapseResult,
  pageUrl: string,
): string {
  return [
    `Clip ${formatDurationLabel(result.clipSeconds)} @ ${result.fps} fps`,
    `Recording ${formatDurationLabel(result.recordingSeconds)}`,
    `Photos ${result.photoCount}`,
    `Interval ${formatDurationLabel(result.captureIntervalSeconds)}`,
    `Memory ${formatMemoryLabel(result.memoryBytes)}`,
    pageUrl,
  ].join('\n');
}

export function buildTimeLapseResult(args: {
  clipSeconds: number;
  recordingSeconds: number;
  fps: number;
  imageBytes: number;
}): TimeLapseResult {
  const { clipSeconds, recordingSeconds, fps, imageBytes } = args;
  const photos = photoCount(clipSeconds, fps);
  const interval = captureIntervalSeconds(recordingSeconds, photos);
  const mem = memoryBytes(photos, imageBytes);
  const memoryMb = bytesToStorage(mem, 'MB');
  const memoryGb = bytesToStorage(mem, 'GB');

  const explanation = `P = ⌈${clipSeconds} × ${fps}⌉ = ${photos}. I = ${recordingSeconds} / ${photos} = ${interval} s. Memory = ${photos} × ${formatMemoryLabel(imageBytes)} ≈ ${formatMemoryLabel(mem)}.`;

  return {
    clipSeconds,
    recordingSeconds,
    fps,
    imageBytes,
    photoCount: photos,
    captureIntervalSeconds: interval,
    memoryBytes: mem,
    memoryMb,
    memoryGb,
    summaryText: `${photos} photos · ${interval} s interval · ${formatMemoryLabel(mem)}`,
    explanation,
  };
}

export { DISCLAIMER, MODEL_NOTE };
