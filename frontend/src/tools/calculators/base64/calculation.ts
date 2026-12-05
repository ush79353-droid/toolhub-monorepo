import {
  DISCLAIMER,
  MODEL_NOTE,
  type Base64Mode,
  type Base64Result,
} from './types';

const ALPHABET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/** Strip whitespace for decode; do not invent characters. */
export function normalizeBase64Input(raw: string): string {
  return raw.replace(/\s+/g, '');
}

/**
 * Strict Base64: A–Z a–z 0–9 + / with optional = padding only at end.
 * Length after normalize must be multiple of 4 (empty allowed → caller handles).
 */
export function validateBase64(raw: string): {
  ok: boolean;
  normalized: string;
  message?: string;
} {
  const normalized = normalizeBase64Input(raw);
  if (normalized === '') {
    return { ok: false, normalized, message: 'Enter a Base64 string to decode.' };
  }
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
    return {
      ok: false,
      normalized,
      message:
        'Invalid Base64: use A–Z, a–z, 0–9, +, /, and = padding only at the end.',
    };
  }
  if (normalized.includes('=')) {
    const pad = normalized.match(/=+$/)?.[0] ?? '';
    if (pad.length > 2 || normalized.indexOf('=') !== normalized.length - pad.length) {
      return {
        ok: false,
        normalized,
        message: 'Invalid Base64 padding.',
      };
    }
  }
  if (normalized.length % 4 !== 0) {
    return {
      ok: false,
      normalized,
      message: 'Invalid Base64 length (must be a multiple of 4 after removing spaces).',
    };
  }
  return { ok: true, normalized };
}

/** UTF-8 text → standard Base64 (no btoa on raw Unicode). */
export function encodeBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const remaining = bytes.length - i;
    const b0 = bytes[i]!;
    const b1 = remaining > 1 ? bytes[i + 1]! : 0;
    const b2 = remaining > 2 ? bytes[i + 2]! : 0;
    const n = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHABET[(n >> 18) & 63]!;
    out += ALPHABET[(n >> 12) & 63]!;
    out += remaining > 1 ? ALPHABET[(n >> 6) & 63]! : '=';
    out += remaining > 2 ? ALPHABET[n & 63]! : '=';
  }
  return out;
}

/** Standard Base64 → UTF-8 text. Throws on invalid input / UTF-8. */
export function decodeBase64(base64String: string): string {
  const check = validateBase64(base64String);
  if (!check.ok) {
    throw new Error(check.message ?? 'Invalid Base64.');
  }
  const s = check.normalized;
  const bytes: number[] = [];
  for (let i = 0; i < s.length; i += 4) {
    const c0 = ALPHABET.indexOf(s[i]!);
    const c1 = ALPHABET.indexOf(s[i + 1]!);
    const c2 = s[i + 2] === '=' ? -1 : ALPHABET.indexOf(s[i + 2]!);
    const c3 = s[i + 3] === '=' ? -1 : ALPHABET.indexOf(s[i + 3]!);
    if (c0 < 0 || c1 < 0 || (c2 < -1) || (c3 < -1)) {
      throw new Error('Invalid Base64 character.');
    }
    if (c2 === -1 && c3 !== -1) {
      throw new Error('Invalid Base64 padding.');
    }
    const n =
      (c0 << 18) |
      (c1 << 12) |
      ((c2 < 0 ? 0 : c2) << 6) |
      (c3 < 0 ? 0 : c3);
    bytes.push((n >> 16) & 255);
    if (c2 >= 0) bytes.push((n >> 8) & 255);
    if (c3 >= 0) bytes.push(n & 255);
  }
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(
      new Uint8Array(bytes)
    );
  } catch {
    throw new Error('Decoded bytes are not valid UTF-8 text.');
  }
}

export function runBase64(
  mode: Base64Mode,
  text: string
): { output: string } | { error: string } {
  if (mode === 'encode') {
    if (text === '') {
      return { error: 'Enter text to encode.' };
    }
    return { output: encodeBase64(text) };
  }
  try {
    return { output: decodeBase64(text) };
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'Unable to decode Base64.',
    };
  }
}

export function generateBase64Result(
  mode: Base64Mode,
  output: string
): Base64Result {
  return {
    mode,
    output,
    summaryText:
      mode === 'encode'
        ? `Encoded (Base64):\n${output}`
        : `Decoded text:\n${output}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  mode: Base64Mode,
  input: string,
  result: Base64Result,
  pageUrl: string
): string {
  const preview =
    input.length > 200 ? `${input.slice(0, 200)}…` : input;
  return [
    `Mode: ${mode}`,
    `Input: ${preview}`,
    result.summaryText.length > 500
      ? `${result.summaryText.slice(0, 500)}…`
      : result.summaryText,
    pageUrl,
  ].join('\n');
}
