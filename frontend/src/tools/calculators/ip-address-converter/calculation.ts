import {
  DISCLAIMER,
  MODEL_NOTE,
  type InputFormat,
  type IpConversionResults,
  type IpConverterResult,
  type Ipv4Results,
  type Ipv6Results,
} from './types';

const IPV4_MAX = 4294967295n;

export function validateIPv4(dotted: string): number[] | null {
  const parts = dotted.trim().split('.');
  if (parts.length !== 4) return null;
  const octets: number[] = [];
  for (const p of parts) {
    if (!/^\d{1,3}$/.test(p)) return null;
    if (p.length > 1 && p.startsWith('0')) return null; // reject 01 style as IPv4
    const n = Number(p);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    octets.push(n);
  }
  return octets;
}

/** Expand IPv6 to eight 16-bit groups (lowercase hex, no leading zero strip in storage). */
export function expandIPv6(raw: string): string[] | null {
  let s = raw.trim().toLowerCase();
  if (!s.includes(':')) return null;
  if ((s.match(/::/g) ?? []).length > 1) return null;

  // IPv4-mapped: ...:a.b.c.d
  const v4Tail = s.match(/:(\d{1,3}(?:\.\d{1,3}){3})$/);
  if (v4Tail) {
    const octets = validateIPv4(v4Tail[1]!);
    if (!octets) return null;
    const hi = ((octets[0]! << 8) | octets[1]!).toString(16);
    const lo = ((octets[2]! << 8) | octets[3]!).toString(16);
    s = `${s.slice(0, -v4Tail[1]!.length)}${hi}:${lo}`;
  }

  let left: string[];
  let right: string[];
  if (s.includes('::')) {
    const [l, r] = s.split('::');
    left = l === '' ? [] : l.split(':');
    right = r === '' ? [] : r!.split(':');
  } else {
    left = s.split(':');
    right = [];
  }

  const parts = [...left, ...right];
  if (parts.some((g) => g === '' || !/^[0-9a-f]{1,4}$/.test(g))) return null;
  const missing = 8 - parts.length;
  if (s.includes('::')) {
    if (missing < 1 && !(left.length + right.length === 8)) return null;
    const fill = Array.from({ length: Math.max(missing, 0) }, () => '0');
    const full = [...left, ...fill, ...right];
    if (full.length !== 8) return null;
    return full.map((g) => g.padStart(4, '0'));
  }
  if (left.length !== 8) return null;
  return left.map((g) => g.padStart(4, '0'));
}

export function compressIPv6(groups: string[]): string {
  const norm = groups.map((g) => g.replace(/^0+/, '') || '0');
  let bestStart = -1;
  let bestLen = 0;
  let i = 0;
  while (i < 8) {
    if (norm[i] !== '0') {
      i++;
      continue;
    }
    let j = i;
    while (j < 8 && norm[j] === '0') j++;
    const len = j - i;
    if (len > bestLen) {
      bestStart = i;
      bestLen = len;
    }
    i = j;
  }
  if (bestLen < 2) return norm.join(':');
  const head = norm.slice(0, bestStart).join(':');
  const tail = norm.slice(bestStart + bestLen).join(':');
  return `${head}::${tail}`.replace(/^::$/, '::');
}

export function validateIPv6(raw: string): string[] | null {
  return expandIPv6(raw);
}

export function ipv4ToBinary(octets: number[]): string {
  return octets.map((o) => o.toString(2).padStart(8, '0')).join('.');
}

export function ipv4ToHexadecimal(octets: number[]): {
  dotted: string;
  continuous: string;
} {
  const hex = octets.map((o) => o.toString(16).toUpperCase().padStart(2, '0'));
  return { dotted: hex.join('.'), continuous: hex.join('') };
}

export function ipv4ToDecimal(octets: number[]): bigint {
  return (
    BigInt(octets[0]!) * 256n ** 3n +
    BigInt(octets[1]!) * 256n ** 2n +
    BigInt(octets[2]!) * 256n +
    BigInt(octets[3]!)
  );
}

export function ipv4ToOctal(octets: number[]): {
  dotted: string;
  continuous: string;
} {
  const oct = octets.map((o) => o.toString(8).padStart(3, '0'));
  const continuous = ipv4ToDecimal(octets).toString(8).padStart(11, '0');
  return { dotted: oct.join('.'), continuous };
}

export function binaryToIPv4(raw: string): number[] | null {
  const cleaned = raw.trim().replace(/\s+/g, '');
  let bits: string;
  if (cleaned.includes('.')) {
    const groups = cleaned.split('.');
    if (groups.length !== 4) return null;
    if (!groups.every((g) => /^[01]{8}$/.test(g))) return null;
    bits = groups.join('');
  } else {
    if (!/^[01]{32}$/.test(cleaned)) return null;
    bits = cleaned;
  }
  const octets: number[] = [];
  for (let i = 0; i < 4; i++) {
    octets.push(parseInt(bits.slice(i * 8, i * 8 + 8), 2));
  }
  return octets;
}

