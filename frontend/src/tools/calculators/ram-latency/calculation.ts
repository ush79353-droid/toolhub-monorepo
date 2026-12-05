/**
 * RAM latency — pure engine (DDR: clock ≈ data_rate/2).
 *
 * CAS latency (ns) = (CL × 2000) / data_rate_MT/s
 *                  = CL × tCK,  tCK = 1000 / clock_MHz, clock = data_rate/2
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type RamLatencyInput,
  type RamLatencyResult,
} from './types';
import { toDataRateMTs } from './units';

function trimNum(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '—';
  return String(parseFloat(n.toPrecision(digits)));
}

export function calculateMemoryClock(dataRateMTs: number): number {
  if (!(dataRateMTs > 0)) throw new Error('Data rate must be greater than zero.');
  return dataRateMTs / 2;
}

export function calculateClockCycleTime(clockMhz: number): number {
  if (!(clockMhz > 0)) throw new Error('Memory clock must be greater than zero.');
  return 1000 / clockMhz;
}

/** CAS latency in ns from CL cycles and data rate MT/s. */
export function calculateRAMLatency(
  casLatencyCycles: number,
  dataRateMTs: number
): number {
  if (!(casLatencyCycles > 0)) {
    throw new Error('CAS latency must be greater than zero.');
  }
  if (!(dataRateMTs > 0)) {
    throw new Error('Data rate must be greater than zero.');
  }
  return (casLatencyCycles * 2000) / dataRateMTs;
}

export function calculateTimingDuration(
  cycles: number,
  tckNs: number
): number {
  if (!(cycles >= 0)) throw new Error('Timing cycles cannot be negative.');
  if (!(tckNs > 0)) throw new Error('Clock cycle time must be positive.');
  return cycles * tckNs;
}

/** Theoretical peak bandwidth for one 64-bit channel (MB/s). */
export function calculateMemoryBandwidth(dataRateMTs: number): number {
  if (!(dataRateMTs > 0)) throw new Error('Data rate must be greater than zero.');
  return dataRateMTs * 8;
}

export function convertRamLatency(
  input: RamLatencyInput
): RamLatencyResult | { error: string } {
  const freq = Number(input.frequency);
  const cl = Number(input.casLatency);

  if (!(freq > 0) || !Number.isFinite(freq)) {
    return { error: 'Memory frequency must be greater than zero.' };
  }
  if (!(cl > 0) || !Number.isFinite(cl)) {
    return { error: 'CAS latency must be greater than zero.' };
  }

  const dataRateMTs = toDataRateMTs(freq, input.frequencyUnit);
  if (!(dataRateMTs > 0)) {
    return { error: 'Effective data rate must be greater than zero.' };
  }

  let clockMhz: number;
  let tckNs: number;
  let casLatencyNs: number;
  try {
    clockMhz = calculateMemoryClock(dataRateMTs);
    tckNs = calculateClockCycleTime(clockMhz);
    casLatencyNs = calculateRAMLatency(cl, dataRateMTs);
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'RAM latency calculation failed.',
    };
  }

  const parseOptionalCycles = (
    raw: string,
    label: string
  ): number | null | { error: string } => {
    const t = raw.trim();
    if (t === '') return null;
    const n = Number(t);
    if (!Number.isFinite(n) || n < 0) {
      return { error: `${label} must be a non-negative number when provided.` };
    }
    return n;
  };

  const trcd = parseOptionalCycles(input.tRCD, 'tRCD');
  if (trcd && typeof trcd === 'object' && 'error' in trcd) return trcd;
  const trp = parseOptionalCycles(input.tRP, 'tRP');
  if (trp && typeof trp === 'object' && 'error' in trp) return trp;
  const tras = parseOptionalCycles(input.tRAS, 'tRAS');
  if (tras && typeof tras === 'object' && 'error' in tras) return tras;

  const tRCDNs =
    typeof trcd === 'number' ? calculateTimingDuration(trcd, tckNs) : null;
  const tRPNs =
    typeof trp === 'number' ? calculateTimingDuration(trp, tckNs) : null;
  const tRASNs =
    typeof tras === 'number' ? calculateTimingDuration(tras, tckNs) : null;

  let timingSumCycles: number | null = null;
  if (
    typeof trcd === 'number' &&
    typeof trp === 'number' &&
    typeof tras === 'number'
  ) {
    timingSumCycles = cl + trcd + trp + tras;
  }

  const bandwidthMBps = calculateMemoryBandwidth(dataRateMTs);

  return {
    memoryType: input.memoryType,
    dataRateMTs,
    clockMhz,
    tckNs,
    casLatencyCycles: cl,
    casLatencyNs,
    tRCDNs,
    tRPNs,
    tRASNs,
    timingSumCycles,
    bandwidthMBps,
    commandRate: input.commandRate,
    summaryText: [
      'RAM Latency Calculator',
      `Type: ${input.memoryType.toUpperCase()}`,
      `Data rate: ${trimNum(dataRateMTs)} MT/s · Clock: ${trimNum(clockMhz)} MHz`,
      `CL: ${trimNum(cl)} · CAS latency: ${trimNum(casLatencyNs)} ns`,
      `tCK: ${trimNum(tckNs)} ns`,
      tRCDNs != null ? `tRCD: ${trimNum(tRCDNs)} ns` : null,
      tRPNs != null ? `tRP: ${trimNum(tRPNs)} ns` : null,
      tRASNs != null ? `tRAS: ${trimNum(tRASNs)} ns` : null,
      `Bandwidth (1×64-bit): ${trimNum(bandwidthMBps)} MB/s`,
    ]
      .filter(Boolean)
      .join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: RamLatencyResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export function formatNs(n: number): string {
  return `${trimNum(n)} ns`;
}

export function formatOptionalNs(n: number | null): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return formatNs(n);
}

export function trimNumDisplay(n: number): string {
  return trimNum(n);
}

/** Comparison-table helper used by tests/article. */
export function casLatencyNs(cl: number, dataRateMTs: number): number {
  return calculateRAMLatency(cl, dataRateMTs);
}
