/**
 * IP Address Converter — IPv4↔binary/hex/decimal/octal; IPv6 expand/compress/binary/int.
 */

export const MODEL_NOTE =
  'IPv4 is a 32-bit address (4×8-bit octets). IPv6 is 128 bits (8×16-bit hex groups). Integer forms use BigInt—not JS bitwise ops.';

export const DISCLAIMER =
  'Conversions are for representation only. They do not check routing, ownership, or reachability.';

export const GUIDANCE_NOTE =
  'Select a format (or Auto-detect), enter an address, and copy any representation. Default example: 192.168.0.1.';

export type InputFormat =
  | 'auto'
  | 'standard'
  | 'binary'
  | 'hex'
  | 'decimal'
  | 'octal';

export const INPUT_FORMATS: readonly { id: InputFormat; label: string }[] = [
  { id: 'auto', label: 'Auto-detect' },
  { id: 'standard', label: 'IPv4 / IPv6 standard format' },
  { id: 'binary', label: 'Binary' },
  { id: 'hex', label: 'Hexadecimal' },
  { id: 'decimal', label: 'Decimal' },
  { id: 'octal', label: 'Octal' },
];

export type IpVersion = 'ipv4' | 'ipv6';

export interface Ipv4Results {
  version: 'ipv4';
  dotted: string;
  binary: string;
  hexDotted: string;
  hexContinuous: string;
  decimal: string;
  octalDotted: string;
  octalContinuous: string;
}

export interface Ipv6Results {
  version: 'ipv6';
  compressed: string;
  expanded: string;
  hexGroups: string;
  binary: string;
  decimal: string;
}

export type IpConversionResults = Ipv4Results | Ipv6Results;

export interface IpConverterInput {
  format: InputFormat;
  address: string;
}

export interface IpConverterResult {
  version: IpVersion;
  detectedFormat: string;
  results: IpConversionResults;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type IpFieldErrors = {
  form?: string;
  address?: string;
};

export function createEmptyInput(): IpConverterInput {
  return {
    format: 'standard',
    address: '192.168.0.1',
  };
}

export function createBlankInput(): IpConverterInput {
  return {
    format: 'standard',
    address: '',
  };
}

export function formatHint(format: InputFormat): string {
  switch (format) {
    case 'auto':
      return 'Auto-detect tries to identify the representation. Ambiguous numbers are treated as decimal, not octal—pick Octal explicitly when needed.';
    case 'binary':
      return 'Enter 32 bits for IPv4 (optionally four 8-bit groups with dots), e.g. 11000000.10101000.00000000.00000001.';
    case 'hex':
      return 'Enter eight hex digits or four dotted pairs, e.g. C0A80001 or C0.A8.00.01.';
    case 'decimal':
      return 'Enter a 32-bit integer from 0 to 4294967295, e.g. 3232235521.';
    case 'octal':
      return 'Enter four dotted octal octets (digits 0–7), e.g. 300.250.000.001. Continuous octal is also accepted when Octal is selected.';
    default:
      return 'IPv4 is the most common way to express IP addresses. It is the one you almost always see, e.g. 192.168.0.1. IPv6 uses colon-separated hex groups.';
  }
}
