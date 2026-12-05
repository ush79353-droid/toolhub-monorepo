/**
 * Hamming Code engine — 1-based positions, left-to-right display.
 * Data bits fill non-power-of-two positions in order.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type BitCell,
  type HammingResult,
  type ParityType,
  type SecdedStatus,
} from './types';

export function isPowerOfTwo(n: number): boolean {
  return n > 0 && (n & (n - 1)) === 0;
}

/** Smallest r with 2^r >= m + r + 1 */
export function calculateParityBitCount(dataBitCount: number): number {
  if (dataBitCount < 1) return 0;
  let r = 0;
  while (2 ** r < dataBitCount + r + 1) {
    r += 1;
  }
  return r;
}

export function generateParityPositions(r: number): number[] {
  const positions: number[] = [];
  for (let i = 0; i < r; i++) {
    positions.push(2 ** i);
  }
  return positions;
}

export function validateBinaryInput(
  raw: string,
  opts?: { minLen?: number; maxLen?: number; allowEmpty?: boolean }
): { ok: boolean; bits: string; error?: string } {
  const t = raw.trim().replace(/\s/g, '');
  if (t === '') {
    if (opts?.allowEmpty) return { ok: true, bits: '' };
    return { ok: false, bits: '', error: 'Please enter a binary string.' };
  }
  if (!/^[01]+$/.test(t)) {
    return {
      ok: false,
      bits: '',
      error: 'Only binary digits 0 and 1 are allowed.',
    };
  }
  if (opts?.minLen != null && t.length < opts.minLen) {
    return {
      ok: false,
      bits: '',
      error: `Need at least ${opts.minLen} bits.`,
    };
  }
  if (opts?.maxLen != null && t.length > opts.maxLen) {
    return {
      ok: false,
      bits: '',
      error: `At most ${opts.maxLen} bits supported.`,
    };
  }
  return { ok: true, bits: t };
}

function parityTarget(parity: ParityType): 0 | 1 {
  return parity === 'even' ? 0 : 1;
}

/** Sum bits at positions where (pos & p) !== 0. code[0] unused. */
function parityGroupSum(
  code: Array<'0' | '1' | null>,
  p: number,
  includeParitySlot: boolean
): number {
  let sum = 0;
  for (let pos = 1; pos < code.length; pos++) {
    if ((pos & p) === 0) continue;
    if (!includeParitySlot && pos === p) continue;
    if (code[pos] === '1') sum += 1;
  }
  return sum;
}

function setParityBit(
  code: Array<'0' | '1' | null>,
  p: number,
  parity: ParityType
): void {
  const sum = parityGroupSum(code, p, false);
  const need = parityTarget(parity);
  const bit = ((sum % 2) ^ need) as 0 | 1;
  code[p] = bit === 1 ? '1' : '0';
}

function codeArrayToString(code: Array<'0' | '1' | null>, n: number): string {
  let s = '';
  for (let pos = 1; pos <= n; pos++) {
    s += code[pos] ?? '0';
  }
  return s;
}

function computeOverallParityBit(
  body: string,
  parity: ParityType
): '0' | '1' {
  const ones = Array.from(body).filter((c) => c === '1').length;
  if (parity === 'even') {
    return ones % 2 === 0 ? '0' : '1';
  }
  return ones % 2 === 0 ? '1' : '0';
}

function overallParityOk(bits: string, parity: ParityType): boolean {
  const ones = Array.from(bits).filter((c) => c === '1').length;
  return parity === 'even' ? ones % 2 === 0 : ones % 2 === 1;
}

export function buildCells(
  encoded: string,
  r: number,
  secded: boolean,
  errorPos: number | null = null
): BitCell[] {
  const bodyLen = secded ? encoded.length - 1 : encoded.length;
  const cells: BitCell[] = [];
  for (let pos = 1; pos <= bodyLen; pos++) {
    const isParity = isPowerOfTwo(pos) && pos <= 2 ** (r - 1);
    cells.push({
      position: pos,
      type: isParity ? 'parity' : 'data',
      label: isParity ? `P${pos}` : 'D',
      bit: (encoded[pos - 1] ?? '0') as '0' | '1',
      isError: errorPos === pos,
    });
  }
  if (secded && encoded.length > bodyLen) {
    cells.push({
      position: encoded.length,
      type: 'overall',
      label: 'P₀',
      bit: (encoded[encoded.length - 1] ?? '0') as '0' | '1',
      isError: errorPos === encoded.length,
    });
  }
  return cells;
}

