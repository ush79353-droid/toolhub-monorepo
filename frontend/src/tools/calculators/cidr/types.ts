/**
 * CIDR Calculator — IPv4 CIDR ↔ IP range (BigInt 32-bit math).
 */

export const MODEL_NOTE =
  'Network = IP ∧ mask; Broadcast = network ∨ wildcard. Usable hosts = 2^(32−n)−2 for /0–/30; /31 = RFC 3021 (2 usable); /32 = single host. Range→CIDR uses exact minimal aligned decomposition.';

export const DISCLAIMER =
  'IPv4 planning aid. Historical class labels do not control modern CIDR routing. Always verify against your network design and ACLs.';

export const GUIDANCE_NOTE =
  'Choose CIDR → IP range (default 192.168.0.0/8) or IP range → CIDR. Results update as you type valid octets and prefixes.';

export type CidrMode = 'cidr-to-range' | 'range-to-cidr';

export const CIDR_MODE_OPTIONS: readonly {
  value: CidrMode;
  label: string;
}[] = [
  { value: 'cidr-to-range', label: 'CIDR to IP range' },
  { value: 'range-to-cidr', label: 'IP range to CIDR' },
];

export interface OctetQuad {
  o1: string;
  o2: string;
  o3: string;
  o4: string;
}

export interface CidrInput {
  mode: CidrMode;
  /** CIDR→range: address + prefix */
  ip: OctetQuad;
  prefix: string;
  /** Range→CIDR */
  start: OctetQuad;
  end: OctetQuad;
  resultsOpen: boolean;
}

export interface CidrBlock {
  cidr: string;
  network: string;
  start: string;
  end: string;
  prefix: number;
  totalAddresses: number;
}

export interface CidrRangeResult {
  kind: 'cidr-to-range';
  ip: string;
  cidrNotation: string;
  subnetMask: string;
  wildcardMask: string;
  networkAddress: string;
  broadcastAddress: string;
  firstUsable: string | null;
  lastUsable: string | null;
  totalAddresses: number;
  usableHosts: number;
  usableNote: string;
  networkBits: number;
  hostBits: number;
  ipClass: string;
  binaryIp: string;
  binaryNetworkHost: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export interface CidrBlocksResult {
  kind: 'range-to-cidr';
  startIp: string;
  endIp: string;
  blocks: CidrBlock[];
  blockCount: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type CidrResult = CidrRangeResult | CidrBlocksResult;

export type CidrFieldErrors = {
  form?: string;
  ip?: string;
  prefix?: string;
  start?: string;
  end?: string;
};

export function emptyOctets(): OctetQuad {
  return { o1: '', o2: '', o3: '', o4: '' };
}

export function createEmptyInput(): CidrInput {
  return {
    mode: 'cidr-to-range',
    ip: { o1: '192', o2: '168', o3: '0', o4: '0' },
    prefix: '8',
    start: { o1: '192', o2: '168', o3: '1', o4: '0' },
    end: { o1: '192', o2: '168', o3: '1', o4: '255' },
    resultsOpen: true,
  };
}

export function createBlankInput(): CidrInput {
  return {
    mode: 'cidr-to-range',
    ip: emptyOctets(),
    prefix: '',
    start: emptyOctets(),
    end: emptyOctets(),
    resultsOpen: true,
  };
}
