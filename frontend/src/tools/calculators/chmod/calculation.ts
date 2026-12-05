/**
 * Chmod Calculator — pure Unix mode engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type ChmodResult,
  type PermissionBits,
} from './types';

export const PERM_MAP = [
  { label: 'Read and write and execute', symbolic: 'rwx', octal: 7, binary: '111' },
  { label: 'Read and write', symbolic: 'rw-', octal: 6, binary: '110' },
  { label: 'Read and execute', symbolic: 'r-x', octal: 5, binary: '101' },
  { label: 'Read only', symbolic: 'r--', octal: 4, binary: '100' },
  { label: 'Write and execute', symbolic: '-wx', octal: 3, binary: '011' },
  { label: 'Write only', symbolic: '-w-', octal: 2, binary: '010' },
  { label: 'Execute only', symbolic: '--x', octal: 1, binary: '001' },
  { label: 'None', symbolic: '---', octal: 0, binary: '000' },
] as const;

export function classDigit(bits: PermissionBits): number {
  return (
    (bits.read ? 4 : 0) + (bits.write ? 2 : 0) + (bits.execute ? 1 : 0)
  );
}

export function digitToBits(digit: number): PermissionBits {
  const d = digit & 7;
  return {
    read: (d & 4) !== 0,
    write: (d & 2) !== 0,
    execute: (d & 1) !== 0,
  };
}

export function calculateSpecialDigit(
  setuid: boolean,
  setgid: boolean,
  sticky: boolean
): number {
  return (setuid ? 4 : 0) + (setgid ? 2 : 0) + (sticky ? 1 : 0);
}

export function calculateOctalPermissions(
  user: PermissionBits,
  group: PermissionBits,
  other: PermissionBits,
  setuid: boolean,
  setgid: boolean,
  sticky: boolean
): { special: number; user: number; group: number; other: number; octal: string } {
  const special = calculateSpecialDigit(setuid, setgid, sticky);
  const u = classDigit(user);
  const g = classDigit(group);
  const o = classDigit(other);
  const octal =
    special > 0
      ? `${special}${u}${g}${o}`
      : `${u}${g}${o}`;
  return { special, user: u, group: g, other: o, octal };
}

function execChar(
  execute: boolean,
  special: boolean,
  sticky: boolean
): string {
  if (sticky) {
    if (special) return execute ? 't' : 'T';
  }
  if (special) return execute ? 's' : 'S';
  return execute ? 'x' : '-';
}

/** Nine-character symbolic mode (ugo), with s/S/t/T for specials. */
export function calculateSymbolicPermissions(
  user: PermissionBits,
  group: PermissionBits,
  other: PermissionBits,
  setuid: boolean,
  setgid: boolean,
  sticky: boolean
): string {
  const u =
    (user.read ? 'r' : '-') +
    (user.write ? 'w' : '-') +
    execChar(user.execute, setuid, false);
  const g =
    (group.read ? 'r' : '-') +
    (group.write ? 'w' : '-') +
    execChar(group.execute, setgid, false);
  const o =
    (other.read ? 'r' : '-') +
    (other.write ? 'w' : '-') +
    execChar(other.execute, sticky, true);
  return u + g + o;
}

export function calculateBinaryPermissions(
  user: PermissionBits,
  group: PermissionBits,
  other: PermissionBits
): string {
  const triple = (b: PermissionBits) =>
    `${b.read ? '1' : '0'}${b.write ? '1' : '0'}${b.execute ? '1' : '0'}`;
  return `${triple(user)} ${triple(group)} ${triple(other)}`;
}

export function generateChmodCommand(octal: string): string {
  return `chmod ${octal} filename`;
}

export function bitsFromSymbolicClass(
  chars: string
): { bits: PermissionBits; setuidLike: boolean; stickyLike: boolean } {
  if (chars.length !== 3) {
    return {
      bits: { read: false, write: false, execute: false },
      setuidLike: false,
      stickyLike: false,
    };
  }
  const [r, w, x] = chars;
  const setuidLike = x === 's' || x === 'S';
  const stickyLike = x === 't' || x === 'T';
  return {
    bits: {
      read: r === 'r',
      write: w === 'w',
      execute: x === 'x' || x === 's' || x === 't',
    },
    setuidLike,
    stickyLike,
  };
}

/** Normalize symbolic: strip optional leading type char (-, d, l, …). */
export function normalizeSymbolicInput(raw: string): string {
  const t = raw.trim().replace(/\s+/g, '');
  if (/^[a-zA-Z.\-]/.test(t) && t.length === 10) {
    return t.slice(1);
  }
  return t;
}

export function convertSymbolicToBits(symbolicRaw: string): {
  ok: true;
  user: PermissionBits;
  group: PermissionBits;
  other: PermissionBits;
  setuid: boolean;
  setgid: boolean;
  sticky: boolean;
} | { ok: false; error: string } {
  const s = normalizeSymbolicInput(symbolicRaw);
  if (!/^[r-][w-][xsS-][r-][w-][xsS-][r-][w-][xtT-]$/.test(s)) {
    return {
      ok: false,
      error:
        'Enter a 9-character symbolic mode (e.g. rwxr-xr-x or rwsr-xr-x).',
    };
  }
  const u = bitsFromSymbolicClass(s.slice(0, 3));
  const g = bitsFromSymbolicClass(s.slice(3, 6));
  const o = bitsFromSymbolicClass(s.slice(6, 9));
  return {
    ok: true,
    user: u.bits,
    group: g.bits,
    other: o.bits,
    setuid: u.setuidLike,
    setgid: g.setuidLike,
    sticky: o.stickyLike,
  };
}