export function encodeHammingCode(
  dataBits: string,
  parity: ParityType,
  secded: boolean
): {
  encoded: string;
  r: number;
  parityPositions: number[];
  cells: BitCell[];
  breakdown: string[];
} {
  const m = dataBits.length;
  const r = calculateParityBitCount(m);
  const n = m + r;
  const parityPositions = generateParityPositions(r);
  const code: Array<'0' | '1' | null> = Array(n + 1).fill(null);

  let di = 0;
  for (let pos = 1; pos <= n; pos++) {
    if (isPowerOfTwo(pos)) continue;
    code[pos] = dataBits[di] === '1' ? '1' : '0';
    di += 1;
  }
  for (const p of parityPositions) {
    setParityBit(code, p, parity);
  }

  let encoded = codeArrayToString(code, n);
  if (secded) {
    encoded += computeOverallParityBit(encoded, parity);
  }

  const cells = buildCells(encoded, r, secded);
  const breakdown = [
    `Data bits m=${m}: ${dataBits}`,
    `Parity bits r=${r} (2^r ≥ m+r+1)`,
    `Parity positions: ${parityPositions.join(', ')}`,
    `Encoded (${parity} parity${secded ? ', SECDED' : ''}): ${encoded}`,
  ];

  return { encoded, r, parityPositions, cells, breakdown };
}

export function extractDataBits(codeword: string): string {
  let data = '';
  for (let pos = 1; pos <= codeword.length; pos++) {
    if (isPowerOfTwo(pos)) continue;
    data += codeword[pos - 1];
  }
  return data;
}

/** Infer r from Hamming body length n (= m + r). */
export function inferParityCountFromLength(n: number): number {
  let r = 0;
  while (2 ** r < n + 1) r += 1;
  while (r > 0 && 2 ** (r - 1) > n) r -= 1;
  return r;
}

export function formatSyndromeHighFirst(
  syndromeDecimal: number,
  r: number
): string {
  let s = '';
  for (let i = r - 1; i >= 0; i--) {
    s += syndromeDecimal & (1 << i) ? '1' : '0';
  }
  return s;
}

export function calculateSyndrome(
  body: string,
  parity: ParityType
): { syndromeDecimal: number; r: number; syndromeBits: string } {
  const n = body.length;
  const r = inferParityCountFromLength(n);
  const code: Array<'0' | '1' | null> = Array(n + 1).fill(null);
  for (let pos = 1; pos <= n; pos++) {
    code[pos] = body[pos - 1] === '1' ? '1' : '0';
  }

  let syndromeDecimal = 0;
  for (let i = 0; i < r; i++) {
    const p = 2 ** i;
    if (p > n) break;
    const sum = parityGroupSum(code, p, true);
    const fail = sum % 2 !== parityTarget(parity);
    if (fail) syndromeDecimal += p;
  }

  return {
    syndromeDecimal,
    r,
    syndromeBits: formatSyndromeHighFirst(syndromeDecimal, r),
  };
}

