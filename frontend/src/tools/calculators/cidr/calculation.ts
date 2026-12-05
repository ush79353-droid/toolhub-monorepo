/**
 * CIDR Calculator — pure IPv4 engine (no React / HTTP / Mongo).
 * Uses BigInt for all 32-bit arithmetic.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CidrBlock,
  type CidrBlocksResult,
  type CidrRangeResult,
  type OctetQuad,
} from './types';

const U32 = 0xffffffffn;

export function parseOctet(raw: string): number | null {
  const t = raw.trim();
  if (t === '' || !/^\d{1,3}$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > 255) return null;
  return n;
}

export function parseOctetQuad(
  q: OctetQuad
): { ok: true; octets: number[] } | { ok: false; error: string } {
  const parts = [q.o1, q.o2, q.o3, q.o4].map(parseOctet);
  if (parts.some((p) => p == null)) {
    return {
      ok: false,
      error: 'Enter four octets from 0 to 255.',
    };
  }
  return { ok: true, octets: parts as number[] };
}

export function validateCIDRPrefix(raw: string): number | null {
  const t = raw.trim().replace(/^\//, '');
  if (!/^\d{1,2}$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > 32) return null;
  return n;
}

export function ipv4ToUnsignedInteger(octets: number[]): bigint {
  return (
    (BigInt(octets[0]!) << 24n) |
    (BigInt(octets[1]!) << 16n) |
    (BigInt(octets[2]!) << 8n) |
    BigInt(octets[3]!)
  );
}

export function unsignedIntegerToIP(n: bigint): string {
  const v = n & U32;
  return [
    Number((v >> 24n) & 0xffn),
    Number((v >> 16n) & 0xffn),
    Number((v >> 8n) & 0xffn),
    Number(v & 0xffn),
  ].join('.');
}

export function ipv4ToBinary(octets: number[]): string {
  return octets.map((o) => o.toString(2).padStart(8, '0')).join('.');
}

export function uintToBinaryFlat(n: bigint): string {
  return (n & U32).toString(2).padStart(32, '0');
}

export function calculateSubnetMask(prefix: number): bigint {
  if (prefix === 0) return 0n;
  if (prefix === 32) return U32;
  return (U32 << BigInt(32 - prefix)) & U32;
}

export function calculateWildcardMask(mask: bigint): bigint {
  return (~mask) & U32;
}

export function calculateNetworkAddress(ip: bigint, mask: bigint): bigint {
  return ip & mask;
}

export function calculateBroadcastAddress(
  network: bigint,
  wildcard: bigint
): bigint {
  return network | wildcard;
}

export function calculateTotalAddresses(prefix: number): number {
  return 2 ** (32 - prefix);
}

export function calculateUsableHosts(prefix: number): {
  usable: number;
  note: string;
} {
  if (prefix === 32) {
    return { usable: 1, note: 'Single host (/32); no conventional host range.' };
  }
  if (prefix === 31) {
    return {
      usable: 2,
      note: 'RFC 3021 point-to-point: both addresses are usable.',
    };
  }
  return {
    usable: 2 ** (32 - prefix) - 2,
    note: 'Conventional: network and broadcast reserved.',
  };
}

export function calculateFirstUsableIP(
  network: bigint,
  prefix: number
): bigint {
  if (prefix >= 31) return network;
  return network + 1n;
}

export function calculateLastUsableIP(
  broadcast: bigint,
  network: bigint,
  prefix: number
): bigint {
  if (prefix === 32) return network;
  if (prefix === 31) return broadcast;
  return broadcast - 1n;
}

export function calculateIPClass(octets: number[]): string {
  const a = octets[0]!;
  if (a <= 127) return 'Class A (historical)';
  if (a <= 191) return 'Class B (historical)';
  if (a <= 223) return 'Class C (historical)';
  if (a <= 239) return 'Class D (multicast)';
  return 'Class E (experimental)';
}

export function calculateBinaryRepresentation(
  ip: bigint,
  prefix: number
): { dotted: string; networkHost: string } {
  const flat = uintToBinaryFlat(ip);
  const net = flat.slice(0, prefix);
  const host = flat.slice(prefix);
  const networkHost =
    prefix === 0
      ? `host ${flat}`
      : prefix === 32
        ? `network ${flat}`
        : `network ${net} | host ${host}`;
  const octets = [
    Number((ip >> 24n) & 0xffn),
    Number((ip >> 16n) & 0xffn),
    Number((ip >> 8n) & 0xffn),
    Number(ip & 0xffn),
  ];
  return { dotted: ipv4ToBinary(octets), networkHost };
}

export function generateNetworkResults(
  octets: number[],
  prefix: number
): CidrRangeResult {
  const ipInt = ipv4ToUnsignedInteger(octets);
  const mask = calculateSubnetMask(prefix);
  const wildcard = calculateWildcardMask(mask);
  const network = calculateNetworkAddress(ipInt, mask);
  const broadcast = calculateBroadcastAddress(network, wildcard);
  const total = calculateTotalAddresses(prefix);
  const { usable, note } = calculateUsableHosts(prefix);
  const first = calculateFirstUsableIP(network, prefix);
  const last = calculateLastUsableIP(broadcast, network, prefix);
  const ipStr = octets.join('.');
  const netStr = unsignedIntegerToIP(network);
  const cidrNotation = `${netStr}/${prefix}`;
  const binary = calculateBinaryRepresentation(ipInt, prefix);

  const summaryText = [
    'CIDR Calculator',
    `CIDR: ${cidrNotation}`,
    `Network: ${netStr}`,
    `Broadcast: ${unsignedIntegerToIP(broadcast)}`,
    `Mask: ${unsignedIntegerToIP(mask)}`,
    `Wildcard: ${unsignedIntegerToIP(wildcard)}`,
    `Total: ${total} · Usable: ${usable}`,
  ].join('\n');

  return {
    kind: 'cidr-to-range',
    ip: ipStr,
    cidrNotation,
    subnetMask: unsignedIntegerToIP(mask),
    wildcardMask: unsignedIntegerToIP(wildcard),
    networkAddress: netStr,
    broadcastAddress: unsignedIntegerToIP(broadcast),
    firstUsable: unsignedIntegerToIP(first),
    lastUsable: unsignedIntegerToIP(last),
    totalAddresses: total,
    usableHosts: usable,
    usableNote: note,
    networkBits: prefix,
    hostBits: 32 - prefix,
    ipClass: calculateIPClass(octets),
    binaryIp: binary.dotted,
    binaryNetworkHost: binary.networkHost,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

function trailingZeroBits(n: bigint): number {
  if (n === 0n) return 32;
  let count = 0;
  let v = n;
  while ((v & 1n) === 0n) {
    count += 1;
    v >>= 1n;
  }
  return count;
}

function floorLog2Big(n: bigint): number {
  let bits = 0;
  let v = n;
  while (v > 1n) {
    v >>= 1n;
    bits += 1;
  }
  return bits;
}

/**
 * Exact minimal CIDR decomposition covering [start, end] inclusive.
 * Never emits addresses outside the range.
 */
