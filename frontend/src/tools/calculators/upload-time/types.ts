/**
 * Upload Time Calculator — binary file sizes (1024) + decimal network speeds.
 *
 * Worksheet model matching Omega QA fixtures:
 * time = (size in binary MB) / (speed in decimal MB/s).
 * Mbps→MB/s uses ÷8; do not confuse Mbps with MB/s.
 */

export const MODEL_NOTE =
  'Upload time = file size ÷ upload speed after converting to binary MB and decimal MB/s. File units use 1 KB=1,024 B. Bit rates use 1 Mbps=10⁶ bit/s; MB/s = Mbps÷8. Estimate—overhead not included.';

export const DISCLAIMER =
  'Theoretical upload estimate. Real uploads are slower due to protocol overhead, congestion, Wi-Fi, server limits, and other devices on the network.';

export const GUIDANCE_NOTE =
  'Enter file size and upload speed with units. Defaults: 40 MB at 2 MB/s → 20 seconds. Changing file-size units preserves the underlying byte amount.';

export type FileSizeUnit = 'B' | 'KB' | 'MB' | 'GB' | 'TB' | 'PB';

export type UploadSpeedUnit =
  | 'Kbps'
  | 'Mbps'
  | 'Gbps'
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

export const UPLOAD_SPEED_UNITS: readonly UploadSpeedUnit[] = [
  'Kbps',
  'Mbps',
  'Gbps',
  'B/s',
  'KB/s',
  'MB/s',
  'GB/s',
];

export interface UploadTimeInput {
  fileSize: string;
  fileSizeUnit: FileSizeUnit;
  uploadSpeed: string;
  uploadSpeedUnit: UploadSpeedUnit;
}

export interface UploadTimeResult {
  fileSizeBytes: number;
  fileSizeBinaryMB: number;
  uploadSpeedDecimalMBps: number;
  timeSeconds: number;
  hours: number;
  minutes: number;
  secondsPart: number;
  displayFileSize: string;
  displayUploadSpeed: string;
  displayTime: string;
  displayHours: string;
  displayMinutes: string;
  displaySeconds: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type UtFieldErrors = {
  form?: string;
  fileSize?: string;
  uploadSpeed?: string;
};

export function createEmptyInput(): UploadTimeInput {
  return {
    fileSize: '40',
    fileSizeUnit: 'MB',
    uploadSpeed: '2',
    uploadSpeedUnit: 'MB/s',
  };
}

export function createBlankInput(): UploadTimeInput {
  return {
    fileSize: '',
    fileSizeUnit: 'MB',
    uploadSpeed: '',
    uploadSpeedUnit: 'Mbps',
  };
}
