import type { StorageUnit } from './types';

/** Decimal SI: 1 TB = 1000³ B. Binary IEC: 1 TiB = 1024⁴ B. */
export function storageToBytes(value: number, unit: StorageUnit): number {
  switch (unit) {
    case 'B':
      return value;
    case 'KB':
      return value * 1e3;
    case 'MB':
      return value * 1e6;
    case 'GB':
      return value * 1e9;
    case 'TB':
      return value * 1e12;
    case 'PB':
      return value * 1e15;
    case 'KiB':
      return value * 1024;
    case 'MiB':
      return value * 1024 ** 2;
    case 'GiB':
      return value * 1024 ** 3;
    case 'TiB':
      return value * 1024 ** 4;
    case 'PiB':
      return value * 1024 ** 5;
  }
}

export function bytesToStorage(bytes: number, unit: StorageUnit): number {
  switch (unit) {
    case 'B':
      return bytes;
    case 'KB':
      return bytes / 1e3;
    case 'MB':
      return bytes / 1e6;
    case 'GB':
      return bytes / 1e9;
    case 'TB':
      return bytes / 1e12;
    case 'PB':
      return bytes / 1e15;
    case 'KiB':
      return bytes / 1024;
    case 'MiB':
      return bytes / 1024 ** 2;
    case 'GiB':
      return bytes / 1024 ** 3;
    case 'TiB':
      return bytes / 1024 ** 4;
    case 'PiB':
      return bytes / 1024 ** 5;
  }
}

export function convertDisplayedStorage(
  raw: string,
  from: StorageUnit,
  to: StorageUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const bytes = storageToBytes(n, from);
  return String(parseFloat(bytesToStorage(bytes, to).toPrecision(8)));
}
