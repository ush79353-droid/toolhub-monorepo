/**
 * Download Time Calculator — time / required speed / downloadable size.
 * SI decimal (KB=10³ B) and IEC binary (KiB=2¹⁰ B). Speeds: bit/s vs B/s.
 */

export const MODEL_NOTE =
  'T=(S×8)/R with S in bytes and R in bit/s. SI: KB=10³ B. IEC: KiB=2¹⁰ B. bit/s units are bits; B/s·KB/s·MB/s·GB/s are bytes (×8). Estimate—overhead not included.';

export const DISCLAIMER =
  'Theoretical download estimate. Real downloads are slower due to protocol overhead, congestion, Wi-Fi, and server limits.';

export const GUIDANCE_NOTE =
  'Choose what to calculate, enter the other two values with units. Default: 1 GB at 100 Mbit/s → 80 s (SI decimal).';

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

export interface DownloadTimeInput {
  solveFor: SolveFor;
  fileSize: string;
  fileSizeUnit: FileSizeUnit;
  speed: string;
  speedUnit: SpeedUnit;
  hours: string;
  minutes: string;
  seconds: string;
}

export interface DownloadTimeResult {
  solveFor: SolveFor;
  fileSizeBytes: number;
  speedBitsPerSec: number;
  timeSeconds: number;
  days: number;
  hours: number;
  minutes: number;
  secondsPart: number;
  displayFileSize: string;
  displaySpeed: string;
  displayTime: string;
  displayMbps: string;
  displayMBps: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type DlFieldErrors = {
  form?: string;
  fileSize?: string;
  speed?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  time?: string;
};

export function createEmptyInput(): DownloadTimeInput {
  return {
    solveFor: 'time',
    fileSize: '1',
    fileSizeUnit: 'GB',
    speed: '100',
    speedUnit: 'Mbit/s',
    hours: '0',
    minutes: '1',
    seconds: '20',
  };
}

export function createBlankInput(): DownloadTimeInput {
  return {
    solveFor: 'time',
    fileSize: '',
    fileSizeUnit: 'GB',
    speed: '',
    speedUnit: 'Mbit/s',
    hours: '',
    minutes: '',
    seconds: '',
  };
}
