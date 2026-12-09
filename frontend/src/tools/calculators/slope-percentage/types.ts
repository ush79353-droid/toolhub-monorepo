/**
 * Slope Percentage Calculator — rise/run ↔ angle ↔ % with length units.
 */

export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in';

export type SlopeDriver = 'rise' | 'run' | 'angle' | 'percent';

export const LENGTH_OPTIONS: readonly { id: LengthUnit; label: string }[] = [
  { id: 'm', label: 'm' },
  { id: 'cm', label: 'cm' },
  { id: 'mm', label: 'mm' },
  { id: 'ft', label: 'ft' },
  { id: 'in', label: 'in' },
] as const;

export const LENGTH_TO_M: Record<LengthUnit, number> = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  ft: 0.3048,
  in: 0.0254,
};

export const MODEL_NOTE =
  'Slope % = (rise ÷ run) × 100. Angle θ = arctan(rise ÷ run). From angle: % = tan(θ) × 100. Convert rise and run to the same unit before dividing.';

export const DISCLAIMER =
  'Educational geometry only. Road, ramp, and accessibility design need local codes and professional review.';

export interface SlopePercentageInput {
  rise: string;
  riseUnit: LengthUnit;
  run: string;
  runUnit: LengthUnit;
  angle: string;
  percent: string;
  lastEdited: SlopeDriver;
}

export interface SlopePercentageResult {
  rise: number;
  run: number;
  riseUnit: LengthUnit;
  runUnit: LengthUnit;
  angleDeg: number;
  slopePercent: number;
  slopeRatio: string;
  formattedRise: string;
  formattedRun: string;
  formattedAngle: string;
  formattedPercent: string;
  path: string;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
  /** Sync into non-driver fields (string form). */
  derived: Partial<
    Pick<SlopePercentageInput, 'rise' | 'run' | 'angle' | 'percent'>
  >;
}

export type SlopePercentageFieldErrors = {
  form?: string;
  rise?: string;
  run?: string;
  angle?: string;
  percent?: string;
};

export function createDefaultInput(): SlopePercentageInput {
  return {
    rise: '5',
    riseUnit: 'm',
    run: '20',
    runUnit: 'm',
    angle: '',
    percent: '',
    lastEdited: 'rise',
  };
}

export function createBlankInput(): SlopePercentageInput {
  return {
    rise: '',
    riseUnit: 'm',
    run: '',
    runUnit: 'm',
    angle: '',
    percent: '',
    lastEdited: 'rise',
  };
}
