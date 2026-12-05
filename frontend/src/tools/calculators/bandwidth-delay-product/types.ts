/**
 * Bandwidth Delay Product — BDP = Bandwidth × RTT.
 * Internal: bits/s × seconds → bits. SI decimal throughout.
 */

export const MODEL_NOTE =
  'BDP = B × RTT with B in bit/s and RTT in seconds. SI decimal: Kbit=10³ bit. Byte units divide by 8. Theoretical pipe capacity—not guaranteed throughput.';

export const DISCLAIMER =
  'BDP is a theoretical quantity for window sizing and capacity planning. Actual throughput depends on TCP settings, loss, and path conditions.';

export const GUIDANCE_NOTE =
  'Enter bandwidth and RTT with units; BDP updates automatically. Default: 100 Mbit/s × 50 ms → 5 Mbit.';

export type BandwidthUnit =
  | 'bit/s'
  | 'Kbit/s'
  | 'Mbit/s'
  | 'Gbit/s'
  | 'Tbit/s'
  | 'B/s'
  | 'KB/s'
  | 'MB/s'
  | 'GB/s';

export type RttUnit = 'ns' | 'μs' | 'ms' | 's' | 'min';

export type BdpUnit =
  | 'bit'
  | 'Kbit'
  | 'Mbit'
  | 'Gbit'
  | 'byte'
  | 'KB'
  | 'MB'
  | 'GB';

export const BANDWIDTH_UNITS: readonly BandwidthUnit[] = [
  'bit/s',
  'Kbit/s',
  'Mbit/s',
  'Gbit/s',
  'Tbit/s',
  'B/s',
  'KB/s',
  'MB/s',
  'GB/s',
];

export const RTT_UNITS: readonly RttUnit[] = ['ns', 'μs', 'ms', 's', 'min'];

export const BDP_UNITS: readonly BdpUnit[] = [
  'bit',
  'Kbit',
  'Mbit',
  'Gbit',
  'byte',
  'KB',
  'MB',
  'GB',
];

export interface BdpInput {
  bandwidth: string;
  bandwidthUnit: BandwidthUnit;
  rtt: string;
  rttUnit: RttUnit;
  bdpUnit: BdpUnit;
}

export interface BdpResult {
  bdpBits: number;
  displayValue: string;
  displayUnit: BdpUnit;
  equivalentBytes: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type BdpFieldErrors = {
  form?: string;
  bandwidth?: string;
  rtt?: string;
};

export function createEmptyInput(): BdpInput {
  return {
    bandwidth: '100',
    bandwidthUnit: 'Mbit/s',
    rtt: '50',
    rttUnit: 'ms',
    bdpUnit: 'Mbit',
  };
}

export function createBlankInput(): BdpInput {
  return {
    bandwidth: '',
    bandwidthUnit: 'Mbit/s',
    rtt: '',
    rttUnit: 'ms',
    bdpUnit: 'Mbit',
  };
}