export function convertSymbolicToOctal(symbolic: string): string | { error: string } {
  const parsed = convertSymbolicToBits(symbolic);
  if (!parsed.ok) return { error: parsed.error };
  return calculateOctalPermissions(
    parsed.user,
    parsed.group,
    parsed.other,
    parsed.setuid,
    parsed.setgid,
    parsed.sticky
  ).octal;
}

export function convertOctalToBits(octalRaw: string): {
  ok: true;
  user: PermissionBits;
  group: PermissionBits;
  other: PermissionBits;
  setuid: boolean;
  setgid: boolean;
  sticky: boolean;
} | { ok: false; error: string } {
  const t = octalRaw.trim();
  if (!/^[0-7]{3,4}$/.test(t)) {
    return {
      ok: false,
      error: 'Enter a 3- or 4-digit octal mode using digits 0–7 only.',
    };
  }
  const padded = t.length === 3 ? `0${t}` : t;
  const special = Number(padded[0]);
  const user = digitToBits(Number(padded[1]));
  const group = digitToBits(Number(padded[2]));
  const other = digitToBits(Number(padded[3]));
  return {
    ok: true,
    user,
    group,
    other,
    setuid: (special & 4) !== 0,
    setgid: (special & 2) !== 0,
    sticky: (special & 1) !== 0,
  };
}

export function convertOctalToSymbolic(octal: string): string | { error: string } {
  const parsed = convertOctalToBits(octal);
  if (!parsed.ok) return { error: parsed.error };
  return calculateSymbolicPermissions(
    parsed.user,
    parsed.group,
    parsed.other,
    parsed.setuid,
    parsed.setgid,
    parsed.sticky
  );
}

export function convertBinaryToBits(binaryRaw: string): {
  ok: true;
  user: PermissionBits;
  group: PermissionBits;
  other: PermissionBits;
} | { ok: false; error: string } {
  const digits = binaryRaw.replace(/\s+/g, '');
  if (!/^[01]{9}$/.test(digits)) {
    return {
      ok: false,
      error:
        'Enter 9 binary bits (e.g. 111101101 or 111 101 101).',
    };
  }
  const trip = (i: number): PermissionBits => ({
    read: digits[i] === '1',
    write: digits[i + 1] === '1',
    execute: digits[i + 2] === '1',
  });
  return {
    ok: true,
    user: trip(0),
    group: trip(3),
    other: trip(6),
  };
}

export function convertBinaryToSymbolic(
  binary: string
): string | { error: string } {
  const parsed = convertBinaryToBits(binary);
  if (!parsed.ok) return { error: parsed.error };
  return calculateSymbolicPermissions(
    parsed.user,
    parsed.group,
    parsed.other,
    false,
    false,
    false
  );
}

export function convertSymbolicToBinary(
  symbolic: string
): string | { error: string } {
  const parsed = convertSymbolicToBits(symbolic);
  if (!parsed.ok) return { error: parsed.error };
  return calculateBinaryPermissions(
    parsed.user,
    parsed.group,
    parsed.other
  );
}

export function generateChmodResult(
  user: PermissionBits,
  group: PermissionBits,
  other: PermissionBits,
  setuid: boolean,
  setgid: boolean,
  sticky: boolean
): ChmodResult {
  const digits = calculateOctalPermissions(
    user,
    group,
    other,
    setuid,
    setgid,
    sticky
  );
  const symbolic = calculateSymbolicPermissions(
    user,
    group,
    other,
    setuid,
    setgid,
    sticky
  );
  const binary = calculateBinaryPermissions(user, group, other);
  const special = digits.special;
  const binarySpecial =
    special > 0
      ? `${(special & 4) !== 0 ? '1' : '0'}${(special & 2) !== 0 ? '1' : '0'}${
          (special & 1) !== 0 ? '1' : '0'
        }`
      : null;
  const command = generateChmodCommand(digits.octal);
  const summaryText = [
    'Chmod Calculator',
    `Command: ${command}`,
    `Symbolic: ${symbolic}`,
    `Octal: ${digits.octal}`,
    `Binary: ${binary}`,
  ].join('\n');

  return {
    octal: digits.octal,
    octalDigits: {
      special: digits.special,
      user: digits.user,
      group: digits.group,
      other: digits.other,
    },
    symbolic,
    binary,
    binarySpecial,
    command,
    interpretation: {
      read: { user: user.read, group: group.read, other: other.read },
      write: { user: user.write, group: group.write, other: other.write },
      execute: {
        user: user.execute,
        group: group.execute,
        other: other.execute,
      },
    },
    specialEnabled: { setuid, setgid, sticky },
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ChmodResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
