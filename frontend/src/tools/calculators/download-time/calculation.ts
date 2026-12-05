import {
  DISCLAIMER,
  MODEL_NOTE,
  type DownloadTimeResult,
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
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  if (!(total > 0) || !Number.isFinite(total)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(total / 86400);
  let rem = total - days * 86400;
  const hours = Math.floor(rem / 3600);
  rem -= hours * 3600;
  const minutes = Math.floor(rem / 60);
  const seconds = rem - minutes * 60;
  return { days, hours, minutes, seconds };
}

/** T = (S × 8) / R */
export function calculateDownloadTime(
  sizeBytes: number,
  speedBps: number
): number {
  if (!(speedBps > 0)) return NaN;
  return (sizeBytes * 8) / speedBps;
}

/** R = (S × 8) / T */
export function calculateRequiredDownloadSpeed(
  sizeBytes: number,
  timeSeconds: number
): number {
  if (!(timeSeconds > 0)) return NaN;
  return (sizeBytes * 8) / timeSeconds;
}

/** S = (R × T) / 8 */
export function calculateDownloadableFileSize(
  speedBps: number,
  timeSeconds: number
): number {
  return (speedBps * timeSeconds) / 8;
}

export function formatDownloadDuration(totalSeconds: number): string {
  if (!(totalSeconds > 0) || !Number.isFinite(totalSeconds)) {
    return '0 seconds';
  }
  if (totalSeconds < 60) {
    const s = Number(totalSeconds.toFixed(totalSeconds < 10 ? 2 : 1));
    return s === 1 ? '1 second' : `${s} seconds`;
  }
  const { days, hours, minutes, seconds } = splitSeconds(totalSeconds);
  const secRounded = Math.round(seconds);
  const parts: string[] = [];
  if (days) parts.push(days === 1 ? '1 day' : `${days} days`);
  if (hours) parts.push(hours === 1 ? '1 hour' : `${hours} hours`);
  if (minutes) parts.push(minutes === 1 ? '1 minute' : `${minutes} minutes`);
  if (secRounded) {
    parts.push(secRounded === 1 ? '1 second' : `${secRounded} seconds`);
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

export function formatDownloadSpeed(bps: number): string {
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

export function generateDownloadTimeResult(opts: {
  solveFor: SolveFor;
  sizeBytes: number;
  speedBps: number;
  timeSeconds: number;
  fileSizeUnit: FileSizeUnit;
  speedUnit: SpeedUnit;
}): DownloadTimeResult {
  const { solveFor, fileSizeUnit, speedUnit } = opts;
  let outSize = opts.sizeBytes;
  let outSpeed = opts.speedBps;
  let outTime = opts.timeSeconds;

  if (solveFor === 'time') {
    outTime = calculateDownloadTime(opts.sizeBytes, opts.speedBps);
  } else if (solveFor === 'speed') {
    outSpeed = calculateRequiredDownloadSpeed(
      opts.sizeBytes,
      opts.timeSeconds
    );
  } else {
    outSize = calculateDownloadableFileSize(opts.speedBps, opts.timeSeconds);
  }

  const isIec = /iB$/.test(fileSizeUnit);
  const parts = splitSeconds(outTime);

  const displayFileSize =
    solveFor === 'size'
      ? formatFileSize(outSize, !isIec)
      : `${formatQty(convertBytesToFileSize(outSize, fileSizeUnit))} ${fileSizeUnit}`;

  const displaySpeed =
    solveFor === 'speed'
      ? formatDownloadSpeed(outSpeed)
      : `${formatQty(convertBitsPerSecondToSpeed(outSpeed, speedUnit))} ${speedUnit}`;

  const displayTime = formatDownloadDuration(outTime);

  return {
    solveFor,
    fileSizeBytes: outSize,
    speedBitsPerSec: outSpeed,
    timeSeconds: outTime,
    days: parts.days,
    hours: parts.hours,
    minutes: parts.minutes,
    secondsPart: parts.seconds,
    displayFileSize,
    displaySpeed,
    displayTime,
    displayMbps: `${formatQty(outSpeed / 1e6)} Mbit/s`,
    displayMBps: `${formatQty(outSpeed / 8 / 1e6)} MB/s`,
    summaryText: `${displayFileSize} · ${displaySpeed} · ${displayTime}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DownloadTimeResult,
  pageUrl: string
): string {
  return [
    result.summaryText,
    `Solved for ${result.solveFor}`,
    `${result.displayMbps} ≈ ${result.displayMBps}`,
    pageUrl,
  ].join('\n');
}
