/**
 * Relative Change Calculator — (final − initial) / |initial|.
 */

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 4;

export const MODEL_NOTE =
  'Relative change = (final − initial) / |initial|. Percentage = that value × 100. Initial cannot be zero.';

export const DISCLAIMER =
  'Do not confuse with percentage-point difference. Relative error uses absolute difference and loses direction.';

export interface RelativeChangeInput {
  initial: string;
  final: string;
  precision: DecimalPrecision;
}

export type ChangeDirection = 'increase' | 'decrease' | 'none';

export interface RelativeChangeResult {
  relativeChange: number;
  relativeChangePercent: number;
  absoluteDifference: number;
  direction: ChangeDirection;
  formattedRelative: string;
  formattedPercent: string;
  formattedAbsolute: string;
  initial: number;
  final: number;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type RelativeChangeFieldErrors = {
  form?: string;
  initial?: string;
  final?: string;
};

export function createDefaultInput(): RelativeChangeInput {
  return {
    initial: '7',
    final: '15',
    precision: DEFAULT_PRECISION,
  };
}

export function createBlankInput(): RelativeChangeInput {
  return {
    initial: '',
    final: '',
    precision: DEFAULT_PRECISION,
  };
}
