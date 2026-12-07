/**
 * Pure semitone / cents engine (no React / HTTP / Mongo).
 * n = 12 × log₂(f₂ / f₁); c = 1200 × log₂(f₂ / f₁)
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type SemitoneInput,
  type SemitoneResult,
} from './types';

/** log₂ via natural log for broad runtime support. */
export function log2(value: number): number {
  return Math.log(value) / Math.LN2;
}

export function semitonesBetweenHz(f1: number, f2: number): number {
  if (!(f1 > 0 && f2 > 0 && Number.isFinite(f1) && Number.isFinite(f2))) {
    throw new Error('Frequencies must be finite and greater than zero.');
  }
  return 12 * log2(f2 / f1);
}

export function centsBetweenHz(f1: number, f2: number): number {
  return 1200 * log2(f2 / f1);
}

export function centsFromSemitones(semitones: number): number {
  return 100 * semitones;
}

/** Trim trailing zeros after fixed rounding for display. */
export function formatTrimmed(value: number, maxDecimals: number): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || value === 0) return '0';
  const fixed = value.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, '') || '0';
}

export function frequencyAboveBySemitones(
  f1: number,
  semitones: number,
): number {
  return f1 * 2 ** (semitones / 12);
}

export function calculateSemitone(input: SemitoneInput): SemitoneResult {
  const f1 = Number(input.frequency1.trim());
  const f2 = Number(input.frequency2.trim());
  const semitones = semitonesBetweenHz(f1, f2);
  const cents = centsBetweenHz(f1, f2);

  if (!Number.isFinite(semitones) || !Number.isFinite(cents)) {
    throw new Error('Interval calculation produced a non-finite result.');
  }

  const direction: SemitoneResult['direction'] =
    semitones > 0 ? 'up' : semitones < 0 ? 'down' : 'unison';

  const semitonesLabel = `${formatTrimmed(semitones, 5)} st`;
  const centsLabel = `${formatTrimmed(cents, 3)} cent`;

  const interpretation =
    direction === 'unison'
      ? 'Frequencies are identical — 0 semitones / 0 cents.'
      : direction === 'up'
        ? `f₂ is ${semitonesLabel} (≈ ${centsLabel}) above f₁.`
        : `f₂ is ${formatTrimmed(Math.abs(semitones), 5)} st (≈ ${formatTrimmed(Math.abs(cents), 3)} cent) below f₁.`;

  return {
    frequency1Hz: f1,
    frequency2Hz: f2,
    ratio: f2 / f1,
    semitones,
    cents,
    semitonesLabel,
    centsLabel,
    direction,
    interpretation,
    summaryText: `${formatTrimmed(f1, 6)} Hz → ${formatTrimmed(f2, 6)} Hz: ${semitonesLabel}, ${centsLabel}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SemitoneResult,
  pageUrl: string,
): string {
  return [
    'Semitone Calculator',
    result.summaryText,
    result.interpretation,
    pageUrl,
  ].join('\n');
}
