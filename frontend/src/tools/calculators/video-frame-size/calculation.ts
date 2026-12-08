/**
 * Video Frame Size Calculator — uncompressed W×H×CD (pure engine).
 */

import {
  BYTES_PER_GB,
  BYTES_PER_GIB,
  BYTES_PER_KB,
  BYTES_PER_KIB,
  BYTES_PER_MB,
  BYTES_PER_MIB,
  COLOR_DEPTH_OPTIONS,
  DISCLAIMER,
  FPS_PRESETS,
  MODEL_NOTE,
  type ColorDepthId,
  type FpsPresetId,
  type FrameSizeUnit,
  type TotalSizeUnit,
  type VideoFrameSizeResult,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(15));
}

export function resolveColorDepth(id: ColorDepthId): number | null {
  return COLOR_DEPTH_OPTIONS.find((o) => o.id === id)?.bits ?? null;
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

export function durationFromHms(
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
  if (minutes >= 60 || seconds >= 60) return NaN;
  return clean(hours * 3600 + minutes * 60 + seconds);
}

export function pixelCount(width: number, height: number): number {
  if (!(width > 0) || !(height > 0)) return NaN;
  return clean(width * height);
}

export function frameSizeBits(
  width: number,
  height: number,
  colorDepth: number,
): number {
  const p = pixelCount(width, height);
  if (!(p > 0) || !(colorDepth > 0)) return NaN;
  return clean(p * colorDepth);
}

export function frameSizeBytes(
  width: number,
  height: number,
  colorDepth: number,
): number {
  const bits = frameSizeBits(width, height, colorDepth);
  if (!(bits >= 0)) return NaN;
  return clean(bits / 8);
}

export function totalFrames(fps: number, durationSeconds: number): number {
  if (!(fps > 0) || !(durationSeconds >= 0)) return NaN;
  return clean(fps * durationSeconds);
}

export function videoSizeBytes(
  frameBytes: number,
  fps: number,
  durationSeconds: number,
): number {
  if (!(frameBytes >= 0) || !(fps > 0) || !(durationSeconds >= 0)) return NaN;
  return clean(frameBytes * fps * durationSeconds);
}

export function bytesToUnit(
  bytes: number,
  unit: FrameSizeUnit | TotalSizeUnit | 'TB' | 'TiB',
): number {
  if (!Number.isFinite(bytes) || bytes < 0) return NaN;
  switch (unit) {
    case 'KB':
      return clean(bytes / BYTES_PER_KB);
    case 'KiB':
      return clean(bytes / BYTES_PER_KIB);
    case 'MB':
      return clean(bytes / BYTES_PER_MB);
    case 'MiB':
      return clean(bytes / BYTES_PER_MIB);
    case 'GB':
      return clean(bytes / BYTES_PER_GB);
    case 'GiB':
      return clean(bytes / BYTES_PER_GIB);
    case 'TB':
      return clean(bytes / 1e12);
    case 'TiB':
      return clean(bytes / 1024 ** 4);
    default:
      return NaN;
  }
}

export function formatBytesInUnit(
  bytes: number,
  unit: FrameSizeUnit | TotalSizeUnit,
): string {
  const n = bytesToUnit(bytes, unit);
  if (!Number.isFinite(n)) return '—';
  if (n >= 100) return `${n.toFixed(2)} ${unit}`;
  if (n >= 10) return `${n.toFixed(3)} ${unit}`;
  return `${n.toFixed(4)} ${unit}`;
}

export function formatResultSummary(
  result: VideoFrameSizeResult,
  pageUrl: string,
): string {
  return [
    `${result.width}×${result.height} · ${result.colorDepth}-bit · ${result.fps} fps`,
    `Frame ${result.frameDisplay}`,
    `Total ${result.totalDisplay} (${result.totalFrames} frames · ${result.durationSeconds}s)`,
    pageUrl,
  ].join('\n');
}

export function buildVideoFrameSizeResult(args: {
  width: number;
  height: number;
  colorDepth: number;
  fps: number;
  durationSeconds: number;
  frameSizeUnit: FrameSizeUnit;
  totalSizeUnit: TotalSizeUnit;
}): VideoFrameSizeResult {
  const {
    width,
    height,
    colorDepth,
    fps,
    durationSeconds,
    frameSizeUnit,
    totalSizeUnit,
  } = args;

  const pixels = pixelCount(width, height);
  const frameBits = frameSizeBits(width, height, colorDepth);
  const frameBytes = frameSizeBytes(width, height, colorDepth);
  const frames = totalFrames(fps, durationSeconds);
  const totalBytes = videoSizeBytes(frameBytes, fps, durationSeconds);

  return {
    width,
    height,
    colorDepth,
    fps,
    durationSeconds,
    pixelCount: pixels,
    frameBits,
    frameBytes,
    totalFrames: frames,
    totalBytes,
    frameDisplay: formatBytesInUnit(frameBytes, frameSizeUnit),
    totalDisplay: formatBytesInUnit(totalBytes, totalSizeUnit),
    summaryText: `Frame ${formatBytesInUnit(frameBytes, 'MB')} · Total ${formatBytesInUnit(totalBytes, 'GB')}`,
    explanation: `Frame = ${width}×${height}×${colorDepth}/8 = ${frameBytes} B. Video = frame×${fps}×${durationSeconds} = ${totalBytes} B (uncompressed).`,
  };
}

export { DISCLAIMER, MODEL_NOTE };
