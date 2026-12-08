/**
 * Video File Size Calculator (by format) — codec/resolution profiles → estimated bytes.
 */

export type FormatProfileId =
  | 'h264-480p'
  | 'h264-720p'
  | 'h264-1080p-iphone'
  | 'h264-4k'
  | 'h265-1080p'
  | 'h265-4k'
  | 'h266-4k'
  | 'av1-1080p'
  | 'av1-4k'
  | 'vp9-1080p'
  | 'prores-1080p'
  | 'mpeg4-480p';

export type FpsPresetId =
  | '12'
  | '15'
  | '24'
  | '25'
  | '30'
  | '50'
  | '60'
  | '90'
  | '120'
  | '240'
  | 'custom';

export interface FormatProfile {
  id: FormatProfileId;
  label: string;
  codec: string;
  /** Codec vs container note for UI. */
  note: string;
  width: number;
  height: number;
  resolutionLabel: string;
  /** Baseline video bitrate (bps) at referenceFps. */
  videoBitrateBps: number;
  audioBitrateBps: number;
  referenceFps: number;
  /** Extra container/mux overhead fraction of payload (e.g. 0.01 = 1%). */
  overheadFraction: number;
}

/**
 * Calibrated consumer/pro estimate profiles (not guarantees).
 * Bitrate bases are typical mid-quality CBR-style planning values at reference FPS.
 */
