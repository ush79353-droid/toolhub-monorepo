import {
  DEFAULT_SAFETY_FACTOR,
  DISCLAIMER,
  MODEL_NOTE,
  PLATFORMS,
  RESOLUTIONS,
  type BitrateUnit,
  type PlatformId,
  type ResolutionId,
  type SuitabilityStatus,
  type StreamingBitrateResult,
} from './types';

/** Convert Kbps ↔ Mbps (decimal kilo: 1000). */
export function convertKbpsToMbps(kbps: number): number {
  return kbps / 1000;
}

export function convertMbpsToKbps(mbps: number): number {
  return mbps * 1000;
}

export function toKbps(value: number, unit: BitrateUnit): number {
  return unit === 'Mbps' ? convertMbpsToKbps(value) : value;
}

export function fromKbps(kbps: number, unit: BitrateUnit): number {
  return unit === 'Mbps' ? convertKbpsToMbps(kbps) : kbps;
}

export function calculateTotalBitrate(
  videoKbps: number,
  audioKbps: number
): number {
  return videoKbps + audioKbps;
}

export function calculateNetworkOverhead(
  totalKbps: number,
  overheadPercent: number
): number {
  return (totalKbps * overheadPercent) / 100;
}

export function calculateRequiredUploadSpeed(
  totalKbps: number,
  overheadKbps: number
): number {
  return totalKbps + overheadKbps;
}

export function calculateRecommendedUploadSpeed(
  requiredKbps: number,
  safetyFactor: number = DEFAULT_SAFETY_FACTOR
): number {
  return requiredKbps * safetyFactor;
}

export function calculateUploadHeadroom(
  availableKbps: number,
  requiredKbps: number
): number {
  return availableKbps - requiredKbps;
}

export function calculateBandwidthUsage(
  requiredKbps: number,
  availableKbps: number
): number | null {
  if (!(availableKbps > 0) || !Number.isFinite(availableKbps)) return null;
  return (requiredKbps / availableKbps) * 100;
}

export function calculateStreamingSuitability(
  availableKbps: number,
  requiredKbps: number,
  recommendedKbps: number
): {
  status: SuitabilityStatus;
  label: string;
  detail: string;
} {
  if (!(availableKbps > 0) || !Number.isFinite(availableKbps)) {
    return {
      status: 'unknown',
      label: 'Enter upload speed',
      detail: 'Provide your available upload bandwidth to check suitability.',
    };
  }
  if (availableKbps < requiredKbps) {
    return {
      status: 'insufficient',
      label: 'Insufficient upload speed',
      detail:
        'Your upload speed is below the required bitrate plus overhead. Lower bitrate/resolution or increase upload bandwidth.',
    };
  }
  if (availableKbps < recommendedKbps) {
    return {
      status: 'limited',
      label: 'Limited headroom',
      detail:
        'Upload meets the calculated requirement but not the recommended safety margin. Network fluctuations may cause interruptions.',
    };
  }
  return {
    status: 'good',
    label: 'Good for streaming',
    detail:
      'Your upload speed provides sufficient headroom for the selected settings. This is not a guarantee of uninterrupted streaming.',
  };
}

/** Illustrative video bitrate (Kbps) by resolution × ~30 vs ~60 FPS. */
const RES_VIDEO_KBPS: Record<
  Exclude<ResolutionId, 'custom'>,
  { fps30: number; fps60: number }
> = {
  '360p': { fps30: 1000, fps60: 1500 },
  '480p': { fps30: 2500, fps60: 3500 },
  '720p': { fps30: 3500, fps60: 5000 },
  '1080p': { fps30: 6000, fps60: 8000 },
  '1440p': { fps30: 9000, fps60: 12000 },
  '2160p': { fps30: 20000, fps60: 30000 },
};

/** Soft platform caps (Kbps) — configurable tips, not hard enforcement. */
const PLATFORM_SOFT_CAPS: Record<PlatformId, number | null> = {
  twitch: 8500,
  youtube: 51000,
  facebook: 10000,
  tiktok: 8000,
  kick: 10000,
  custom: null,
};

