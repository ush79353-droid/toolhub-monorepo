import {
  DISCLAIMER,
  MODEL_NOTE,
  type SubnetResult,
} from './types';

const U32 = 0xffffffffn;

export function validateIPv4(dotted: string): number[] | null {
  const parts = dotted.trim().split('.');
  if (parts.length !== 4) return null;
  const octets: number[] = [];
  for (const p of parts) {
    if (!/^\d{1,3}$/.test(p)) return null;
    if (p.length > 1 && p.startsWith('0')) return null;
    const n = Number(p);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    octets.push(n);
  }
  return octets;
}

export function ipv4ToUnsignedInteger(octets: number[]): bigint {
  return (
    (BigInt(octets[0]!) << 24n) |
    (BigInt(octets[1]!) << 16n) |
    (BigInt(octets[2]!) << 8n) |
    BigInt(octets[3]!)
  );
}

export function unsignedIntegerToIPv4(n: bigint): string {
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

export function uintToBinaryDotted(n: bigint): string {
  return ipv4ToBinary([
    Number((n >> 24n) & 0xffn),
    Number((n >> 16n) & 0xffn),
    Number((n >> 8n) & 0xffn),
    Number(n & 0xffn),
  ]);
}

/** Contiguous mask: n leading 1s. Caller must pass 0–32. */
export function cidrToSubnetMask(n: number): bigint {
  if (n === 0) return 0n;
  if (n === 32) return U32;
  return (U32 << BigInt(32 - n)) & U32;
}

export function subnetMaskToCIDR(mask: bigint): number | null {
  const m = mask & U32;
  // Contiguous: binary is 1…10…0
  const inv = (~m) & U32;
  if ((inv & (inv + 1n)) !== 0n && inv !== 0n) return null;
  // Count leading ones
  let n = 0;
  let bit = 1n << 31n;
  for (let i = 0; i < 32; i++) {
    if ((m & bit) === 0n) break;
    n++;
    bit >>= 1n;
  }
  // Verify rest are zeros
  if (cidrToSubnetMask(n) !== m) return null;
  return n;
}

export function validateSubnetMask(dotted: string): bigint | null {
  const octets = validateIPv4(dotted);
  if (!octets) return null;
  const m = ipv4ToUnsignedInteger(octets);
  if (subnetMaskToCIDR(m) == null) return null;
  return m;
}

export function parseCidr(raw: string): number | null {
  const t = raw.trim().replace(/^\//, '');
  if (!/^\d{1,2}$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > 32) return null;
  return n;
}

export function calculateNetworkAddress(ip: bigint, mask: bigint): bigint {
  return ip & mask;
}

export function calculateWildcardMask(mask: bigint): bigint {
  return (~mask) & U32;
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
  _broadcast: bigint,
  prefix: number
): bigint | null {
  if (prefix >= 31) return network;
  return network + 1n;
}

export function calculateLastUsableIP(
  network: bigint,
  broadcast: bigint,
  prefix: number
): bigint | null {
  if (prefix === 32) return network;
  if (prefix === 31) return broadcast;
  return broadcast - 1n;
}

export function getIPClass(octets: number[]): string {
  const a = octets[0]!;
  if (a >= 0 && a <= 127) return 'Class A';
  if (a >= 128 && a <= 191) return 'Class B';
  if (a >= 192 && a <= 223) return 'Class C';
  if (a >= 224 && a <= 239) return 'Class D (multicast)';
  return 'Class E (experimental)';
}

export function getIPAddressType(ip: bigint, octets: number[]): string {
  if (ip === 0n) return 'Unspecified (0.0.0.0)';
  if (octets[0] === 127) return 'Loopback';
  if (octets[0] === 169 && octets[1] === 254) return 'Link-local';
  if (octets[0]! >= 224 && octets[0]! <= 239) return 'Multicast';
  if (octets[0]! >= 240) return 'Reserved / Class E';
  // RFC 1918
  if (octets[0] === 10) return 'Private (RFC 1918 10.0.0.0/8)';
  if (octets[0] === 172 && octets[1]! >= 16 && octets[1]! <= 31) {
    return 'Private (RFC 1918 172.16.0.0/12)';
  }
  if (octets[0] === 192 && octets[1] === 168) {
    return 'Private (RFC 1918 192.168.0.0/16)';
  }
  return 'Public (or other unicast)';
}

export function calculateSubnetDetails(
  octets: number[],
  prefix: number
): SubnetResult {
  const ip = ipv4ToUnsignedInteger(octets);
  const mask = cidrToSubnetMask(prefix);
  const wildcard = calculateWildcardMask(mask);
  const network = calculateNetworkAddress(ip, mask);
  const broadcast = calculateBroadcastAddress(network, wildcard);
  const total = calculateTotalAddresses(prefix);
  const { usable, note } = calculateUsableHosts(prefix);
  const first = calculateFirstUsableIP(network, broadcast, prefix);
  const last = calculateLastUsableIP(network, broadcast, prefix);
  const firstStr = first != null ? unsignedIntegerToIPv4(first) : null;
  const lastStr = last != null ? unsignedIntegerToIPv4(last) : null;
  const netStr = unsignedIntegerToIPv4(network);
  const bcastStr = unsignedIntegerToIPv4(broadcast);

  let ipRange: string;
  if (prefix === 32) {
    ipRange = netStr;
  } else {
    ipRange = `${netStr} – ${bcastStr}`;
  }

  const subnetMask = unsignedIntegerToIPv4(mask);
  const wildcardMask = unsignedIntegerToIPv4(wildcard);

  const summaryText = [
    `IP: ${octets.join('.')} /${prefix}`,
    `Network: ${netStr}`,
    `Broadcast: ${bcastStr}`,
    `Mask: ${subnetMask}`,
    `Wildcard: ${wildcardMask}`,
    `Hosts: ${usable} usable / ${total} total`,
    firstStr && lastStr ? `Usable: ${firstStr} – ${lastStr}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return {
    ip: octets.join('.'),
    cidr: prefix,
    subnetMask,
    wildcardMask,
    networkAddress: netStr,
    broadcastAddress: bcastStr,
    networkBits: prefix,
    hostBits: 32 - prefix,
    totalAddresses: total,
    usableHosts: usable,
    usableNote: note,
    firstUsable: firstStr,
    lastUsable: lastStr,
    ipRange,
    ipClass: getIPClass(octets),
    ipType: getIPAddressType(ip, octets),
    binaryIp: ipv4ToBinary(octets),
    binaryMask: uintToBinaryDotted(mask),
    binaryNetwork: uintToBinaryDotted(network),
    binaryBroadcast: uintToBinaryDotted(broadcast),
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function buildCidrReferenceTable(): readonly {
  cidr: number;
  mask: string;
  total: number;
  usableLabel: string;
}[] {
  const rows = [];
  for (let n = 0; n <= 32; n++) {
    const { usable } = calculateUsableHosts(n);
    rows.push({
      cidr: n,
      mask: unsignedIntegerToIPv4(cidrToSubnetMask(n)),
      total: calculateTotalAddresses(n),
      usableLabel:
        n === 31
          ? `${usable} (point-to-point)`
          : n === 32
            ? `${usable} (host)`
            : String(usable),
    });
  }
  return rows;
}

export function formatResultSummary(
  result: SubnetResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
