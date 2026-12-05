/**
 * Hash Identifier — normalize, classify hex digests & structured formats.
 * Generation: Web Crypto (SHA-*) + compact MD5.
 */

import { md5Hex } from './md5';
import {
  DISCLAIMER,
  HEX_LENGTH_CANDIDATES,
  MODEL_NOTE,
  type GenerateAlgo,
  type HashCandidate,
  type HashIdentifierResult,
} from './types';

export function normalizeHashInput(raw: string): string {
  return raw.trim().replace(/\s+/g, '');
}

export function validateHexadecimalHash(normalized: string): boolean {
  return normalized.length > 0 && /^[0-9a-fA-F]+$/.test(normalized);
}

export function calculateDigestBytes(hexChars: number): number {
  return Math.floor(hexChars / 2);
}

export function calculateDigestBits(hexChars: number): number {
  return calculateDigestBytes(hexChars) * 8;
}

export function identifyHashCandidates(
  hexChars: number
): HashCandidate[] {
  const list = HEX_LENGTH_CANDIDATES[hexChars];
  if (!list) return [];
  return list.map((a) => ({
    ...a,
    reason: `${hexChars} hex chars → ${a.bits}-bit digest family`,
    matchClass: 'possible' as const,
  }));
}

export type StructuredKind = 'bcrypt' | 'argon2' | 'pbkdf2' | null;

export function detectStructuredHashFormat(normalized: string): {
  kind: StructuredKind;
  label: string;
  candidates: HashCandidate[];
  explanation: string;
} | null {
  // bcrypt: $2a$ / $2b$ / $2y$ / $2x$
  if (/^\$2[abxy]\$\d{2}\$[./A-Za-z0-9]{22}[./A-Za-z0-9]{31}$/.test(normalized)) {
    const cost = normalized.slice(4, 6);
    return {
      kind: 'bcrypt',
      label: 'bcrypt (Modular Crypt Format)',
      candidates: [
        {
          name: 'bcrypt',
          family: 'bcrypt',
          bits: 192,
          hexChars: 0,
          category: 'Password hash (MCF)',
          reason: `Recognized bcrypt prefix; cost factor ${cost}`,
          matchClass: 'recognized-format',
        },
      ],
      explanation:
        'Structured Modular Crypt Format identified as bcrypt. This is format recognition, not a raw hex digest length match.',
    };
  }

  // Argon2: $argon2i$ / $argon2d$ / $argon2id$
  if (/^\$argon2(id|i|d)\$v=\d+\$/.test(normalized)) {
    const variant = normalized.startsWith('$argon2id$')
      ? 'Argon2id'
      : normalized.startsWith('$argon2i$')
        ? 'Argon2i'
        : 'Argon2d';
    return {
      kind: 'argon2',
      label: variant,
      candidates: [
        {
          name: variant,
          family: 'Argon2',
          bits: 0,
          hexChars: 0,
          category: 'Password hash (PHC string)',
          reason: 'Recognized Argon2 PHC-encoded string',
          matchClass: 'recognized-format',
        },
      ],
      explanation:
        'Structured Argon2 password-hash string identified by prefix and parameters.',
    };
  }

  // PBKDF2 common MCF-ish: $pbkdf2-sha256$...
  if (/^\$pbkdf2(-sha(1|256|512))?\$/i.test(normalized)) {
    return {
      kind: 'pbkdf2',
      label: 'PBKDF2 (encoded)',
      candidates: [
        {
          name: 'PBKDF2',
          family: 'PBKDF2',
          bits: 0,
          hexChars: 0,
          category: 'Password hash (encoded)',
          reason: 'Recognized PBKDF2 encoded format prefix',
          matchClass: 'recognized-format',
        },
      ],
      explanation: 'Structured PBKDF2 hash encoding detected by prefix.',
    };
  }

  return null;
}