export function getRecommendedVideoBitrate(
  resolution: ResolutionId,
  frameRate: number
): number | null {
  if (resolution === 'custom') return null;
  const row = RES_VIDEO_KBPS[resolution];
  return frameRate >= 50 ? row.fps60 : row.fps30;
}

export function getPlatformSoftCap(platform: PlatformId): number | null {
  return PLATFORM_SOFT_CAPS[platform];
}

export function getPlatformLabel(platform: PlatformId): string {
  return PLATFORMS.find((p) => p.id === platform)?.label ?? platform;
}

export function getResolutionLabel(
  resolution: ResolutionId,
  customWidth?: number,
  customHeight?: number
): string {
  if (resolution === 'custom') {
    if (
      customWidth != null &&
      customHeight != null &&
      customWidth > 0 &&
      customHeight > 0
    ) {
      return `${customWidth}×${customHeight}`;
    }
    return 'Custom';
  }
  return RESOLUTIONS.find((r) => r.id === resolution)?.label ?? resolution;
}

export function getResolutionDimensions(
  resolution: ResolutionId,
  customWidth?: number,
  customHeight?: number
): { width: number; height: number } | null {
  if (resolution === 'custom') {
    if (
      customWidth != null &&
      customHeight != null &&
      customWidth > 0 &&
      customHeight > 0
    ) {
      return { width: customWidth, height: customHeight };
    }
    return null;
  }
  const row = RESOLUTIONS.find((r) => r.id === resolution);
  if (!row || row.width <= 0) return null;
  return { width: row.width, height: row.height };
}

/**
 * Bits per pixel ≈ videoKbps×1000 / (width×height×fps).
 * Educational estimate only — not a quality guarantee.
 */
export function calculateBitsPerPixel(
  videoKbps: number,
  width: number,
  height: number,
  fps: number
): number | null {
  if (!(videoKbps > 0 && width > 0 && height > 0 && fps > 0)) return null;
  const bitsPerSec = videoKbps * 1000;
  return bitsPerSec / (width * height * fps);
}

export function formatBitrateKbps(kbps: number): string {
  if (!Number.isFinite(kbps)) return '—';
  if (kbps >= 1000) {
    const mbps = convertKbpsToMbps(kbps);
    const rounded =
      mbps >= 100 ? Math.round(mbps) : Number(mbps.toPrecision(4));
    return `${rounded} Mbps`;
  }
  const rounded =
    kbps >= 100 ? Math.round(kbps) : Number(kbps.toPrecision(4));
  return `${rounded} Kbps`;
}

export function formatPercent(value: number | null): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return `${Number(value.toFixed(1))}%`;
}

export interface ReferenceRow {
  resolution: string;
  frameRate: number;
  videoKbps: number;
  audioKbps: number;
  requiredUploadMbps: number;
  recommendedUploadMbps: number;
}

/** Programmatic recommendation table (10% overhead, 1.5× safety, 160 Kbps audio). */
export function buildBitrateReferenceTable(
  audioKbps = 160,
  overheadPercent = 10,
  safetyFactor = DEFAULT_SAFETY_FACTOR
): readonly ReferenceRow[] {
  const specs: { resolution: Exclude<ResolutionId, 'custom'>; fps: number }[] =
    [
      { resolution: '360p', fps: 30 },
      { resolution: '480p', fps: 30 },
      { resolution: '720p', fps: 30 },
      { resolution: '720p', fps: 60 },
      { resolution: '1080p', fps: 30 },
      { resolution: '1080p', fps: 60 },
      { resolution: '1440p', fps: 30 },
      { resolution: '1440p', fps: 60 },
      { resolution: '2160p', fps: 30 },
      { resolution: '2160p', fps: 60 },
    ];

  return specs.map(({ resolution, fps }) => {
    const videoKbps = getRecommendedVideoBitrate(resolution, fps)!;
    const total = calculateTotalBitrate(videoKbps, audioKbps);
    const overhead = calculateNetworkOverhead(total, overheadPercent);
    const required = calculateRequiredUploadSpeed(total, overhead);
    const recommended = calculateRecommendedUploadSpeed(required, safetyFactor);
    return {
      resolution: getResolutionLabel(resolution),
      frameRate: fps,
      videoKbps,
      audioKbps,
      requiredUploadMbps: convertKbpsToMbps(required),
      recommendedUploadMbps: convertKbpsToMbps(recommended),
    };
  });
}

