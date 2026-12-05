/**
 * RAM Latency Calculator — CAS latency (ns) from data rate + CL.
 */

export const MODEL_NOTE =
  'Estimates theoretical CAS access time: latency_ns = (CL × 2000) / data_rate_MT/s for conventional DDR (clock ≈ data_rate/2). Not a measured system-level memory latency.';

export const DISCLAIMER =
  'Educational timing estimate. Real latency depends on the memory controller, ranks, caching, and workload. Lower CL does not always mean better performance without comparing frequency.';

export const GUIDANCE_NOTE =
  'Select DDR generation, enter effective data rate (MT/s) and CAS latency. Defaults: DDR4 · 3200 MT/s · CL16 → 10 ns.';

export type MemoryType = 'ddr' | 'ddr2' | 'ddr3' | 'ddr4' | 'ddr5';

export const MEMORY_OPTIONS: readonly {
  value: MemoryType;
  label: string;
}[] = [
  { value: 'ddr', label: 'DDR' },
  { value: 'ddr2', label: 'DDR2' },
  { value: 'ddr3', label: 'DDR3' },
  { value: 'ddr4', label: 'DDR4' },
  { value: 'ddr5', label: 'DDR5' },
];

export type FreqUnit = 'mts' | 'mhz' | 'ghz';
export type CommandRate = '1T' | '2T' | '';

export const FREQ_UNITS: readonly { value: FreqUnit; label: string }[] = [
  { value: 'mts', label: 'MT/s' },
  { value: 'mhz', label: 'MHz (clock)' },
  { value: 'ghz', label: 'GHz (clock)' },
];

export interface RamLatencyInput {
  memoryType: MemoryType;
  frequency: string;
  frequencyUnit: FreqUnit;
  casLatency: string;
  tRCD: string;
  tRP: string;
  tRAS: string;
  commandRate: CommandRate;
}

export interface RamLatencyResult {
  memoryType: MemoryType;
  dataRateMTs: number;
  clockMhz: number;
  tckNs: number;
  casLatencyCycles: number;
  casLatencyNs: number;
  tRCDNs: number | null;
  tRPNs: number | null;
  tRASNs: number | null;
  timingSumCycles: number | null;
  bandwidthMBps: number;
  commandRate: CommandRate;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type RlFieldErrors = {
  form?: string;
  frequency?: string;
  casLatency?: string;
  tRCD?: string;
  tRP?: string;
  tRAS?: string;
};

export function createEmptyInput(): RamLatencyInput {
  return {
    memoryType: 'ddr4',
    frequency: '3200',
    frequencyUnit: 'mts',
    casLatency: '16',
    tRCD: '',
    tRP: '',
    tRAS: '',
    commandRate: '',
  };
}

export function createBlankInput(): RamLatencyInput {
  return {
    ...createEmptyInput(),
    frequency: '',
    casLatency: '',
    tRCD: '',
    tRP: '',
    tRAS: '',
    commandRate: '',
  };
}
