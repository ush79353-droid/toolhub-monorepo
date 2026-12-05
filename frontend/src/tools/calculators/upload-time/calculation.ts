import {
  DISCLAIMER,
  MODEL_NOTE,
  type FileSizeUnit,
  type UploadSpeedUnit,
  type UploadTimeResult,
} from './types';

/** Binary file-size multipliers (1 KB = 1,024 B). */
const SIZE_TO_BYTES: Record<FileSizeUnit, number> = {
  B: 1,
  KB: 1024,
  MB: 1024 ** 2,
  GB: 1024 ** 3,
  TB: 1024 ** 4,
  PB: 1024 ** 5,
};

const BINARY_MB = 1024 ** 2;

/**
 * Convert upload speed into decimal MB/s (1 MB/s = 10⁶ B/s for bit→byte rates).
 * Kbps/Mbps/Gbps use SI decimal bit rates; byte rates use SI decimal bytes.
 */
const SPEED_TO_DECIMAL_MBPS: Record<UploadSpeedUnit, number> = {
  Kbps: 1 / 8000, // (1000 bit/s)/8 / 1e6
  Mbps: 1 / 8,
  Gbps: 1000 / 8,
  'B/s': 1 / 1e6,
  'KB/s': 1 / 1000, // 1000 B/s → 0.001 MB/s
  'MB/s': 1,
  'GB/s': 1000,
};

export function convertFileSizeToBytes(
  value: number,
  unit: FileSizeUnit
): number {
  return value * SIZE_TO_BYTES[unit];
}

export function convertBytesToFileSize(
  bytes: number,
  unit: FileSizeUnit
): number {
  return bytes / SIZE_TO_BYTES[unit];
}

/** Size expressed in binary megabytes (bytes / 1024²). */
export function convertFileSizeToBinaryMB(
  value: number,
  unit: FileSizeUnit
): number {
  return convertFileSizeToBytes(value, unit) / BINARY_MB;
}

export function convertUploadSpeedToDecimalMBps(
  value: number,
  unit: UploadSpeedUnit
): number {
  return value * SPEED_TO_DECIMAL_MBPS[unit];
}

/**
 * Upload time in seconds.
 * Worksheet: binary-MB size ÷ decimal-MB/s speed (matches Omega fixtures).
 */
export function calculateUploadTime(
  sizeBinaryMB: number,
  speedDecimalMBps: number
): number {
  if (!(speedDecimalMBps > 0)) return NaN;
  return sizeBinaryMB / speedDecimalMBps;
}

export function convertMbpsToMBps(mbps: number): number {
  return mbps / 8;
}

export function convertMBpsToMbps(mbps: number): number {
  return mbps * 8;
}

export function splitUploadDuration(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  if (!(totalSeconds > 0) || !Number.isFinite(totalSeconds)) {
    return { hours: 0, minutes: 0, seconds: 0 };
  }
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds - hours * 3600 - minutes * 60;
  return { hours, minutes, seconds };
}

export function formatUploadDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return '0 seconds';
  }
  if (totalSeconds === 0) return '0 seconds';
  if (totalSeconds < 1) {
    const ms = totalSeconds * 1000;
    if (ms < 1) {
      return `${Number(totalSeconds.toPrecision(3))} seconds`;
    }
    return `${Number(ms.toPrecision(3))} ms (${Number(totalSeconds.toPrecision(3))} s)`;
  }
  if (totalSeconds < 60) {
    const s = Number(totalSeconds.toFixed(totalSeconds < 10 ? 2 : 1));
    return s === 1 ? '1 second' : `${s} seconds`;
  }
  const { hours, minutes, seconds } = splitUploadDuration(totalSeconds);
  const secRounded = Math.round(seconds);
  const parts: string[] = [];
  if (hours) parts.push(hours === 1 ? '1 hour' : `${hours} hours`);
  if (minutes) parts.push(minutes === 1 ? '1 minute' : `${minutes} minutes`);
  if (secRounded || parts.length === 0) {
    parts.push(secRounded === 1 ? '1 second' : `${secRounded} seconds`);
  }
  return parts.join(', ');
}

function formatQty(n: number): string {
  if (!(n > 0) || !Number.isFinite(n)) return '0';
  if (n >= 100) return String(Math.round(n * 1000) / 1000);
  return String(Number(n.toPrecision(6)));
}

export function formatSecondsField(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0';
  if (seconds === 0) return '0';
  if (seconds < 1) return String(Number(seconds.toPrecision(3)));
  if (Number.isInteger(seconds)) return String(seconds);
  return String(Number(seconds.toFixed(1)));
}

export function generateUploadTimeResult(opts: {
  fileSize: number;
  fileSizeUnit: FileSizeUnit;
  uploadSpeed: number;
  uploadSpeedUnit: UploadSpeedUnit;
}): UploadTimeResult {
  const fileSizeBytes = convertFileSizeToBytes(
    opts.fileSize,
    opts.fileSizeUnit
  );
  const fileSizeBinaryMB = convertFileSizeToBinaryMB(
    opts.fileSize,
    opts.fileSizeUnit
  );
  const uploadSpeedDecimalMBps = convertUploadSpeedToDecimalMBps(
    opts.uploadSpeed,
    opts.uploadSpeedUnit
  );
  const timeSeconds = calculateUploadTime(
    fileSizeBinaryMB,
    uploadSpeedDecimalMBps
  );
  const parts = splitUploadDuration(timeSeconds);

  const displayFileSize = `${formatQty(opts.fileSize)} ${opts.fileSizeUnit}`;
  const displayUploadSpeed = `${formatQty(opts.uploadSpeed)} ${opts.uploadSpeedUnit}`;
  const displayTime = formatUploadDuration(timeSeconds);

  return {
    fileSizeBytes,
    fileSizeBinaryMB,
    uploadSpeedDecimalMBps,
    timeSeconds,
    hours: parts.hours,
    minutes: parts.minutes,
    secondsPart: parts.seconds,
    displayFileSize,
    displayUploadSpeed,
    displayTime,
    displayHours: String(parts.hours),
    displayMinutes: String(parts.minutes),
    displaySeconds: formatSecondsField(parts.seconds),
    summaryText: `${displayFileSize} at ${displayUploadSpeed} → ${displayTime}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: UploadTimeResult,
  pageUrl: string
): string {
  return [
    result.summaryText,
    `Hours ${result.displayHours} · Minutes ${result.displayMinutes} · Seconds ${result.displaySeconds}`,
    pageUrl,
  ].join('\n');
}

/** Preserve underlying bytes when switching file-size unit. */
export function convertFileSizeUnitValue(
  value: number,
  from: FileSizeUnit,
  to: FileSizeUnit
): number {
  if (from === to) return value;
  const bytes = convertFileSizeToBytes(value, from);
  return convertBytesToFileSize(bytes, to);
}
