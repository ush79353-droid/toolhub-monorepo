import type { FreqUnit } from './types';

/**
 * Convert displayed frequency to effective data rate (MT/s).
 * MT/s = data rate. MHz/GHz = DDR memory clock → data rate = 2 × clock.
 */
export function toDataRateMTs(value: number, unit: FreqUnit): number {
  switch (unit) {
    case 'mts':
      return value;
    case 'mhz':
      return value * 2;
    case 'ghz':
      return value * 1000 * 2;
  }
}

export function fromDataRateMTs(dataRateMTs: number, unit: FreqUnit): number {
  switch (unit) {
    case 'mts':
      return dataRateMTs;
    case 'mhz':
      return dataRateMTs / 2;
    case 'ghz':
      return dataRateMTs / 2 / 1000;
  }
}

export function convertDisplayedFrequency(
  raw: string,
  from: FreqUnit,
  to: FreqUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const mts = toDataRateMTs(n, from);
  return String(parseFloat(fromDataRateMTs(mts, to).toPrecision(8)));
}