export function classifyHashInput(raw: string): HashIdentifierResult | null {
  const original = raw;
  const normalized = normalizeHashInput(raw);
  if (normalized === '') return null;

  const structured = detectStructuredHashFormat(normalized);
  if (structured) {
    return {
      mode: 'identify',
      original,
      normalized,
      format: structured.label,
      hexValid: false,
      charCount: normalized.length,
      byteLength: 0,
      bitLength: 0,
      candidates: structured.candidates,
      explanation: structured.explanation,
      statusLabel: 'Recognized structured hash format',
      summaryText: [
        'Hash Identifier',
        `Format: ${structured.label}`,
        `Input: ${normalized}`,
        ...structured.candidates.map((c) => `Match: ${c.name}`),
      ].join('\n'),
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const hexValid = validateHexadecimalHash(normalized);
  if (!hexValid) {
    return {
      mode: 'identify',
      original,
      normalized,
      format: 'Unsupported / invalid',
      hexValid: false,
      charCount: normalized.length,
      byteLength: 0,
      bitLength: 0,
      candidates: [],
      explanation:
        'Input is not valid hexadecimal and does not match supported structured formats (bcrypt, Argon2, PBKDF2).',
      statusLabel: 'Invalid or unsupported format',
      summaryText: ['Hash Identifier', 'Status: invalid/unsupported'].join(
        '\n'
      ),
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  // Odd length hex is unusual for digests
  const charCount = normalized.length;
  const byteLength = calculateDigestBytes(charCount);
  const bitLength = calculateDigestBits(charCount);
  const candidates = identifyHashCandidates(charCount);

  if (charCount % 2 !== 0) {
    return {
      mode: 'identify',
      original,
      normalized,
      format: 'Hexadecimal (odd length)',
      hexValid: true,
      charCount,
      byteLength,
      bitLength,
      candidates: [],
      explanation:
        'Hexadecimal characters accepted, but odd length is unusual for standard digests. No algorithm candidates matched.',
      statusLabel: 'Valid hex — no known digest length match',
      summaryText: [
        'Hash Identifier',
        `Chars: ${charCount}`,
        'No candidates',
      ].join('\n'),
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (candidates.length === 0) {
    return {
      mode: 'identify',
      original,
      normalized,
      format: 'Hexadecimal digest',
      hexValid: true,
      charCount,
      byteLength,
      bitLength,
      candidates: [],
      explanation: `Valid ${charCount}-character hex (${bitLength} bits) but not in the supported algorithm length registry.`,
      statusLabel: 'Valid hex — unsupported length',
      summaryText: [
        'Hash Identifier',
        `Chars: ${charCount} · ${bitLength} bits`,
        'No registry candidates',
      ].join('\n'),
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const ambiguous = candidates.length > 1;
  return {
    mode: 'identify',
    original,
    normalized,
    format: 'Hexadecimal digest',
    hexValid: true,
    charCount,
    byteLength,
    bitLength,
    candidates,
    explanation: ambiguous
      ? `Possible matches only: ${candidates.length} algorithms produce a ${bitLength}-bit (${charCount}-hex) digest. Length alone cannot prove which algorithm generated this value.`
      : `Digest length matches the ${candidates[0].name} family (${bitLength} bits). Still treat as a possible match unless additional context is known.`,
    statusLabel: ambiguous
      ? 'Multiple possible algorithms'
      : 'Possible algorithm match',
    summaryText: [
      'Hash Identifier',
      `Digest: ${charCount} hex · ${byteLength} bytes · ${bitLength} bits`,
      ...candidates.map((c) => `Possible: ${c.name}`),
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

function bytesToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** Sync MD5; async Web Crypto for SHA-*. */
export async function generateHash(
  text: string,
  algo: GenerateAlgo
): Promise<string> {
  if (algo === 'MD5') {
    return md5Hex(text);
  }
  const subtleName =
    algo === 'SHA-1'
      ? 'SHA-1'
      : algo === 'SHA-256'
        ? 'SHA-256'
        : algo === 'SHA-384'
          ? 'SHA-384'
          : 'SHA-512';
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest(subtleName, data);
  return bytesToHex(digest);
}

export function formatResultSummary(
  result: HashIdentifierResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
