import {
  DISCLAIMER,
  MODEL_NOTE,
  type BandwidthResult,
  type FileSizeUnit,
  type SolveFor,
  type SpeedUnit,
} from './types';

const SI: Record<FileSizeUnit, number> = {
  B: 1,
  KB: 1e3,
  MB: 1e6,
  GB: 1e9,
  TB: 1e12,
  PB: 1e15,
};

/** Multiplier to convert one unit of speed into bits/s. */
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
  return value * SI[unit];
}

export function convertBytesToFileSize(
  bytes: number,
  unit: FileSizeUnit
): number {
  return bytes / SI[unit];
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

export function convertTimeToSeconds(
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

/** T = (S × 8) / R  — S bytes, R bit/s → seconds. */
export function calculateDownloadTime(
  sizeBytes: number,
  speedBps: number
): number {
  if (!(speedBps > 0)) return NaN;
  return (sizeBytes * 8) / speedBps;
}

/** R = (S × 8) / T */
export function calculateDownloadSpeed(
  sizeBytes: number,
  timeSeconds: number
): number {
  if (!(timeSeconds > 0)) return NaN;
  return (sizeBytes * 8) / timeSeconds;
}

/** S = (R × T) / 8 → bytes */
export function calculateTransferredData(
  speedBps: number,
  timeSeconds: number
): number {
  return (speedBps * timeSeconds) / 8;
}

export function formatDownloadTime(totalSeconds: number): string {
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

export function formatFileSize(bytes: number): string {
  if (!(bytes > 0) || !Number.isFinite(bytes)) return '0 B';
  const units: FileSizeUnit[] = ['PB', 'TB', 'GB', 'MB', 'KB', 'B'];
  for (const u of units) {
    const v = bytes / SI[u];
    if (v >= 1 || u === 'B') {
      const rounded =
        v >= 100 ? Math.round(v) : Number(v.toPrecision(4));
      return `${rounded} ${u}`;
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
      const rounded =
        v >= 100 ? Math.round(v) : Number(v.toPrecision(4));
      return `${rounded} ${u}`;
    }
  }
  return `${bps} bit/s`;
}

export function generateBandwidthResult(opts: {
  solveFor: SolveFor;
  sizeBytes: number;
  speedBps: number;
  timeSeconds: number;
  fileSizeUnit: FileSizeUnit;
  speedUnit: SpeedUnit;
}): BandwidthResult {
  const {
    solveFor,
    sizeBytes,
    speedBps,
    timeSeconds,
    fileSizeUnit,
    speedUnit,
  } = opts;

  let outSize = sizeBytes;
  let outSpeed = speedBps;
  let outTime = timeSeconds;

  if (solveFor === 'time') {
    outTime = calculateDownloadTime(sizeBytes, speedBps);
  } else if (solveFor === 'speed') {
    outSpeed = calculateDownloadSpeed(sizeBytes, timeSeconds);
  } else {
    outSize = calculateTransferredData(speedBps, timeSeconds);
  }

  const displayFileSize =
    solveFor === 'size'
      ? formatFileSize(outSize)
      : `${Number(convertBytesToFileSize(outSize, fileSizeUnit).toPrecision(6))} ${fileSizeUnit}`;

  const displaySpeed =
    solveFor === 'speed'
      ? formatBandwidth(outSpeed)
      : `${Number(convertBitsPerSecondToSpeed(outSpeed, speedUnit).toPrecision(6))} ${speedUnit}`;

  const displayTime =
    solveFor === 'time'
      ? formatDownloadTime(outTime)
      : formatDownloadTime(outTime);

  return {
    solveFor,
    fileSizeBytes: outSize,
    speedBitsPerSec: outSpeed,
    timeSeconds: outTime,
    displayFileSize,
    displaySpeed,
    displayTime,
    summaryText: `${displayFileSize} · ${displaySpeed} · ${displayTime}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BandwidthResult,
  pageUrl: string
): string {
  return [result.summaryText, `Solved for ${result.solveFor}`, pageUrl].join(
    '\n'
  );
}