export function detectAndCorrect(
  received: string,
  parity: ParityType,
  secded: boolean
): {
  syndromeBits: string;
  syndromeDecimal: number;
  errorDetected: boolean;
  errorPosition: number | null;
  corrected: string;
  extractedData: string;
  secdedStatus: SecdedStatus;
  cells: BitCell[];
  r: number;
  parityPositions: number[];
  breakdown: string[];
} {
  const body = secded ? received.slice(0, -1) : received;
  const syn = calculateSyndrome(body, parity);
  const parityPositions = generateParityPositions(syn.r);

  let secdedStatus: SecdedStatus = secded ? 'no-error' : 'n/a';
  let errorPosition: number | null =
    syn.syndromeDecimal === 0 ? null : syn.syndromeDecimal;
  let corrected = received;
  let errorDetected = syn.syndromeDecimal !== 0;

  if (secded) {
    const overallOk = overallParityOk(received, parity);
    if (syn.syndromeDecimal === 0 && overallOk) {
      secdedStatus = 'no-error';
      errorDetected = false;
      errorPosition = null;
      corrected = received;
    } else if (syn.syndromeDecimal === 0 && !overallOk) {
      secdedStatus = 'overall-parity-error';
      errorDetected = true;
      errorPosition = received.length;
      const chars = Array.from(received);
      chars[chars.length - 1] = chars[chars.length - 1] === '1' ? '0' : '1';
      corrected = chars.join('');
    } else if (syn.syndromeDecimal !== 0 && !overallOk) {
      secdedStatus = 'single-corrected';
      errorDetected = true;
      if (
        errorPosition != null &&
        errorPosition >= 1 &&
        errorPosition <= body.length
      ) {
        const chars = Array.from(received);
        const idx = errorPosition - 1;
        chars[idx] = chars[idx] === '1' ? '0' : '1';
        corrected = chars.join('');
      }
    } else {
      secdedStatus = 'double-detected';
      errorDetected = true;
      corrected = received;
    }
  } else if (
    errorPosition != null &&
    errorPosition >= 1 &&
    errorPosition <= body.length
  ) {
    const chars = Array.from(body);
    const idx = errorPosition - 1;
    chars[idx] = chars[idx] === '1' ? '0' : '1';
    corrected = chars.join('');
  } else {
    corrected = body;
  }

  const extractFrom = secded ? corrected.slice(0, -1) : corrected;
  const extractedData = extractDataBits(extractFrom);
  const cells = buildCells(received, syn.r, secded, errorPosition);

  const breakdown = [
    `Received: ${received}`,
    `Syndrome: ${syn.syndromeBits} (decimal ${syn.syndromeDecimal})`,
    errorDetected
      ? `Error position: ${errorPosition ?? '—'}`
      : 'No single-bit error detected',
    secded ? `SECDED status: ${secdedStatus}` : '',
    `Corrected: ${corrected}`,
    `Extracted data: ${extractedData}`,
  ].filter(Boolean);

  return {
    syndromeBits: syn.syndromeBits,
    syndromeDecimal: syn.syndromeDecimal,
    errorDetected,
    errorPosition,
    corrected,
    extractedData,
    secdedStatus,
    cells,
    r: syn.r,
    parityPositions,
    breakdown,
  };
}

export function generateHammingResult(opts: {
  mode: 'encode' | 'detect' | 'decode';
  parity: ParityType;
  secded: boolean;
  dataBits: string;
  receivedCode: string;
}): HammingResult {
  if (opts.mode === 'encode') {
    const enc = encodeHammingCode(opts.dataBits, opts.parity, opts.secded);
    return {
      mode: opts.mode,
      parity: opts.parity,
      secded: opts.secded,
      dataBits: opts.dataBits,
      parityBitCount: enc.r,
      parityPositions: enc.parityPositions,
      encodedCode: enc.encoded,
      receivedCode: '',
      syndromeBits: '—',
      syndromeDecimal: 0,
      errorDetected: false,
      errorPosition: null,
      correctedCode: enc.encoded,
      extractedData: opts.dataBits,
      secdedStatus: 'n/a',
      cells: enc.cells,
      breakdownText: enc.breakdown.join('\n'),
      statusLabel: 'Encoded successfully',
      summaryText: [
        'Hamming Code Calculator',
        'Mode: Encode',
        `Data: ${opts.dataBits}`,
        `Parity: ${opts.parity}${opts.secded ? ' + SECDED' : ''}`,
        `Codeword: ${enc.encoded}`,
      ].join('\n'),
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const det = detectAndCorrect(opts.receivedCode, opts.parity, opts.secded);
  const statusLabel =
    det.secdedStatus === 'double-detected'
      ? 'Double-bit error detected (uncorrectable)'
      : !det.errorDetected
        ? 'No error detected'
        : det.secdedStatus === 'overall-parity-error'
          ? 'Overall parity bit error — corrected'
          : `Error at position ${det.errorPosition} — corrected`;

  return {
    mode: opts.mode,
    parity: opts.parity,
    secded: opts.secded,
    dataBits: det.extractedData,
    parityBitCount: det.r,
    parityPositions: det.parityPositions,
    encodedCode: '',
    receivedCode: opts.receivedCode,
    syndromeBits: det.syndromeBits,
    syndromeDecimal: det.syndromeDecimal,
    errorDetected: det.errorDetected,
    errorPosition: det.errorPosition,
    correctedCode: det.corrected,
    extractedData: det.extractedData,
    secdedStatus: det.secdedStatus,
    cells: det.cells,
    breakdownText: det.breakdown.join('\n'),
    statusLabel,
    summaryText: [
      'Hamming Code Calculator',
      `Mode: ${opts.mode}`,
      `Received: ${opts.receivedCode}`,
      `Syndrome: ${det.syndromeBits}`,
      `Corrected: ${det.corrected}`,
      `Data: ${det.extractedData}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: HammingResult,
  pageUrl: string
): string {
  return [result.summaryText, result.breakdownText, pageUrl].join('\n');
}
