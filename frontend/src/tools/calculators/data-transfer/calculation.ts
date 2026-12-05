import {
  DISCLAIMER,
  MODEL_NOTE,
  type DataTransferResult,
  type FileSizeUnit,
  type SolveFor,
  type SpeedUnit,
} from './types';

const SIZE_TO_BYTES: Record<FileSizeUnit, number> = {
  B: 1,
  KB: 1e3,
  MB: 1e6,
  GB: 1e9,
  TB: 1e12,
  PB: 1e15,
  KiB: 1024,
  MiB: 1024 ** 2,
  GiB: 1024 ** 3,
  TiB: 1024 ** 4,
  PiB: 1024 ** 5,
};

const SPEED_TO_BPS: Record<SpeedUnit, number> = {
  'bit/s': 1,
  'Kbit/s': 1e3,
  'Mbit/s': 1e6,
  'Gbit/s': 1e9,
  'Tbit/s': 1e12,
  'B/s': 8,
  'KB/s': 8e3,
  'MB/s': 8e6,
  'GB/s': 8e9,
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

export function convertSpeedToBitsPerSecond(
  value: number,
  unit: SpeedUnit
): number {
  return value * SPEED_TO_BPS[unit];
}

export function convertSpeedToBytesPerSecond(
  value: number,
  unit: SpeedUnit
): number {
  return convertSpeedToBitsPerSecond(value, unit) / 8;
}

export function convertBitsPerSecondToSpeed(
  bps: number,
  unit: SpeedUnit
): number {
  return bps / SPEED_TO_BPS[unit];
}

export function convertDurationToSeconds(
  hours: number,
  minutes: number,
  seconds: number
): number {
  return hours * 3600 + minutes * 60 + seconds;
}

export function splitSeconds(total: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  if (!(total > 0) || !Number.isFinite(total)) {
    return { hours: 0, minutes: 0, seconds: 0 };
  }
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total - h * 3600 - m * 60;
  return { hours: h, minutes: m, seconds: s };
}

/** t = (S × 8) / R */
export function calculateTransferTime(
  sizeBytes: number,
  speedBps: number
): number {
  if (!(speedBps > 0)) return NaN;
  return (sizeBytes * 8) / speedBps;
}

/** R = (S × 8) / t */
export function calculateTransferSpeed(
  sizeBytes: number,
  timeSeconds: number
): number {
  if (!(timeSeconds > 0)) return NaN;
  return (sizeBytes * 8) / timeSeconds;
}

/** S = (R × t) / 8 */
export function calculateTransferredData(
  speedBps: number,
  timeSeconds: number
): number {
  return (speedBps * timeSeconds) / 8;
}

export function formatTransferDuration(totalSeconds: number): string {
  if (!(totalSeconds > 0) || !Number.isFinite(totalSeconds)) {
    return '0 seconds';
  }
  if (totalSeconds < 60) {
    const s = Number(totalSeconds.toFixed(totalSeconds < 10 ? 2 : 1));
    return s === 1 ? '1 second' : `${s} seconds`;
  }
  const days = Math.floor(totalSeconds / 86400);
  let rem = totalSeconds - days * 86400;
  const hours = Math.floor(rem / 3600);
  rem -= hours * 3600;
  const minutes = Math.floor(rem / 60);
  const seconds = Math.round(rem - minutes * 60);
  const parts: string[] = [];
  if (days) parts.push(days === 1 ? '1 day' : `${days} days`);
  if (hours) parts.push(hours === 1 ? '1 hour' : `${hours} hours`);
  if (minutes) parts.push(minutes === 1 ? '1 minute' : `${minutes} minutes`);
  if (seconds && !days) {
    parts.push(seconds === 1 ? '1 second' : `${seconds} seconds`);
  }
  return parts.join(' ') || '0 seconds';
}

function formatQty(n: number): string {
  if (!(n > 0) || !Number.isFinite(n)) return '0';
  if (n >= 100) return String(Math.round(n * 1000) / 1000);
  return String(Number(n.toPrecision(6)));
}

export function formatFileSize(bytes: number, preferSi = true): string {
  if (!(bytes > 0) || !Number.isFinite(bytes)) return '0 B';
  const units: FileSizeUnit[] = preferSi
    ? ['PB', 'TB', 'GB', 'MB', 'KB', 'B']
    : ['PiB', 'TiB', 'GiB', 'MiB', 'KiB', 'B'];
  for (const u of units) {
    const v = bytes / SIZE_TO_BYTES[u];
    if (v >= 1 || u === 'B') {
      return `${formatQty(v)} ${u}`;
    }
  }
  return `${bytes} B`;
}

export function formatBandwidth(bps: number): string {
  if (!(bps > 0) || !Number.isFinite(bps)) return '0 bit/s';
  const bitUnits: SpeedUnit[] = [
    'Tbit/s',
    'Gbit/s',
    'Mbit/s',
    'Kbit/s',
    'bit/s',
  ];
  for (const u of bitUnits) {
    const v = bps / SPEED_TO_BPS[u];
    if (v >= 1 || u === 'bit/s') {
      return `${formatQty(v)} ${u}`;
    }
  }
  return `${bps} bit/s`;
}

export function generateDataTransferResult(opts: {
  solveFor: SolveFor;
  sizeBytes: number;
  speedBps: number;
  timeSeconds: number;
  fileSizeUnit: FileSizeUnit;
  speedUnit: SpeedUnit;
}): DataTransferResult {
  const { solveFor, fileSizeUnit, speedUnit } = opts;
  let outSize = opts.sizeBytes;
  let outSpeed = opts.speedBps;
  let outTime = opts.timeSeconds;

  if (solveFor === 'time') {
    outTime = calculateTransferTime(opts.sizeBytes, opts.speedBps);
  } else if (solveFor === 'speed') {
    outSpeed = calculateTransferSpeed(opts.sizeBytes, opts.timeSeconds);
  } else {
    outSize = calculateTransferredData(opts.speedBps, opts.timeSeconds);
  }

  const isIec = fileSizeUnit.endsWith('iB') || fileSizeUnit === 'KiB';

  const displayFileSize =
    solveFor === 'size'
      ? formatFileSize(outSize, !isIec)
      : `${formatQty(convertBytesToFileSize(outSize, fileSizeUnit))} ${fileSizeUnit}`;

  const displaySpeed =
    solveFor === 'speed'
      ? formatBandwidth(outSpeed)
      : `${formatQty(convertBitsPerSecondToSpeed(outSpeed, speedUnit))} ${speedUnit}`;

  const displayTime = formatTransferDuration(outTime);
  const displayMbps = `${formatQty(outSpeed / 1e6)} Mbit/s`;
  const displayMBps = `${formatQty(outSpeed / 8 / 1e6)} MB/s`;

  return {
    solveFor,
    fileSizeBytes: outSize,
    speedBitsPerSec: outSpeed,
    timeSeconds: outTime,
    displayFileSize,
    displaySpeed,
    displayTime,
    displayMbps,
    displayMBps,
    summaryText: `${displayFileSize} · ${displaySpeed} · ${displayTime}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DataTransferResult,
  pageUrl: string
): string {
  return [
    result.summaryText,
    `Solved for ${result.solveFor}`,
    `${result.displayMbps} ≈ ${result.displayMBps}`,
    pageUrl,
  ].join('\n');
}
