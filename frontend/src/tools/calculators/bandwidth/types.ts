/**
 * Bandwidth Calculator — SI decimal file sizes; bit/byte speed rates.
 *
 * Internal: bytes + bits/s + seconds.
 * 1 KB = 1000 B … 1 byte = 8 bits.
 */

export const MODEL_NOTE =
  'T = (S×8)/R with S in bytes and R in bit/s. SI decimal: KB=10³ B. Speed units ending in bit/s are bits; B/s·KB/s·MB/s·GB/s are bytes. Estimates ignore protocol overhead and congestion.';

export const DISCLAIMER =
  'Theoretical transfer estimate. Real downloads are slower due to overhead, latency, server limits, and Wi-Fi congestion.';

export const GUIDANCE_NOTE =
  'Choose what to calculate, enter the other two values with units, and review the result. Defaults: 100 MB at 100 Mbit/s → 8 s.';

export type SolveFor = 'time' | 'speed' | 'size';

export type FileSizeUnit = 'B' | 'KB' | 'MB' | 'GB' | 'TB' | 'PB';

export type SpeedUnit =
  | 'bit/s'
  | 'Kbit/s'
  | 'Mbit/s'
  | 'Gbit/s'
  | 'Tbit/s'
  | 'B/s'
  | 'KB/s'
  | 'MB/s'
  | 'GB/s';

export const FILE_SIZE_UNITS: readonly FileSizeUnit[] = [
  'B',
  'KB',
  'MB',
  'GB',
  'TB',
  'PB',
];

export const SPEED_UNITS: readonly SpeedUnit[] = [
  'bit/s',
  'Kbit/s',
  'Mbit/s',
  'Gbit/s',
  'Tbit/s',
  'B/s',
  'KB/s',
  'MB/s',
  'GB/s',
];

export interface BandwidthInput {
  solveFor: SolveFor;
  fileSize: string;
  fileSizeUnit: FileSizeUnit;
  speed: string;
  speedUnit: SpeedUnit;
  hours: string;
  minutes: string;
  seconds: string;
}

export interface BandwidthResult {
  solveFor: SolveFor;
  fileSizeBytes: number;
  speedBitsPerSec: number;
  timeSeconds: number;
  displayFileSize: string;
  displaySpeed: string;
  displayTime: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type BwFieldErrors = {
  form?: string;
  fileSize?: string;
  speed?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  time?: string;
};

export function createEmptyInput(): BandwidthInput {
  return {
    solveFor: 'time',
    fileSize: '100',
    fileSizeUnit: 'MB',
    speed: '100',
    speedUnit: 'Mbit/s',
    hours: '0',
    minutes: '0',
    seconds: '8',
  };
}

export function createBlankInput(): BandwidthInput {
  return {
    solveFor: 'time',
    fileSize: '',
    fileSizeUnit: 'MB',
    speed: '',
    speedUnit: 'Mbit/s',
    hours: '',
    minutes: '',
    seconds: '',
  };
}
