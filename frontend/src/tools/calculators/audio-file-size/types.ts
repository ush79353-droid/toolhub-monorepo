/**
 * Audio File Size Calculator — uncompressed PCM estimates.
 */

export type BitDepthOption = 8 | 16 | 24 | 32 | '32float';

export type DurationUnit = 'seconds' | 'minutes' | 'hours';

export type SampleRatePreset =
  | 8000
  | 11025
  | 22050
  | 32000
  | 44100
  | 48000
  | 88200
  | 96000
  | 176400
  | 192000
  | 'custom';

export type ChannelOption = 1 | 2 | 4 | 6 | 8;

export type UnitSystem = 'decimal' | 'binary';

export type QualityPreset =
  | 'custom'
  | 'low'
  | 'standard'
  | 'cd'
  | 'hires'
  | 'pro';

export const MODEL_NOTE =
  'Estimates uncompressed PCM payload size: bits = bitDepth × sampleRate × duration × channels. Does not include container headers or compressed codecs (MP3/AAC/FLAC). 32-bit float uses 32 bits per sample for storage sizing.';

export const DISCLAIMER =
  'Educational PCM estimate only. Real WAV/AIFF/MP3/AAC/FLAC files differ due to headers, metadata, and compression.';

export const GUIDANCE_NOTE =
  'Choose bit depth, length, sample rate, and channels. Optionally pick a quality preset. Results update as you change inputs. Switch Decimal (KB/MB) vs Binary (KiB/MiB) for display units.';

export const BIT_DEPTH_OPTIONS: readonly {
  value: BitDepthOption;
  label: string;
  bits: number;
}[] = [
  { value: 8, label: '8-bit', bits: 8 },
  { value: 16, label: '16-bit (CD quality)', bits: 16 },
  { value: 24, label: '24-bit', bits: 24 },
  { value: 32, label: '32-bit', bits: 32 },
  { value: '32float', label: '32-bit float', bits: 32 },
];

export const DURATION_UNITS: readonly {
  value: DurationUnit;
  label: string;
}[] = [
  { value: 'seconds', label: 'Seconds' },
  { value: 'minutes', label: 'Minutes' },
  { value: 'hours', label: 'Hours' },
];

export const SAMPLE_RATE_OPTIONS: readonly {
  value: SampleRatePreset;
  label: string;
}[] = [
  { value: 8000, label: '8 kHz' },
  { value: 11025, label: '11.025 kHz' },
  { value: 22050, label: '22.05 kHz' },
  { value: 32000, label: '32 kHz' },
  { value: 44100, label: '44.1 kHz' },
  { value: 48000, label: '48 kHz' },
  { value: 88200, label: '88.2 kHz' },
  { value: 96000, label: '96 kHz' },
  { value: 176400, label: '176.4 kHz' },
  { value: 192000, label: '192 kHz' },
  { value: 'custom', label: 'Custom (Hz)' },
];

export const CHANNEL_OPTIONS: readonly {
  value: ChannelOption;
  label: string;
}[] = [
  { value: 1, label: '1 (Mono)' },
  { value: 2, label: '2 (Stereo)' },
  { value: 4, label: '4 channels' },
  { value: 6, label: '5.1 Surround (6 channels)' },
  { value: 8, label: '7.1 Surround (8 channels)' },
];

export const QUALITY_PRESETS: readonly {
  value: QualityPreset;
  label: string;
  bitDepth: BitDepthOption;
  sampleRateHz: number;
  channels: ChannelOption;
}[] = [
  {
    value: 'low',
    label: 'Low quality',
    bitDepth: 8,
    sampleRateHz: 22050,
    channels: 1,
  },
  {
    value: 'standard',
    label: 'Standard',
    bitDepth: 16,
    sampleRateHz: 44100,
    channels: 2,
  },
  {
    value: 'cd',
    label: 'CD quality',
    bitDepth: 16,
    sampleRateHz: 44100,
    channels: 2,
  },
  {
    value: 'hires',
    label: 'High resolution',
    bitDepth: 24,
    sampleRateHz: 96000,
    channels: 2,
  },
  {
    value: 'pro',
    label: 'Professional',
    bitDepth: 24,
    sampleRateHz: 192000,
    channels: 2,
  },
  { value: 'custom', label: 'Custom settings', bitDepth: 16, sampleRateHz: 44100, channels: 2 },
];

export interface AudioFileSizeInput {
  qualityPreset: QualityPreset;
  bitDepth: BitDepthOption;
  duration: string;
  durationUnit: DurationUnit;
  sampleRatePreset: SampleRatePreset;
  customSampleRateHz: string;
  channels: ChannelOption;
  unitSystem: UnitSystem;
}

export interface AudioFileSizeResult {
  bitDepthBits: number;
  sampleRateHz: number;
  durationSeconds: number;
  channels: number;
  bitRateBps: number;
  totalBits: number;
  totalBytes: number;
  bitRateLabel: string;
  fileSizeLabel: string;
  unitSystemLabel: string;
  breakdown: readonly { label: string; value: string }[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type AfsFieldErrors = {
  duration?: string;
  sampleRate?: string;
  form?: string;
};

export function createEmptyInput(): AudioFileSizeInput {
  return {
    qualityPreset: 'cd',
    bitDepth: 16,
    duration: '1',
    durationUnit: 'minutes',
    sampleRatePreset: 44100,
    customSampleRateHz: '44100',
    channels: 2,
    unitSystem: 'decimal',
  };
}

export function createBlankInput(): AudioFileSizeInput {
  return {
    qualityPreset: 'custom',
    bitDepth: 16,
    duration: '',
    durationUnit: 'minutes',
    sampleRatePreset: 44100,
    customSampleRateHz: '',
    channels: 2,
    unitSystem: 'decimal',
  };
}

export function bitDepthBits(option: BitDepthOption): number {
  return BIT_DEPTH_OPTIONS.find((o) => o.value === option)?.bits ?? 16;
}