export const FORMAT_PROFILES: readonly FormatProfile[] = [
  {
    id: 'h264-480p',
    label: 'H.264 / AVC · 480p',
    codec: 'H.264 / AVC',
    note: 'Codec (often in MP4/MOV). Widely compatible.',
    width: 854,
    height: 480,
    resolutionLabel: '480p',
    videoBitrateBps: 2_500_000,
    audioBitrateBps: 128_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
  {
    id: 'h264-720p',
    label: 'H.264 / AVC · 720p',
    codec: 'H.264 / AVC',
    note: 'Codec (often in MP4). Common web/phone HD.',
    width: 1280,
    height: 720,
    resolutionLabel: '720p',
    videoBitrateBps: 5_000_000,
    audioBitrateBps: 160_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
  {
    id: 'h264-1080p-iphone',
    label: 'H.264 1080p (iPhone default)',
    codec: 'H.264 / AVC',
    note: 'Format most phones (Apple, Samsung, Xiaomi, etc.) still ship widely. Codec ≠ MP4 container.',
    width: 1920,
    height: 1080,
    resolutionLabel: '1080p',
    videoBitrateBps: 8_000_000,
    audioBitrateBps: 160_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
  {
    id: 'h264-4k',
    label: 'H.264 / AVC · 4K UHD',
    codec: 'H.264 / AVC',
    note: '4K with H.264 — larger than HEVC at similar quality.',
    width: 3840,
    height: 2160,
    resolutionLabel: '2160p / 4K',
    videoBitrateBps: 35_000_000,
    audioBitrateBps: 192_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
  {
    id: 'h265-1080p',
    label: 'H.265 / HEVC · 1080p',
    codec: 'H.265 / HEVC',
    note: 'More efficient than H.264 at similar quality. Prefer for 4K too.',
    width: 1920,
    height: 1080,
    resolutionLabel: '1080p',
    videoBitrateBps: 4_500_000,
    audioBitrateBps: 160_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
  {
    id: 'h265-4k',
    label: 'H.265 / HEVC · 4K UHD',
    codec: 'H.265 / HEVC',
    note: 'For 4K videos, choose H.265 when devices support it.',
    width: 3840,
    height: 2160,
    resolutionLabel: '2160p / 4K',
    videoBitrateBps: 20_000_000,
    audioBitrateBps: 192_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
  {
    id: 'h266-4k',
    label: 'H.266 / VVC · 4K UHD',
    codec: 'H.266 / VVC',
    note: 'Newer high-efficiency codec; support still limited.',
    width: 3840,
    height: 2160,
    resolutionLabel: '2160p / 4K',
    videoBitrateBps: 12_000_000,
    audioBitrateBps: 192_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
  {
    id: 'av1-1080p',
    label: 'AV1 · 1080p',
    codec: 'AV1',
    note: 'Modern royalty-free codec; strong web streaming efficiency.',
    width: 1920,
    height: 1080,
    resolutionLabel: '1080p',
    videoBitrateBps: 4_000_000,
    audioBitrateBps: 160_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
  {
    id: 'av1-4k',
    label: 'AV1 · 4K UHD',
    codec: 'AV1',
    note: 'Efficient 4K AV1 planning bitrate (estimate).',
    width: 3840,
    height: 2160,
    resolutionLabel: '2160p / 4K',
    videoBitrateBps: 15_000_000,
    audioBitrateBps: 192_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
  {
    id: 'vp9-1080p',
    label: 'VP9 · 1080p',
    codec: 'VP9',
    note: 'Web-oriented codec (often WebM).',
    width: 1920,
    height: 1080,
    resolutionLabel: '1080p',
    videoBitrateBps: 4_500_000,
    audioBitrateBps: 160_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
  {
    id: 'prores-1080p',
    label: 'Apple ProRes 422 · 1080p',
    codec: 'ProRes 422',
    note: 'Professional mezzanine codec — large files, light compression.',
    width: 1920,
    height: 1080,
    resolutionLabel: '1080p',
    videoBitrateBps: 147_000_000,
    audioBitrateBps: 1_536_000,
    referenceFps: 30,
    overheadFraction: 0.005,
  },
  {
    id: 'mpeg4-480p',
    label: 'MPEG-4 Part 2 · 480p',
    codec: 'MPEG-4 Visual',
    note: 'Older codec family; do not confuse with MP4 container alone.',
    width: 854,
    height: 480,
    resolutionLabel: '480p',
    videoBitrateBps: 2_000_000,
    audioBitrateBps: 128_000,
    referenceFps: 30,
    overheadFraction: 0.01,
  },
];

export const FPS_PRESETS: readonly {
  id: FpsPresetId;
  label: string;
  value: number | null;
}[] = [
  { id: '12', label: '12 fps', value: 12 },
  { id: '15', label: '15 fps', value: 15 },
  { id: '24', label: '24 fps', value: 24 },
  { id: '25', label: '25 fps', value: 25 },
  { id: '30', label: '30 fps', value: 30 },
  { id: '50', label: '50 fps', value: 50 },
  { id: '60', label: '60 fps', value: 60 },
  { id: '90', label: '90 fps', value: 90 },
  { id: '120', label: '120 fps', value: 120 },
  { id: '240', label: '240 fps', value: 240 },
  { id: 'custom', label: 'Custom FPS', value: null },
];

export const BYTES_PER_KB = 1_000;
export const BYTES_PER_MB = 1_000_000;
export const BYTES_PER_GB = 1_000_000_000;
export const BYTES_PER_KIB = 1024;
export const BYTES_PER_MIB = 1024 ** 2;
export const BYTES_PER_GIB = 1024 ** 3;

export const MODEL_NOTE =
  'Estimate = ((videoBps·fpsScale + audioBps) × duration / 8) × (1 + overhead). Profiles are planning bitrates — VBR, content, and encoder settings change real size. Codec ≠ container (H.264 ≠ MP4).';

export const DISCLAIMER =
  'Estimated file size only. Actual encodes vary with scene complexity, VBR/CBR, profile/level, audio layout, and muxing.';

export const GUIDANCE_NOTE =
  'The format most commonly used by leading phone makers is H.264. For 4K videos, prefer H.265 when supported.';

export interface VideoFileSizeByFormatInput {
  formatId: FormatProfileId;
  showFrameTime: boolean;
  hours: string;
  minutes: string;
  seconds: string;
  fpsPreset: FpsPresetId;
  customFps: string;
}

export interface VideoFileSizeByFormatResult {
  formatId: FormatProfileId;
  codec: string;
  resolutionLabel: string;
  width: number;
  height: number;
  durationSeconds: number;
  fps: number;
  frameCount: number;
  frameIntervalSeconds: number;
  videoBitrateBps: number;
  audioBitrateBps: number;
  totalBitrateBps: number;
  payloadBytes: number;
  estimatedBytes: number;
  mb: number;
  mib: number;
  gb: number;
  gib: number;
  summaryText: string;
  explanation: string;
}

export interface VideoFileSizeByFormatFieldErrors {
  form?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  customFps?: string;
}

export function createDefaultInput(): VideoFileSizeByFormatInput {
  return {
    formatId: 'h264-1080p-iphone',
    showFrameTime: false,
    hours: '0',
    minutes: '1',
    seconds: '0',
    fpsPreset: '30',
    customFps: '30',
  };
}

export function createEmptyInput(): VideoFileSizeByFormatInput {
  return createDefaultInput();
}

export function createBlankInput(): VideoFileSizeByFormatInput {
  return {
    formatId: 'h264-1080p-iphone',
    showFrameTime: false,
    hours: '',
    minutes: '',
    seconds: '',
    fpsPreset: '30',
    customFps: '',
  };
}
