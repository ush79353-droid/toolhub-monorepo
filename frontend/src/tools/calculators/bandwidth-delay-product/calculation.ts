import {
  DISCLAIMER,
  MODEL_NOTE,
  type BandwidthUnit,
  type BdpResult,
  type BdpUnit,
  type RttUnit,
} from './types';

/** Multiplier: one unit of bandwidth → bits/s. */
const BW_TO_BPS: Record<BandwidthUnit, number> = {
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

/** Multiplier: one unit of RTT → seconds. */
const RTT_TO_SEC: Record<RttUnit, number> = {
  ns: 1e-9,
  'μs': 1e-6,
  ms: 1e-3,
  s: 1,
  min: 60,
};

/** Divisor: bits → selected BDP unit (SI decimal). */
const BITS_PER_UNIT: Record<BdpUnit, number> = {
  bit: 1,
  Kbit: 1e3,
  Mbit: 1e6,
  Gbit: 1e9,
  byte: 8,
  KB: 8e3,
  MB: 8e6,
  GB: 8e9,
};

export function convertBandwidthToBitsPerSecond(
  value: number,
  unit: BandwidthUnit
): number {
  return value * BW_TO_BPS[unit];
}

export function convertRTTToSeconds(value: number, unit: RttUnit): number {
  return value * RTT_TO_SEC[unit];
}

export function convertBitsToOutputUnit(bits: number, unit: BdpUnit): number {
  return bits / BITS_PER_UNIT[unit];
}

/** BDP (bits) = Bandwidth (bit/s) × RTT (s). */
export function calculateBandwidthDelayProduct(
  bandwidthBps: number,
  rttSeconds: number
): number {
  return bandwidthBps * rttSeconds;
}

export function formatNumber(n: number): string {
  if (!(n > 0) || !Number.isFinite(n)) return '0';
  if (n >= 100) return String(Math.round(n * 1000) / 1000);
  return String(Number(n.toPrecision(6)));
}

export function formatBDPResult(bits: number, unit: BdpUnit): string {
  const v = convertBitsToOutputUnit(bits, unit);
  return formatNumber(v);
}

export function formatEquivalentBytes(bits: number): string {
  const bytes = bits / 8;
  if (!(bytes > 0) || !Number.isFinite(bytes)) return '0 byte';
  const units: { u: BdpUnit; label: string; div: number }[] = [
    { u: 'GB', label: 'GB', div: 1e9 },
    { u: 'MB', label: 'MB', div: 1e6 },
    { u: 'KB', label: 'KB', div: 1e3 },
    { u: 'byte', label: 'byte', div: 1 },
  ];
  for (const { label, div } of units) {
    const v = bytes / div;
    if (v >= 1 || label === 'byte') {
      return `${formatNumber(v)} ${label}${v === 1 && label === 'byte' ? '' : label === 'byte' ? 's' : ''}`;
    }
  }
  return `${formatNumber(bytes)} bytes`;
}

export function generateBdpResult(
  bandwidthBps: number,
  rttSeconds: number,
  bdpUnit: BdpUnit
): BdpResult {
  const bdpBits = calculateBandwidthDelayProduct(bandwidthBps, rttSeconds);
  const displayValue = formatBDPResult(bdpBits, bdpUnit);
  const equivalentBytes = formatEquivalentBytes(bdpBits);
  return {
    bdpBits,
    displayValue,
    displayUnit: bdpUnit,
    equivalentBytes,
    summaryText: `${displayValue} ${bdpUnit} (${equivalentBytes})`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BdpResult,
  bandwidth: string,
  bandwidthUnit: BandwidthUnit,
  rtt: string,
  rttUnit: RttUnit,
  pageUrl: string
): string {
  return [
    `Bandwidth: ${bandwidth} ${bandwidthUnit}`,
    `RTT: ${rtt} ${rttUnit}`,
    `BDP: ${result.summaryText}`,
    pageUrl,
  ].join('\n');
}
