import {
  DISCLAIMER,
  FSK_ASSUMPTION,
  MODEL_NOTE,
  type BaudMethod,
  type BaudRateResult,
  type BaudUnit,
  type FreqUnit,
} from './types';

const FREQ_TO_HZ: Record<FreqUnit, number> = {
  Hz: 1,
  kHz: 1e3,
  MHz: 1e6,
  GHz: 1e9,
};

const BAUD_TO_BD: Record<BaudUnit, number> = {
  Bd: 1,
  kBd: 1e3,
  MBd: 1e6,
  GBd: 1e9,
};

export function convertFrequencyUnits(value: number, unit: FreqUnit): number {
  return value * FREQ_TO_HZ[unit];
}

export function convertBaudUnits(value: number, unit: BaudUnit): number {
  return value * BAUD_TO_BD[unit];
}

/** B = Rb / k */
export function calculateSimpleBaudRate(
  bitRateBps: number,
  bitsPerSymbol: number
): number {
  if (!(bitsPerSymbol > 0)) return NaN;
  return bitRateBps / bitsPerSymbol;
}

/** Ideal binary ASK Nyquist: B = BW / 2 */
export function calculateASKBaudRate(bandwidthHz: number): number {
  return bandwidthHz / 2;
}

/**
 * Educational FSK: BW ≈ Δf_sep + 2·B → B = (BW − Δf_sep) / 2
 * Δf_sep = full mark–space frequency separation (Hz).
 */
export function calculateFSKBaudRate(
  bandwidthHz: number,
  frequencySeparationHz: number
): number {
  return (bandwidthHz - frequencySeparationHz) / 2;
}

/** fs = B (one baud = one symbol/s) */
export function calculateSymbolFrequency(baudRateBd: number): number {
  return baudRateBd;
}

export function formatBaudNumber(n: number): string {
  if (!Number.isFinite(n) || n < 0) return '—';
  if (n === 0) return '0';
  if (n >= 1e6 || (n > 0 && n < 1e-3)) {
    return n.toExponential(4).replace(/\.?0+e/, 'e');
  }
  if (n >= 100) return String(Math.round(n * 1000) / 1000);
  return String(Number(n.toPrecision(6)));
}

export function formatBaudDisplay(baudBd: number): string {
  if (!(baudBd >= 0) || !Number.isFinite(baudBd)) return '—';
  if (baudBd >= 1e9) return `${formatBaudNumber(baudBd / 1e9)} GBd`;
  if (baudBd >= 1e6) return `${formatBaudNumber(baudBd / 1e6)} MBd`;
  if (baudBd >= 1e3) return `${formatBaudNumber(baudBd / 1e3)} kBd`;
  return `${formatBaudNumber(baudBd)} Bd`;
}

export function generateBaudResult(opts: {
  method: BaudMethod;
  baudBd?: number;
  symbolFreq?: number;
  bitsPerSymbol?: number;
}): BaudRateResult {
  const { method } = opts;

  if (method === 'frequency') {
    const fs = opts.symbolFreq ?? NaN;
    const display = `${formatBaudNumber(fs)} symbols/s`;
    return {
      method,
      primaryValue: fs,
      primaryUnit: 'symbols/s',
      displayPrimary: display,
      formula: 'fs = B',
      explanation:
        'Baud rate already equals symbol frequency (symbols per second). This is not the RF carrier frequency.',
      summaryText: `Symbol frequency: ${display}`,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const baudBd = opts.baudBd ?? NaN;
  const display = formatBaudDisplay(baudBd);
  let formula = '';
  let explanation = '';
  let secondary: string | undefined;

  if (method === 'simple') {
    formula = 'B = Rb / k';
    explanation =
      'Baud rate is bit rate divided by bits carried per symbol.';
    if (opts.bitsPerSymbol != null && opts.bitsPerSymbol > 0) {
      secondary = `Bits/symbol k = ${formatBaudNumber(opts.bitsPerSymbol)}`;
    }
  } else if (method === 'ask') {
    formula = 'B = BW / 2';
    explanation =
      'Ideal binary ASK Nyquist model: baud rate is half the ASK bandwidth. Practical BW varies with shaping and filtering.';
  } else {
    formula = 'B = (BW − Δf) / 2';
    explanation = FSK_ASSUMPTION;
    if (opts.bitsPerSymbol != null && opts.bitsPerSymbol > 0) {
      const rb = baudBd * opts.bitsPerSymbol;
      secondary = `Implied bit rate Rb = B × k ≈ ${formatBaudNumber(rb)} bps`;
    }
  }

  return {
    method,
    primaryValue: baudBd,
    primaryUnit: 'Bd',
    displayPrimary: display,
    formula,
    explanation,
    secondary,
    summaryText: `Baud rate: ${display} (${formula})`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BaudRateResult,
  pageUrl: string
): string {
  return [result.summaryText, result.formula, result.explanation, pageUrl]
    .filter(Boolean)
    .join('\n');
}