export function calculateCIDRBlocksFromRange(
  start: bigint,
  end: bigint
): CidrBlock[] {
  if (start > end) return [];
  const blocks: CidrBlock[] = [];
  let cur = start;
  while (cur <= end) {
    const remaining = end - cur + 1n;
    const align = trailingZeroBits(cur);
    const maxHost = Math.min(align, floorLog2Big(remaining));
    const prefix = 32 - maxHost;
    const size = 1n << BigInt(maxHost);
    const blockEnd = cur + size - 1n;
    blocks.push({
      cidr: `${unsignedIntegerToIP(cur)}/${prefix}`,
      network: unsignedIntegerToIP(cur),
      start: unsignedIntegerToIP(cur),
      end: unsignedIntegerToIP(blockEnd),
      prefix,
      totalAddresses: Number(size),
    });
    cur += size;
  }
  return blocks;
}

export function generateRangeToCidrResult(
  startOctets: number[],
  endOctets: number[]
): CidrBlocksResult {
  const start = ipv4ToUnsignedInteger(startOctets);
  const end = ipv4ToUnsignedInteger(endOctets);
  const blocks = calculateCIDRBlocksFromRange(start, end);
  const startIp = startOctets.join('.');
  const endIp = endOctets.join('.');
  const summaryText = [
    'CIDR Calculator — IP range to CIDR',
    `Range: ${startIp} – ${endIp}`,
    `Blocks: ${blocks.length}`,
    ...blocks.map((b) => b.cidr),
  ].join('\n');

  return {
    kind: 'range-to-cidr',
    startIp,
    endIp,
    blocks,
    blockCount: blocks.length,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: CidrRangeResult | CidrBlocksResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export const CIDR_REF_TABLE = [
  { cidr: 8, mask: '255.0.0.0', total: 16_777_216 },
  { cidr: 16, mask: '255.255.0.0', total: 65_536 },
  { cidr: 24, mask: '255.255.255.0', total: 256 },
  { cidr: 25, mask: '255.255.255.128', total: 128 },
  { cidr: 26, mask: '255.255.255.192', total: 64 },
  { cidr: 27, mask: '255.255.255.224', total: 32 },
  { cidr: 28, mask: '255.255.255.240', total: 16 },
  { cidr: 29, mask: '255.255.255.248', total: 8 },
  { cidr: 30, mask: '255.255.255.252', total: 4 },
  { cidr: 31, mask: '255.255.255.254', total: 2 },
  { cidr: 32, mask: '255.255.255.255', total: 1 },
] as const;
