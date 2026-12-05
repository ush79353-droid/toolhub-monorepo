/**
 * Op-amp closed-loop voltage gain — pure engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type OpAmpGainResult,
  type OpAmpType,
  type ResistanceUnit,
} from './types';

export function normalizeResistance(
  value: number,
  unit: ResistanceUnit
): number {
  switch (unit) {
    case 'ohm':
      return value;
    case 'kohm':
      return value * 1e3;
    case 'mohm':
      return value * 1e6;
  }
}

export function formatResistance(ohm: number): string {
  const a = Math.abs(ohm);
  if (a >= 1e6) return `${trimNum(ohm / 1e6)} MΩ`;
  if (a >= 1e3) return `${trimNum(ohm / 1e3)} kΩ`;
  return `${trimNum(ohm)} Ω`;
}

function trimNum(n: number): string {
  if (!Number.isFinite(n)) return '—';
  return String(parseFloat(n.toPrecision(8)));
}

export function formatGainResult(gain: number): string {
  return trimNum(gain);
}

/** Av = −Rf / Rin */
export function calculateInvertingGain(rinOhm: number, rfOhm: number): number {
  return -rfOhm / rinOhm;
}

/** Av = 1 + Rf / Rin */
export function calculateNonInvertingGain(
  rinOhm: number,
  rfOhm: number
): number {
  return 1 + rfOhm / rinOhm;
}

export function calculateOpAmpGain(
  type: OpAmpType,
  rinOhm: number,
  rfOhm: number
): number {
  return type === 'inverting'
    ? calculateInvertingGain(rinOhm, rfOhm)
    : calculateNonInvertingGain(rinOhm, rfOhm);
}

export function convertOpAmpGain(
  type: OpAmpType,
  rinOhm: number,
  rfOhm: number
): OpAmpGainResult {
  const gain = calculateOpAmpGain(type, rinOhm, rfOhm);
  const rinLabel = formatResistance(rinOhm);
  const rfLabel = formatResistance(rfOhm);
  const formula =
    type === 'inverting' ? 'Av = −Rf / Rin' : 'Av = 1 + (Rf / Rin)';
  const substitution =
    type === 'inverting'
      ? `Av = −${rfLabel} / ${rinLabel}`
      : `Av = 1 + (${rfLabel} / ${rinLabel})`;
  const phaseNote =
    type === 'inverting'
      ? '180° inverted (output opposite polarity to input).'
      : 'Same phase (output in phase with input).';
  const typeLabel =
    type === 'inverting' ? 'Inverting op-amp' : 'Non-inverting op-amp';
  const primaryValue = formatGainResult(gain);

  return {
    type,
    rinOhm,
    rfOhm,
    gain,
    formula,
    substitution,
    phaseNote,
    primaryLabel: 'Gain (Av)',
    primaryValue,
    summaryText: [
      'Op-Amp Gain Calculator',
      `Type: ${typeLabel}`,
      `Rin: ${rinLabel}`,
      `Rf: ${rfLabel}`,
      `Formula: ${formula}`,
      `Substitution: ${substitution}`,
      `Av = ${primaryValue}`,
      `Phase: ${phaseNote}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: OpAmpGainResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
