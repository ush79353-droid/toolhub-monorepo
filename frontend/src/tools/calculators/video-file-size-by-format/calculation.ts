/**
 * Video File Size (by format) — pure bitrate estimation engine.
 */

import {
  BYTES_PER_GB,
  BYTES_PER_GIB,
  BYTES_PER_MB,
  BYTES_PER_MIB,
  DISCLAIMER,
  FORMAT_PROFILES,
  FPS_PRESETS,
  MODEL_NOTE,
  type FormatProfile,
  type FormatProfileId,
  type FpsPresetId,
  type VideoFileSizeByFormatResult,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function getFormatProfile(
  id: FormatProfileId,
): FormatProfile | undefined {
  return FORMAT_PROFILES.find((p) => p.id === id);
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

export function frameCount(fps: number, durationSeconds: number): number {
  if (!(fps > 0) || !(durationSeconds >= 0)) return NaN;
  return clean(fps * durationSeconds);
}

export function frameIntervalSeconds(fps: number): number {
  if (!(fps > 0)) return NaN;
  return clean(1 / fps);
}

/** Scale baseline video bitrate with FPS relative to profile reference. */
export function scaledVideoBitrateBps(
  profile: FormatProfile,
  fps: number,
): number {
  if (!(fps > 0) || !(profile.referenceFps > 0)) return NaN;
  return clean(profile.videoBitrateBps * (fps / profile.referenceFps));
}

export function fileSizeBytesFromBitrate(
  bitrateBps: number,
  durationSeconds: number,
): number {
  if (!(bitrateBps >= 0) || !(durationSeconds >= 0)) return NaN;
  return clean((bitrateBps * durationSeconds) / 8);
}

export function withOverhead(
  payloadBytes: number,
  overheadFraction: number,
): number {
  if (!(payloadBytes >= 0) || !(overheadFraction >= 0)) return NaN;
  return clean(payloadBytes * (1 + overheadFraction));
}

export function bytesToMb(bytes: number): number {
  return clean(bytes / BYTES_PER_MB);
}

export function bytesToMib(bytes: number): number {
  return clean(bytes / BYTES_PER_MIB);
}

export function bytesToGb(bytes: number): number {
  return clean(bytes / BYTES_PER_GB);
}

export function bytesToGib(bytes: number): number {
  return clean(bytes / BYTES_PER_GIB);
}

export function formatBytesLabel(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  if (bytes >= BYTES_PER_GB) {
    return `${bytesToGb(bytes).toFixed(2)} GB (${bytesToGib(bytes).toFixed(2)} GiB)`;
  }
  if (bytes >= BYTES_PER_MB) {
    return `${bytesToMb(bytes).toFixed(2)} MB (${bytesToMib(bytes).toFixed(2)} MiB)`;
  }
  if (bytes >= 1000) {
    return `${(bytes / 1000).toFixed(1)} KB`;
  }
  return `${Math.round(bytes)} B`;
}

export function formatBitrateMbps(bps: number): string {
  if (!Number.isFinite(bps) || bps < 0) return '—';
  if (bps >= 1_000_000) return `${(bps / 1_000_000).toFixed(2)} Mbps`;
  if (bps >= 1000) return `${(bps / 1000).toFixed(0)} kbps`;
  return `${bps.toFixed(0)} bps`;
}

export function formatResultSummary(
  result: VideoFileSizeByFormatResult,
  pageUrl: string,
): string {
  return [
    `${result.codec} · ${result.resolutionLabel}`,
    `Duration ${result.durationSeconds}s · ${result.fps} fps`,
    `Est. ${formatBytesLabel(result.estimatedBytes)}`,
    pageUrl,
  ].join('\n');
}

export function buildVideoFileSizeByFormatResult(args: {
  profile: FormatProfile;
  durationSeconds: number;
  fps: number;
}): VideoFileSizeByFormatResult {
  const { profile, durationSeconds, fps } = args;
  const videoBitrateBps = scaledVideoBitrateBps(profile, fps);
  const audioBitrateBps = profile.audioBitrateBps;
  const totalBitrateBps = clean(videoBitrateBps + audioBitrateBps);
  const payloadBytes = fileSizeBytesFromBitrate(
    totalBitrateBps,
    durationSeconds,
  );
  const estimatedBytes = withOverhead(payloadBytes, profile.overheadFraction);
  const frames = frameCount(fps, durationSeconds);
  const interval = frameIntervalSeconds(fps);

  return {
    formatId: profile.id,
    codec: profile.codec,
    resolutionLabel: profile.resolutionLabel,
    width: profile.width,
    height: profile.height,
    durationSeconds,
    fps,
    frameCount: frames,
    frameIntervalSeconds: interval,
    videoBitrateBps,
    audioBitrateBps,
    totalBitrateBps,
    payloadBytes,
    estimatedBytes,
    mb: bytesToMb(estimatedBytes),
    mib: bytesToMib(estimatedBytes),
    gb: bytesToGb(estimatedBytes),
    gib: bytesToGib(estimatedBytes),
    summaryText: `Est. ${formatBytesLabel(estimatedBytes)}`,
    explanation: `Video ${formatBitrateMbps(videoBitrateBps)} + audio ${formatBitrateMbps(audioBitrateBps)} for ${durationSeconds}s → ~${formatBytesLabel(estimatedBytes)} (incl. ${(profile.overheadFraction * 100).toFixed(1)}% mux overhead).`,
  };
}

export { DISCLAIMER, MODEL_NOTE };
