/**
 * Hash Identifier — types, algorithm registry metadata, defaults.
 */

export type HashMode = 'identify' | 'generate';

export type MatchClass = 'possible' | 'recognized-format';

export interface AlgorithmMeta {
  name: string;
  family: string;
  bits: number;
  hexChars: number;
  category: string;
}

/** Hex-digest candidates keyed by hex character length. */
export const HEX_LENGTH_CANDIDATES: Readonly<
  Record<number, readonly AlgorithmMeta[]>
> = {
  32: [
    { name: 'MD5', family: 'MD', bits: 128, hexChars: 32, category: 'Cryptographic digest' },
    { name: 'MD4', family: 'MD', bits: 128, hexChars: 32, category: 'Cryptographic digest' },
    { name: 'MD2', family: 'MD', bits: 128, hexChars: 32, category: 'Cryptographic digest' },
    { name: 'NTLM', family: 'NTLM', bits: 128, hexChars: 32, category: 'Password hash (raw MD4)' },
    { name: 'RIPEMD-128', family: 'RIPEMD', bits: 128, hexChars: 32, category: 'Cryptographic digest' },
  ],
  40: [
    { name: 'SHA-1', family: 'SHA-1', bits: 160, hexChars: 40, category: 'Cryptographic digest' },
    { name: 'RIPEMD-160', family: 'RIPEMD', bits: 160, hexChars: 40, category: 'Cryptographic digest' },
    { name: 'Tiger-160', family: 'Tiger', bits: 160, hexChars: 40, category: 'Cryptographic digest' },
  ],
  56: [
    { name: 'SHA-224', family: 'SHA-2', bits: 224, hexChars: 56, category: 'Cryptographic digest' },
    { name: 'SHA-512/224', family: 'SHA-2', bits: 224, hexChars: 56, category: 'Cryptographic digest' },
    { name: 'SHA3-224', family: 'SHA-3', bits: 224, hexChars: 56, category: 'Cryptographic digest' },
  ],
  64: [
    { name: 'SHA-256', family: 'SHA-2', bits: 256, hexChars: 64, category: 'Cryptographic digest' },
    { name: 'SHA-512/256', family: 'SHA-2', bits: 256, hexChars: 64, category: 'Cryptographic digest' },
    { name: 'SHA3-256', family: 'SHA-3', bits: 256, hexChars: 64, category: 'Cryptographic digest' },
    { name: 'BLAKE2s-256', family: 'BLAKE2', bits: 256, hexChars: 64, category: 'Cryptographic digest' },
  ],
  96: [
    { name: 'SHA-384', family: 'SHA-2', bits: 384, hexChars: 96, category: 'Cryptographic digest' },
    { name: 'SHA3-384', family: 'SHA-3', bits: 384, hexChars: 96, category: 'Cryptographic digest' },
  ],
  128: [
    { name: 'SHA-512', family: 'SHA-2', bits: 512, hexChars: 128, category: 'Cryptographic digest' },
    { name: 'SHA3-512', family: 'SHA-3', bits: 512, hexChars: 128, category: 'Cryptographic digest' },
    { name: 'BLAKE2b-512', family: 'BLAKE2', bits: 512, hexChars: 128, category: 'Cryptographic digest' },
    { name: 'Whirlpool', family: 'Whirlpool', bits: 512, hexChars: 128, category: 'Cryptographic digest' },
  ],
};

export type GenerateAlgo =
  | 'MD5'
  | 'SHA-1'
  | 'SHA-256'
  | 'SHA-384'
  | 'SHA-512';

export const GENERATE_ALGOS: readonly {
  value: GenerateAlgo;
  label: string;
}[] = [
  { value: 'MD5', label: 'MD5' },
  { value: 'SHA-1', label: 'SHA-1' },
  { value: 'SHA-256', label: 'SHA-256' },
  { value: 'SHA-384', label: 'SHA-384' },
  { value: 'SHA-512', label: 'SHA-512' },
];

export interface HashExample {
  label: string;
  hash: string;
  note: string;
}

