/**
 * Streaming Bitrate Calculator — video+audio bitrate vs upload capacity.
 *
 * Internal units: Kbps. Safety factor default 1.5. Overhead default 10%.
 * Platform/resolution bitrate tips are illustrative recommendations, not guarantees.
 */

export const MODEL_NOTE =
  'Total = video + audio (Kbps). Overhead = total × %. Required upload = total + overhead. Recommended = required × safety factor (default 1.5). Suitability compares available upload to required/recommended.';

export const DISCLAIMER =
  'Planning estimate only. Platform limits, encoder settings, Wi-Fi, and congestion vary. Sufficient upload speed does not guarantee an uninterrupted stream.';

export const GUIDANCE_NOTE =
  'Pick a platform and resolution to seed recommended bitrates, then enter your upload speed and overhead. Defaults: Twitch 720p @ 30 FPS, 3,500 Kbps video + 160 Kbps audio, 10 Mbps upload, 10% overhead.';

export const DEFAULT_SAFETY_FACTOR = 1.5;
export const DEFAULT_OVERHEAD_PERCENT = 10;

export type PlatformId =
  | 'twitch'
  | 'youtube'
  | 'facebook'
  | 'tiktok'
  | 'kick'
  | 'custom';

export type ResolutionId =
  | '360p'
  | '480p'
  | '720p'
  | '1080p'
  | '1440p'
  | '2160p'
  | 'custom';

export type BitrateUnit = 'Kbps' | 'Mbps';

export type FrameRatePreset = '24' | '25' | '30' | '50' | '60' | 'custom';

export type AudioPreset =
  | '64'
  | '96'
  | '128'
  | '160'
  | '192'
  | '256'
  | '320'
  | 'custom';

export type SuitabilityStatus =
  | 'insufficient'
  | 'limited'
  | 'good'
  | 'unknown';

export const PLATFORMS: readonly { id: PlatformId; label: string }[] = [
  { id: 'twitch', label: 'Twitch' },
  { id: 'youtube', label: 'YouTube Live' },
  { id: 'facebook', label: 'Facebook Live' },
  { id: 'tiktok', label: 'TikTok Live' },
  { id: 'kick', label: 'Kick' },
  { id: 'custom', label: 'Custom' },
];

export const RESOLUTIONS: readonly {
  id: ResolutionId;
  label: string;
  width: number;
  height: number;
}[] = [
  { id: '360p', label: '360p', width: 640, height: 360 },
  { id: '480p', label: '480p', width: 854, height: 480 },
  { id: '720p', label: '720p', width: 1280, height: 720 },
  { id: '1080p', label: '1080p', width: 1920, height: 1080 },
  { id: '1440p', label: '1440p', width: 2560, height: 1440 },
  { id: '2160p', label: '2160p (4K)', width: 3840, height: 2160 },
  { id: 'custom', label: 'Custom', width: 0, height: 0 },
];

export const FRAME_RATE_PRESETS: readonly FrameRatePreset[] = [
  '24',
  '25',
  '30',
  '50',
  '60',
  'custom',
];

export const AUDIO_PRESETS: readonly AudioPreset[] = [
  '64',
  '96',
  '128',
  '160',
  '192',
  '256',
  '320',
  'custom',
];

export interface StreamingBitrateInput {
  platform: PlatformId;
  resolution: ResolutionId;
  customWidth: string;
  customHeight: string;
  videoBitrate: string;
  videoBitrateUnit: BitrateUnit;
  frameRatePreset: FrameRatePreset;
  customFrameRate: string;
  audioPreset: AudioPreset;
  customAudioBitrate: string;
  uploadSpeed: string;
  uploadSpeedUnit: BitrateUnit;
  overheadPercent: string;
  safetyFactor: string;
}

export interface StreamingBitrateResult {
  platform: PlatformId;
  platformLabel: string;
  resolutionLabel: string;
  frameRate: number;
  videoBitrateKbps: number;
  audioBitrateKbps: number;
  totalBitrateKbps: number;
  overheadKbps: number;
  requiredUploadKbps: number;
  recommendedUploadKbps: number;
  availableUploadKbps: number;
  uploadHeadroomKbps: number;
  bandwidthUsagePercent: number | null;
  suitability: SuitabilityStatus;
  suitabilityLabel: string;
  suitabilityDetail: string;
  safetyFactor: number;
  overheadPercent: number;
  bitsPerPixel: number | null;
  displayVideoBitrate: string;
  displayAudioBitrate: string;
  displayTotalBitrate: string;
  displayOverhead: string;
  displayRequiredUpload: string;
  displayRecommendedUpload: string;
  displayAvailableUpload: string;
  displayHeadroom: string;
  displayBandwidthUsage: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type SbFieldErrors = {
  form?: string;
  videoBitrate?: string;
  audioBitrate?: string;
  uploadSpeed?: string;
  frameRate?: string;
  overheadPercent?: string;
  safetyFactor?: string;
  customResolution?: string;
};

export function createEmptyInput(): StreamingBitrateInput {
  return {
    platform: 'twitch',
    resolution: '720p',
    customWidth: '',
    customHeight: '',
    videoBitrate: '3500',
    videoBitrateUnit: 'Kbps',
    frameRatePreset: '30',
    customFrameRate: '',
    audioPreset: '160',
    customAudioBitrate: '',
    uploadSpeed: '10',
    uploadSpeedUnit: 'Mbps',
    overheadPercent: String(DEFAULT_OVERHEAD_PERCENT),
    safetyFactor: String(DEFAULT_SAFETY_FACTOR),
  };
}

export function createBlankInput(): StreamingBitrateInput {
  return {
    platform: 'twitch',
    resolution: '720p',
    customWidth: '',
    customHeight: '',
    videoBitrate: '',
    videoBitrateUnit: 'Kbps',
    frameRatePreset: '30',
    customFrameRate: '',
    audioPreset: '160',
    customAudioBitrate: '',
    uploadSpeed: '',
    uploadSpeedUnit: 'Mbps',
    overheadPercent: String(DEFAULT_OVERHEAD_PERCENT),
    safetyFactor: String(DEFAULT_SAFETY_FACTOR),
  };
}