export function generateStreamingResult(opts: {
  platform: PlatformId;
  resolution: ResolutionId;
  customWidth?: number;
  customHeight?: number;
  frameRate: number;
  videoBitrateKbps: number;
  audioBitrateKbps: number;
  uploadSpeedKbps: number;
  overheadPercent: number;
  safetyFactor: number;
}): StreamingBitrateResult {
  const {
    platform,
    resolution,
    customWidth,
    customHeight,
    frameRate,
    videoBitrateKbps,
    audioBitrateKbps,
    uploadSpeedKbps,
    overheadPercent,
    safetyFactor,
  } = opts;

  const totalBitrateKbps = calculateTotalBitrate(
    videoBitrateKbps,
    audioBitrateKbps
  );
  const overheadKbps = calculateNetworkOverhead(
    totalBitrateKbps,
    overheadPercent
  );
  const requiredUploadKbps = calculateRequiredUploadSpeed(
    totalBitrateKbps,
    overheadKbps
  );
  const recommendedUploadKbps = calculateRecommendedUploadSpeed(
    requiredUploadKbps,
    safetyFactor
  );
  const uploadHeadroomKbps = calculateUploadHeadroom(
    uploadSpeedKbps,
    requiredUploadKbps
  );
  const bandwidthUsagePercent = calculateBandwidthUsage(
    requiredUploadKbps,
    uploadSpeedKbps
  );
  const suit = calculateStreamingSuitability(
    uploadSpeedKbps,
    requiredUploadKbps,
    recommendedUploadKbps
  );

  const dims = getResolutionDimensions(resolution, customWidth, customHeight);
  const bitsPerPixel =
    dims != null
      ? calculateBitsPerPixel(
          videoBitrateKbps,
          dims.width,
          dims.height,
          frameRate
        )
      : null;

  const resolutionLabel = getResolutionLabel(
    resolution,
    customWidth,
    customHeight
  );
  const platformLabel = getPlatformLabel(platform);

  const displayVideoBitrate = formatBitrateKbps(videoBitrateKbps);
  const displayAudioBitrate = formatBitrateKbps(audioBitrateKbps);
  const displayTotalBitrate = formatBitrateKbps(totalBitrateKbps);
  const displayOverhead = formatBitrateKbps(overheadKbps);
  const displayRequiredUpload = formatBitrateKbps(requiredUploadKbps);
  const displayRecommendedUpload = formatBitrateKbps(recommendedUploadKbps);
  const displayAvailableUpload = formatBitrateKbps(uploadSpeedKbps);
  const displayHeadroom = formatBitrateKbps(uploadHeadroomKbps);
  const displayBandwidthUsage = formatPercent(bandwidthUsagePercent);

  const summaryText = [
    `${platformLabel} · ${resolutionLabel} @ ${frameRate} FPS`,
    `Video ${displayVideoBitrate} · Audio ${displayAudioBitrate} · Total ${displayTotalBitrate}`,
    `Required ${displayRequiredUpload} · Recommended ${displayRecommendedUpload}`,
    `Available ${displayAvailableUpload} · ${suit.label}`,
  ].join('\n');

  return {
    platform,
    platformLabel,
    resolutionLabel,
    frameRate,
    videoBitrateKbps,
    audioBitrateKbps,
    totalBitrateKbps,
    overheadKbps,
    requiredUploadKbps,
    recommendedUploadKbps,
    availableUploadKbps: uploadSpeedKbps,
    uploadHeadroomKbps,
    bandwidthUsagePercent,
    suitability: suit.status,
    suitabilityLabel: suit.label,
    suitabilityDetail: suit.detail,
    safetyFactor,
    overheadPercent,
    bitsPerPixel,
    displayVideoBitrate,
    displayAudioBitrate,
    displayTotalBitrate,
    displayOverhead,
    displayRequiredUpload,
    displayRecommendedUpload,
    displayAvailableUpload,
    displayHeadroom,
    displayBandwidthUsage,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: StreamingBitrateResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