/** Verified digests of the ASCII string "hello" (node:crypto), plus format samples. */
export const HASH_EXAMPLES: readonly HashExample[] = [
  {
    label: 'MD5',
    hash: '5d41402abc4b2a76b9719d911017c592',
    note: 'MD5("hello") — 128-bit',
  },
  {
    label: 'SHA-1',
    hash: 'aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d',
    note: 'SHA-1("hello") — 160-bit',
  },
  {
    label: 'SHA-224',
    hash: 'ea09ae9cc6768c50fcee903ed054556e5bfc8347907f12598aa24193',
    note: 'SHA-224("hello") — 224-bit',
  },
  {
    label: 'SHA-256',
    hash: '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824',
    note: 'SHA-256("hello") — 256-bit',
  },
  {
    label: 'SHA-384',
    hash: '59e1748777448c69de6b800d7a33bbfb9ff1b463e44354c3553bcdb9c666fa90125a3c79f90397bdf5f6a13de828684f',
    note: 'SHA-384("hello") — 384-bit',
  },
  {
    label: 'SHA-512',
    hash: '9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca72323c3d99ba5c11d7c7acc6e14b8c5da0c4663475c2e5c3adef46f73bcdec043',
    note: 'SHA-512("hello") — 512-bit',
  },
  {
    label: 'SHA-512/224',
    hash: 'fe8509ed1fb7dcefc27e6ac1a80eddbec4cb3d2c6fe565244374061c',
    note: 'SHA-512/224("hello") — 224-bit',
  },
  {
    label: 'SHA-512/256',
    hash: 'e30d87cfa2a75db545eac4d61baf970366a8357c7f72fa95b52d0accb698f13a',
    note: 'SHA-512/256("hello") — 256-bit',
  },
  {
    label: 'RIPEMD-160',
    hash: '108f07b8382412612c048d07d13f814118445acd',
    note: 'RIPEMD-160("hello") — 160-bit',
  },
  {
    label: 'bcrypt',
    hash: '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    note: 'Modular Crypt Format (bcrypt)',
  },
  {
    label: 'Argon2',
    hash: '$argon2id$v=19$m=65536,t=3,p=4$c29tZXNhbHQ$RdescudvJCsgt3ub+b+dWRWJTmaaJObG',
    note: 'Argon2id encoded hash',
  },
];

export interface HashCandidate {
  name: string;
  family: string;
  bits: number;
  hexChars: number;
  category: string;
  reason: string;
  matchClass: MatchClass;
}

export interface HashIdentifierInput {
  mode: HashMode;
  hashText: string;
  generateText: string;
  generateAlgo: GenerateAlgo;
  examplesOpen: boolean;
}

export interface HashIdentifierResult {
  mode: HashMode;
  original: string;
  normalized: string;
  format: string;
  hexValid: boolean;
  charCount: number;
  byteLength: number;
  bitLength: number;
  candidates: HashCandidate[];
  explanation: string;
  statusLabel: string;
  /** Generate mode */
  generatedDigest?: string;
  generateAlgo?: GenerateAlgo;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type HiFieldErrors = {
  hashText?: string;
  generateText?: string;
  form?: string;
};

export const GUIDANCE_NOTE =
  'Paste a hex digest or structured password hash (bcrypt / Argon2). Length yields possible algorithms—not a definitive ID. Optional Generate mode uses Web Crypto (and MD5).';

export const MODEL_NOTE =
  'Digest length alone cannot prove which algorithm produced a raw hex hash. Multiple algorithms share the same output size.';

export const DISCLAIMER =
  'Identification is local and length/format-based. Hashes are not encryption and cannot be “decrypted.” MD5 and SHA-1 are unsuitable for modern collision-resistant security.';

export function createEmptyInput(): HashIdentifierInput {
  return {
    mode: 'identify',
    hashText: '',
    generateText: 'hello',
    generateAlgo: 'SHA-256',
    examplesOpen: true,
  };
}

export function createBlankInput(): HashIdentifierInput {
  return {
    mode: 'identify',
    hashText: '',
    generateText: '',
    generateAlgo: 'SHA-256',
    examplesOpen: true,
  };
}
