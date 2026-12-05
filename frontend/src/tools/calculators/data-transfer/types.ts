/**
 * Data Transfer Calculator — time / speed / size.
 * SI decimal (KB=10³ B) and IEC binary (KiB=2¹⁰ B). Speeds: bit/s vs B/s.
 */

export const MODEL_NOTE =
  't=(S×8)/R with S in bytes and R in bit/s. SI: KB=10³ B. IEC: KiB=2¹⁰ B. Speed units ending in bit/s are bits; B/s·KB/s·MB/s·GB/s are bytes (×8). Theoretical—overhead not included.';

export const DISCLAIMER =
  'Theoretical transfer estimate. Real transfers are slower due to protocol overhead, congestion, Wi-Fi, and device storage limits.';

export const GUIDANCE_NOTE =
  'Choose what to calculate, enter the other two values with units. Default: 600 MB at 15 Mbit/s → 320 s (5 min 20 s), SI decimal.';

export type SolveFor = 'time' | 'speed' | 'size';

export type FileSizeUnit =
  | 'B'
  | 'KB'
  | 'MB'
  | 'GB'
  | 'TB'
  | 'PB'
  | 'KiB'
  | 'MiB'
  | 'GiB'
  | 'TiB'
  | 'PiB';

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
  'KiB',
  'MiB',
  'GiB',
  'TiB',
  'PiB',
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

export interface DataTransferInput {
  solveFor: SolveFor;
  fileSize: string;
  fileSizeUnit: FileSizeUnit;
  speed: string;
  speedUnit: SpeedUnit;
  hours: string;
  minutes: string;
  seconds: string;
}

export interface DataTransferResult {
  solveFor: SolveFor;
  fileSizeBytes: number;
  speedBitsPerSec: number;
  timeSeconds: number;
  displayFileSize: string;
  displaySpeed: string;
  displayTime: string;
  displayMbps: string;
  displayMBps: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type DtFieldErrors = {
  form?: string;
  fileSize?: string;
  speed?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  time?: string;
};

export function createEmptyInput(): DataTransferInput {
  return {
    solveFor: 'time',
    fileSize: '600',
    fileSizeUnit: 'MB',
    speed: '15',
    speedUnit: 'Mbit/s',
    hours: '0',
    minutes: '5',
    seconds: '20',
  };
}

export function createBlankInput(): DataTransferInput {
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