export function hexadecimalToIPv4(raw: string): number[] | null {
  const s = raw.trim().replace(/^0x/i, '').replace(/\s+/g, '').toUpperCase();
  if (s.includes('.')) {
    const parts = s.split('.');
    if (parts.length !== 4) return null;
    if (!parts.every((p) => /^[0-9A-F]{1,2}$/.test(p))) return null;
    return parts.map((p) => parseInt(p.padStart(2, '0'), 16));
  }
  if (!/^[0-9A-F]{8}$/.test(s)) return null;
  return [0, 1, 2, 3].map((i) => parseInt(s.slice(i * 2, i * 2 + 2), 16));
}

export function decimalToIPv4(raw: string): number[] | null {
  const t = raw.trim();
  if (!/^\d+$/.test(t)) return null;
  let n: bigint;
  try {
    n = BigInt(t);
  } catch {
    return null;
  }
  if (n < 0n || n > IPV4_MAX) return null;
  const octets: number[] = [];
  let rem = n;
  for (let i = 3; i >= 0; i--) {
    const base = 256n ** BigInt(i);
    const o = rem / base;
    octets.push(Number(o));
    rem %= base;
  }
  return octets;
}

export function octalToIPv4(raw: string): number[] | null {
  const t = raw.trim().replace(/\s+/g, '');
  if (t.includes('.')) {
    const parts = t.split('.');
    if (parts.length !== 4) return null;
    if (!parts.every((p) => /^[0-7]{1,3}$/.test(p))) return null;
    const octets = parts.map((p) => parseInt(p, 8));
    if (octets.some((o) => o > 255)) return null;
    return octets;
  }
  if (!/^[0-7]+$/.test(t)) return null;
  let n: bigint;
  try {
    n = BigInt(`0o${t}`);
  } catch {
    return null;
  }
  if (n < 0n || n > IPV4_MAX) return null;
  return decimalToIPv4(n.toString(10));
}

export function ipv6ToBinary(groups: string[]): string {
  return groups
    .map((g) => parseInt(g, 16).toString(2).padStart(16, '0'))
    .join(':');
}

export function ipv6ToDecimal(groups: string[]): bigint {
  let n = 0n;
  for (const g of groups) {
    n = (n << 16n) + BigInt(parseInt(g, 16));
  }
  return n;
}

export function buildIpv4Results(octets: number[]): Ipv4Results {
  const hex = ipv4ToHexadecimal(octets);
  const oct = ipv4ToOctal(octets);
  return {
    version: 'ipv4',
    dotted: octets.join('.'),
    binary: ipv4ToBinary(octets),
    hexDotted: hex.dotted,
    hexContinuous: hex.continuous,
    decimal: ipv4ToDecimal(octets).toString(10),
    octalDotted: oct.dotted,
    octalContinuous: oct.continuous,
  };
}

export function buildIpv6Results(groups: string[]): Ipv6Results {
  return {
    version: 'ipv6',
    compressed: compressIPv6(groups),
    expanded: groups.join(':'),
    hexGroups: groups.map((g) => g.toUpperCase()).join(':'),
    binary: ipv6ToBinary(groups),
    decimal: ipv6ToDecimal(groups).toString(10),
  };
}

export type Detected =
  | { kind: 'ipv4'; octets: number[]; label: string }
  | { kind: 'ipv6'; groups: string[]; label: string }
  | { kind: 'error'; message: string };

export function detectIPFormat(raw: string): Detected {
  const t = raw.trim();
  if (t === '') return { kind: 'error', message: 'Enter an IP address.' };

  const v4 = validateIPv4(t);
  if (v4) return { kind: 'ipv4', octets: v4, label: 'IPv4 dotted-decimal' };

  const v6 = validateIPv6(t);
  if (v6) return { kind: 'ipv6', groups: v6, label: 'IPv6' };

  const bin = binaryToIPv4(t);
  if (bin) return { kind: 'ipv4', octets: bin, label: 'Binary (IPv4)' };

  const hex = hexadecimalToIPv4(t);
  if (hex) return { kind: 'ipv4', octets: hex, label: 'Hexadecimal (IPv4)' };

  // Prefer decimal over bare octal for ambiguous digit strings
  const dec = decimalToIPv4(t);
  if (dec) return { kind: 'ipv4', octets: dec, label: 'Decimal (IPv4)' };

  if (t.includes('.') && /^[0-7.]+$/.test(t)) {
    const oct = octalToIPv4(t);
    if (oct) return { kind: 'ipv4', octets: oct, label: 'Octal (IPv4)' };
  }

  return {
    kind: 'error',
    message:
      'Could not auto-detect format. Select Binary, Hexadecimal, Decimal, or Octal explicitly.',
  };
}

