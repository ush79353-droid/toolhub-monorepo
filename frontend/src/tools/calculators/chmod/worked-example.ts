/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default directory mode 755',
  inputs: {
    user: { read: true, write: true, execute: true },
    group: { read: true, write: false, execute: true },
    other: { read: true, write: false, execute: true },
    setuid: false,
    setgid: false,
    sticky: false,
  },
  outputs: {
    octal: '755',
    octalDigits: { special: 0, user: 7, group: 5, other: 5 },
    symbolic: 'rwxr-xr-x',
    binary: '111 101 101',
    binarySpecial: null,
    command: 'chmod 755 filename',
  },
  prose:
    'Owner rwx with group and other r-x yields octal 755 (symbolic rwxr-xr-x), so the command is chmod 755 filename.',
} as const;
