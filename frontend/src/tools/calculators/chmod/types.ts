/**
 * Chmod Calculator — Unix/Linux mode bits (ugo + setuid/setgid/sticky).
 */

export const MODEL_NOTE =
  'Permissions: read=4, write=2, execute=1 per class. Special: setuid=4, setgid=2, sticky=1 (leading octal digit). Symbolic s/S and t/T follow execute bits.';

export const DISCLAIMER =
  'Illustrative Unix permission math for learning. Actual filesystem ACLs, umask, and OS policy can still restrict access. chmod 777 is rarely appropriate.';

export const GUIDANCE_NOTE =
  'Pick a mode: build a chmod command with the Allow/Deny controls, or convert between symbolic, octal, and binary. Defaults match 755 (rwxr-xr-x).';

export type ChmodMode =
  | 'find'
  | 'symbolic-to-octal'
  | 'octal-to-symbolic'
  | 'binary-to-symbolic'
  | 'symbolic-to-binary';

export const CHMOD_MODE_OPTIONS: readonly {
  value: ChmodMode;
  label: string;
}[] = [
  { value: 'find', label: 'Find chmod command' },
  { value: 'symbolic-to-octal', label: 'Convert symbolic to octal' },
  { value: 'octal-to-symbolic', label: 'Convert octal to symbolic' },
  { value: 'binary-to-symbolic', label: 'Convert binary to symbolic' },
  { value: 'symbolic-to-binary', label: 'Convert symbolic to binary' },
];

export type AllowDeny = boolean;

export interface PermissionBits {
  read: boolean;
  write: boolean;
  execute: boolean;
}

export interface ChmodInput {
  mode: ChmodMode;
  user: PermissionBits;
  group: PermissionBits;
  other: PermissionBits;
  setuid: boolean;
  setgid: boolean;
  sticky: boolean;
  /** Conversion-mode text input */
  convertInput: string;
  sections: {
    readOpen: boolean;
    writeOpen: boolean;
    executeOpen: boolean;
    specialOpen: boolean;
    resultsOpen: boolean;
  };
}

export interface ClassTriple {
  user: boolean;
  group: boolean;
  other: boolean;
}

export interface ChmodResult {
  octal: string;
  octalDigits: { special: number; user: number; group: number; other: number };
  symbolic: string;
  binary: string;
  binarySpecial: string | null;
  command: string;
  interpretation: {
    read: ClassTriple;
    write: ClassTriple;
    execute: ClassTriple;
  };
  specialEnabled: { setuid: boolean; setgid: boolean; sticky: boolean };
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ChmodFieldErrors = {
  form?: string;
  convertInput?: string;
};

/** Default: 755 — user rwx, group/other r-x, no specials. */
export function createEmptyInput(): ChmodInput {
  return {
    mode: 'find',
    user: { read: true, write: true, execute: true },
    group: { read: true, write: false, execute: true },
    other: { read: true, write: false, execute: true },
    setuid: false,
    setgid: false,
    sticky: false,
    convertInput: '',
    sections: {
      readOpen: true,
      writeOpen: true,
      executeOpen: true,
      specialOpen: true,
      resultsOpen: true,
    },
  };
}

/** Clear restores the same 755 defaults as reload (TEST 16). */
export function createBlankInput(): ChmodInput {
  return createEmptyInput();
}