export function parseByFormat(raw: string, format: InputFormat): Detected {
  const t = raw.trim();
  if (t === '') return { kind: 'error', message: 'Enter an IP address.' };

  if (format === 'auto') return detectIPFormat(t);

  if (format === 'standard') {
    const v4 = validateIPv4(t);
    if (v4) return { kind: 'ipv4', octets: v4, label: 'IPv4' };
    const v6 = validateIPv6(t);
    if (v6) return { kind: 'ipv6', groups: v6, label: 'IPv6' };
    return {
      kind: 'error',
      message: 'Please enter a valid IPv4 or IPv6 address.',
    };
  }

  if (format === 'binary') {
    const bin = binaryToIPv4(t);
    if (bin) return { kind: 'ipv4', octets: bin, label: 'Binary' };
    // 128-bit IPv6 binary (optional groups with :)
    const cleaned = t.replace(/\s+/g, '').replace(/:/g, '');
    if (/^[01]{128}$/.test(cleaned)) {
      const groups: string[] = [];
      for (let i = 0; i < 8; i++) {
        groups.push(
          parseInt(cleaned.slice(i * 16, i * 16 + 16), 2)
            .toString(16)
            .padStart(4, '0')
        );
      }
      return { kind: 'ipv6', groups, label: 'Binary (IPv6)' };
    }
    return { kind: 'error', message: 'Invalid binary representation.' };
  }

  if (format === 'hex') {
    const hex = hexadecimalToIPv4(t);
    if (hex) return { kind: 'ipv4', octets: hex, label: 'Hexadecimal' };
    const v6 = validateIPv6(t);
    if (v6) return { kind: 'ipv6', groups: v6, label: 'Hexadecimal (IPv6)' };
    return { kind: 'error', message: 'Invalid hexadecimal value.' };
  }

  if (format === 'decimal') {
    const dec = decimalToIPv4(t);
    if (dec) return { kind: 'ipv4', octets: dec, label: 'Decimal' };
    if (/^\d+$/.test(t)) {
        try {
        const n = BigInt(t);
        if (n >= 0n && n < 1n << 128n) {
          const groups: string[] = [];
          for (let i = 7; i >= 0; i--) {
            const g = (n >> BigInt(i * 16)) & 0xffffn;
            groups.push(g.toString(16).padStart(4, '0'));
          }
          return { kind: 'ipv6', groups, label: 'Decimal (IPv6)' };
        }
      } catch {
        /* fall through */
      }
      return {
        kind: 'error',
        message: 'Decimal value is outside the IPv4 range (and not valid IPv6).',
      };
    }
    return { kind: 'error', message: 'Invalid decimal value.' };
  }

  // octal
  const oct = octalToIPv4(t);
  if (oct) return { kind: 'ipv4', octets: oct, label: 'Octal' };
  return { kind: 'error', message: 'Invalid octal representation.' };
}

export function convertAddress(
  raw: string,
  format: InputFormat
): { result: IpConverterResult } | { error: string } {
  const parsed = parseByFormat(raw, format);
  if (parsed.kind === 'error') return { error: parsed.message };

  let results: IpConversionResults;
  let version: 'ipv4' | 'ipv6';
  if (parsed.kind === 'ipv4') {
    results = buildIpv4Results(parsed.octets);
    version = 'ipv4';
  } else {
    results = buildIpv6Results(parsed.groups);
    version = 'ipv6';
  }

  const summaryLines =
    version === 'ipv4'
      ? [
          `IPv4: ${(results as Ipv4Results).dotted}`,
          `Binary: ${(results as Ipv4Results).binary}`,
          `Hex: ${(results as Ipv4Results).hexDotted}`,
          `Decimal: ${(results as Ipv4Results).decimal}`,
          `Octal: ${(results as Ipv4Results).octalDotted}`,
        ]
      : [
          `IPv6: ${(results as Ipv6Results).compressed}`,
          `Expanded: ${(results as Ipv6Results).expanded}`,
          `Binary: ${(results as Ipv6Results).binary}`,
          `Decimal: ${(results as Ipv6Results).decimal}`,
        ];

  return {
    result: {
      version,
      detectedFormat: parsed.label,
      results,
      summaryText: summaryLines.join('\n'),
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    },
  };
}

export function formatResultSummary(
  result: IpConverterResult,
  pageUrl: string
): string {
  return [
    `Detected: ${result.detectedFormat}`,
    result.summaryText,
    pageUrl,
  ].join('\n');
}
