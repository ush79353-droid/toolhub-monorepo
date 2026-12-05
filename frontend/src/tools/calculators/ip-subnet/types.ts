/**
 * IP Subnet Calculator — IPv4 CIDR / contiguous mask → network details.
 * Unsigned 32-bit via BigInt (no signed JS bitwise).
 */

export const MODEL_NOTE =
  'Network = IP ∧ mask; Broadcast = network ∨ wildcard. Usable hosts = 2^(32−n)−2 for /0–/30; /31 = RFC 3021 point-to-point (2 usable); /32 = single host.';

export const DISCLAIMER =
  'IPv4 subnet planning aid. Traditional classes are historical; modern allocation uses CIDR. Special-purpose ranges follow common RFCs.';

export const GUIDANCE_NOTE =
  'Enter an IPv4 address and a CIDR prefix or subnet mask. Default: 192.168.1.100 /24.';

export type MaskInputMode = 'cidr' | 'mask';

export interface SubnetInput {
  ip: string;
  mode: MaskInputMode;
  cidr: string;
  mask: string;
}

export interface SubnetResult {
  ip: string;
  cidr: number;
  subnetMask: string;
  wildcardMask: string;
  networkAddress: string;
  broadcastAddress: string;
  networkBits: number;
  hostBits: number;
  totalAddresses: number;
  usableHosts: number;
  usableNote: string;
  firstUsable: string | null;
  lastUsable: string | null;
  ipRange: string;
  ipClass: string;
  ipType: string;
  binaryIp: string;
  binaryMask: string;
  binaryNetwork: string;
  binaryBroadcast: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type SubFieldErrors = {
  form?: string;
  ip?: string;
  cidr?: string;
  mask?: string;
};

export function createEmptyInput(): SubnetInput {
  return {
    ip: '192.168.1.100',
    mode: 'cidr',
    cidr: '24',
    mask: '255.255.255.0',
  };
}

export function createBlankInput(): SubnetInput {
  return {
    ip: '',
    mode: 'cidr',
    cidr: '',
    mask: '',
  };
}
