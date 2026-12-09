/**
 * Absolute Change Calculator — signed difference X = b − a.
 */

export const MODEL_NOTE =
  'Absolute change X = b − a (signed). Positive means increase; negative means decrease; zero means no change. Magnitude |X| is always non-negative.';

export const DISCLAIMER =
  'Educational helper. Absolute change is the signed difference, not the absolute-value distance |b − a|.';

export type ChangeDirectionLabel = 'Increase' | 'Decrease' | 'No change';

export interface AbsoluteChangeInput {
  initial: string;
  final: string;
}

export interface AbsoluteChangeResult {
  initial: number;
  final: number;
  change: number;
  magnitude: number;
  direction: ChangeDirectionLabel;
  signedLabel: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type AcFieldErrors = {
  form?: string;
  initial?: string;
  final?: string;
};

export function createDefaultInput(): AbsoluteChangeInput {
  return { initial: '100', final: '150' };
}

export function createBlankInput(): AbsoluteChangeInput {
  return { initial: '', final: '' };
}
