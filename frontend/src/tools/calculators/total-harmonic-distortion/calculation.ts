/**
 * THD ↔ distortion attenuation (pure — no React / HTTP / Mongo).
 *
 * A_dB = 20 · log10(THD / 100)
 * THD  = 100 · 10^(A_dB / 20)
 */

import { DISCLAIMER, MODEL_NOTE, type ThdResult } from './types';

/** A_dB from THD percentage. THD must be > 0. */
export function thdPercentToAttenuationDb(thdPercent: number): number {
  return 20 * Math.log10(thdPercent / 100);
}

/** THD percentage from A_dB. */
export function attenuationDbToThdPercent(attenuationDb: number): number {
  return 100 * Math.pow(10, attenuationDb / 20);
}

/** Trim trailing zeros from a fixed decimal string. */
function trimZeros(s: string): string {
  if (!s.includes('.')) return s;
  return s.replace(/\.?0+$/, '');
}

/**
 * Format dB for display (≤4 decimals). Very large |values| may use sci.
 */
export function formatDb(value: number): string {
  if (!Number.isFinite(value)) return '';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs >= 1e6 || abs < 1e-4)) {
    return value.toExponential(4).replace(/\.?0+e/, 'e');
  }
  return trimZeros(value.toFixed(4));
}

/**
 * Format THD % (≤6 decimals). Extremely small values use scientific notation.
 */
export function formatThdPercent(value: number): string {
  if (!Number.isFinite(value)) return '';
  if (value === 0) return '0';
  const abs = Math.abs(value);
  if (abs < 1e-4 || abs >= 1e8) {
    return value.toExponential(6).replace(/\.?0+e/, 'e');
  }
  return trimZeros(value.toFixed(6));
}

export function generateThdResult(opts: {
  attenuationDb: number | null;
  thdPercent: number | null;
  zeroDistortion: boolean;
}): ThdResult {
  const { attenuationDb, thdPercent, zeroDistortion } = opts;

  let statusLabel = 'Ready';
  if (zeroDistortion) {
    statusLabel = 'Zero distortion (0% THD — no finite dB)';
  } else if (attenuationDb != null && thdPercent != null) {
    statusLabel = 'Converted';
  }

  const lines = ['Total Harmonic Distortion Calculator'];
  if (zeroDistortion) {
    lines.push('THD: 0%', 'Attenuation: — (zero distortion)');
  } else {
    if (thdPercent != null) lines.push(`THD: ${formatThdPercent(thdPercent)}%`);
    if (attenuationDb != null)
      lines.push(`Attenuation: ${formatDb(attenuationDb)} dB`);
  }

  return {
    attenuationDb,
    thdPercent,
    zeroDistortion,
    statusLabel,
    summaryText: lines.join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(result: ThdResult, pageUrl: string): string {
  return `${result.summaryText}\n${pageUrl}`;
}
